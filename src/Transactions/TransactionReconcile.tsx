import {AmountText} from '@/components/AmountText.tsx';
import {Layout} from '@/components/Layout.tsx';
import {showError} from '@/components/showError.ts';
import type {Account} from '@/components/types/Account.ts';
import type {Transaction} from '@/components/types/Transaction.ts';
import {Button} from '@/components/ui/button.tsx';
import {Collapsible, CollapsibleContent} from '@/components/ui/collapsible.tsx';
import {Label} from '@/components/ui/label.tsx';
import {RadioGroup, RadioGroupItem} from '@/components/ui/radio-group.tsx';
import {useNavParent} from '@/components/useNavParent.ts';
import {PortfolioMenuEvent} from '@/components/usePortfolioMenuEvent.ts';
import {AccountSelect} from '@/src/Accounts/AccountSelect.tsx';
import {TransactionRow} from '@/src/Transactions/TransactionRow.ts';
import {TransactionsTable} from '@/src/Transactions/TransactionsTable.tsx';
import {useQuickReconcile} from '@/src/Transactions/useQuickReconcile.ts';
import {useReconcileWithSelected} from '@/src/Transactions/useReconcileWithSelected.ts';
import {RowSelectionState} from '@tanstack/react-table';
import {invoke} from '@tauri-apps/api/core';
import {FC, useCallback, useEffect, useMemo, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {useNavigate} from 'react-router';

type ReconcileMode = 'quick' | 'account' | 'transactions';

const ignoreSelection = () => undefined;

export const TransactionReconcile: FC = () => {
    const {t} = useTranslation();
    const navigate = useNavigate();
    const parent = PortfolioMenuEvent.transaction_list;
    const navParent = useNavParent(parent);
    const [queue, setQueue] = useState<Transaction[] | null>(null);
    const [candidates, setCandidates] = useState<Transaction[]>([]);
    const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
    const [accounts, setAccounts] = useState<Account[]>([]);
    const [otherAccountId, setOtherAccountId] = useState<string | null>(null);
    const [mode, setMode] = useState<ReconcileMode>('quick');

    const current = queue?.[0];
    const selected = candidates.filter((candidate) => rowSelection[candidate.id]);
    const remaining = current ? selected.reduce((sum, candidate) => sum + candidate.amount, current.amount) : 0;

    const currentRow = useMemo<TransactionRow | undefined>(
        () => current ? {id: current.id, journal: null, transactions: [current]} : undefined,
        [current]
    );

    const loadQueue = useCallback(() => {
        invoke<Transaction[]>('read_transactions_without_journal')
            .then(setQueue)
            .catch(showError);
    }, []);

    const selectableAccounts = accounts.filter((account) => !account.isBuiltIn && account.id !== current?.accountId);
    const quickReconcile = useQuickReconcile(currentRow, loadQueue);
    const quickReconcileWithAccount = useQuickReconcile(currentRow, loadQueue, otherAccountId ?? undefined);
    const reconcileWithSelected = useReconcileWithSelected(current, selected, loadQueue);

    const canReconcile =
        mode === 'quick' ||
        (mode === 'account' && !!otherAccountId) ||
        (mode === 'transactions' && selected.length > 0 && remaining === 0);
    const reconcile = {quick: quickReconcile, account: quickReconcileWithAccount, transactions: reconcileWithSelected};

    useEffect(loadQueue, [loadQueue]);

    useEffect(() => {
        invoke<Account[]>('read_accounts').then(setAccounts).catch(showError);
    }, []);

    useEffect(() => {
        setRowSelection({});
        setCandidates([]);
        setOtherAccountId(null);
        setMode('quick');
        if (!current) return;

        invoke<Transaction[]>('read_matching_transactions', {date: current.date, amount: current.amount})
            .then((matches) => setCandidates(matches.filter((match) => match.id !== current.id)))
            .catch(showError);
    }, [current]);

    return (
        <Layout parent={parent} title={t('transactions.reconcile_title')}>
            {queue != null && !current && <p>{t('transactions.reconcile_empty')}</p>}
            {queue != null && current && (
                <div className={'grid gap-4'}>
                    <p className={'mbe-2 text-muted-foreground'}>{t('transactions.reconcile_left', {count: queue.length})}</p>
                    <TransactionsTable
                        transactions={[current]}
                        rowSelection={{}}
                        onRowSelectionChange={ignoreSelection}
                    />
                    <RadioGroup value={mode} onValueChange={setMode} className={'my-4'}>
                        <div className={'flex items-center gap-2'}>
                            <RadioGroupItem id={'reconcile-quick'} value={'quick'}/>
                            <Label htmlFor={'reconcile-quick'}>{t('transactions.quick_reconcile')}</Label>
                        </div>
                        <span/>

                        <div className={'flex items-center gap-2'}>
                            <RadioGroupItem id={'reconcile-account'} value={'account'}/>
                            <Label htmlFor={'reconcile-account'}>{t('transactions.reconcile_account')}</Label>
                        </div>
                        <Collapsible open={mode === 'account'}>
                            <CollapsibleContent className={'grid gap-2 ps-6'}>
                                <p className={'text-muted-foreground'}>{t('transactions.reconcile_account_hint')}</p>
                                <AccountSelect
                                    error={''}
                                    label={t('transactions.reconcile_account_label')}
                                    placeholder={t('transactions.form.account_placeholder')}
                                    accounts={selectableAccounts}
                                    value={otherAccountId}
                                    onChange={setOtherAccountId}
                                />
                            </CollapsibleContent>
                        </Collapsible>

                        <div className={'flex items-center gap-2'}>
                            <RadioGroupItem id={'reconcile-transactions'} value={'transactions'}/>
                            <Label htmlFor={'reconcile-transactions'}>{t('transactions.reconcile_with_transactions')}</Label>
                        </div>
                        <Collapsible open={mode === 'transactions'}>
                            <CollapsibleContent className={'grid gap-2 ps-6'}>
                                {candidates.length > 0 ? (
                                    <TransactionsTable
                                        transactions={candidates}
                                        rowSelection={rowSelection}
                                        onRowSelectionChange={setRowSelection}
                                        multiRowSelection
                                    />
                                ) : (
                                    <p>{t('transactions.reconcile_no_matches')}</p>
                                )}
                                {selected.length > 0 && (
                                    <p>{t('transactions.reconcile_remaining')}: <AmountText>{remaining / 100}</AmountText></p>
                                )}
                            </CollapsibleContent>
                        </Collapsible>
                    </RadioGroup>
                    <div className={'flex justify-between'}>
                        <Button type={'button'} variant={'secondary'} onClick={() => navigate(navParent)}>{t('common.cancel')}</Button>
                        <Button type={'button'} disabled={!canReconcile} onClick={reconcile[mode]}>{t('transactions.reconcile')}</Button>
                    </div>
                </div>
            )}
        </Layout>
    );
};
