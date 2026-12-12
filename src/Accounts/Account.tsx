import {DataList} from '@/components/DataList.tsx';
import {Layout} from '@/components/Layout.tsx';
import {showError} from '@/components/showError.ts';
import {Account as AccountModel} from '@/components/types/Account.ts';
import {Button} from '@/components/ui/button.tsx';
import {ContextMenuItem, ContextMenuSeparator} from '@/components/ui/context-menu.tsx';
import {Tabs, TabsList, TabsTrigger} from '@/components/ui/tabs.tsx';
import {PortfolioMenuEvent} from '@/components/usePortfolioMenuEvent.ts';
import {usePortfolioNavHandler} from '@/components/usePortfolioNavHandler.ts';
import {usePortfolioNavPath} from '@/components/usePortfolioNavPath.ts';
import {TransactionFilters} from '@/src/Transactions/TransactionFilters.tsx';
import {TransactionsTable} from '@/src/Transactions/TransactionsTable.tsx';
import {useDeleteTransaction} from '@/src/Transactions/useDeleteTransaction.ts';
import {useFilteredTransactions} from '@/src/Transactions/useFilteredTransactions.ts';
import {useQuickReconcile} from '@/src/Transactions/useQuickReconcile.ts';
import {IconEdit, IconPlus, IconTrash} from '@tabler/icons-react';
import {RowSelectionState} from '@tanstack/react-table';
import {invoke} from '@tauri-apps/api/core';
import {ask} from '@tauri-apps/plugin-dialog';
import {FC, useCallback, useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {useParams} from 'react-router';

type TabKey = 'all' | 'untagged' | 'unbalanced';

export const Account: FC = () => {
    const {t} = useTranslation();
    const {id} = useParams();
    const [account, setAccount] = useState<AccountModel | null>(null);
    const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
    const [activeTab, setActiveTab] = useState<TabKey>('all');
    const accountDetails = usePortfolioNavPath(PortfolioMenuEvent.account_details, {params: [account?.id ?? '']});

    const visibleTransactions = account?.transactions?.filter(transaction => {
        if (activeTab === 'untagged') {
            return !transaction.tags || transaction.tags.length === 0;
        } else if (activeTab === 'unbalanced') {
            return transaction.journalId === null;
        }
        return true;
    }) ?? [];

    const [filter, setFilter, filteredTransactions] = useFilteredTransactions(visibleTransactions);

    const balance = (account?.transactions?.reduce((sum, transaction) => sum + transaction.amount, 0) ?? 0) / 100;
    const selected = filteredTransactions.find(transaction => rowSelection[transaction.id]);
    const transactionRow = selected ? {id: selected.id, journal: null, transactions: [selected]} : undefined;

    const loadAccount = useCallback(() => {
        if (id) {
            invoke<AccountModel>('read_account_details', {id})
                .then(setAccount)
                .catch(showError);
        }
    }, [id]);

    useEffect(loadAccount, [loadAccount]);

    const getAccount = useCallback(() => account, [account]);
    const backToAccounts = usePortfolioNavHandler(PortfolioMenuEvent.account_list);

    const deleteAccount = useCallback(async () => {
        if (await ask(t('accounts.delete_confirmation', {accountName: account?.name}), {
            title: t('accounts.delete_title'),
            kind: 'error',
            okLabel: t('common.delete'),
            cancelLabel: t('common.cancel')
        })) {
            try {
                await invoke('delete_account', {id: account?.id});
                backToAccounts();
            } catch (error) {
                showError(error);
            }
        }
    }, [account, t, backToAccounts]);

    const editAccount = usePortfolioNavHandler(PortfolioMenuEvent.account_edit, {
        params: account ? [account.id] : [],
        query: {parent: accountDetails}
    });

    const createTransaction = usePortfolioNavHandler(PortfolioMenuEvent.transaction_create, {
        query: {parent: accountDetails, accountId: account?.id ?? ''}
    });

    const refreshAccount = useCallback(() => {
        loadAccount();
        setRowSelection({});
    }, [loadAccount]);

    const quickReconcile = useQuickReconcile(transactionRow, refreshAccount);
    const deleteTransaction = useDeleteTransaction(transactionRow, refreshAccount);

    const editTransactionEntry = usePortfolioNavHandler(PortfolioMenuEvent.transaction_entry_edit, {
        enabled: Boolean(selected && selected.journalId !== account?.id && !account?.isBuiltIn),
        params: selected ? [selected.id] : [],
        query: {parent: accountDetails}
    });

    return account && (
        <Tabs value={activeTab} onValueChange={(value: TabKey) => setActiveTab(value)}>
            <Layout
                parent={PortfolioMenuEvent.account_list}
                title={account.name}
                header={(
                    <DataList
                        details={{
                            [t('accounts.columns.type')]: account.accountType,
                            [t('accounts.columns.balance')]: t('common.amount', {value: balance}),
                            [t('accounts.columns.opening_balance')]: t('common.amount', {value: (account.openingBalance ?? 0) / 100})
                        }}
                    />
                )}
                views={(
                    <TabsList>
                        <TabsTrigger value={'all'}>{t('common.all')}</TabsTrigger>
                        <TabsTrigger value={'untagged'}>{t('transactions.untagged')}</TabsTrigger>
                        <TabsTrigger value={'unbalanced'}>{t('transactions.unbalanced')}</TabsTrigger>
                    </TabsList>
                )}
                actions={(
                    <div className={'flex gap-2'}>
                        {!account.isBuiltIn && (
                            <Button type={'button'} variant={'outline'} onClick={createTransaction}>
                                <IconPlus stroke={2}/>
                                {t('transactions.create_transaction')}
                            </Button>
                        )}
                        <Button type={'button'} variant={'outline'} onClick={editAccount}>
                            <IconEdit stroke={2}/>
                            {t('accounts.edit_account')}
                        </Button>
                        {!account.isBuiltIn && (
                            <Button
                                type={'button'}
                                variant={'destructive'}
                                aria-label={t('accounts.delete_account')}
                                onClick={deleteAccount}
                            >
                                <IconTrash stroke={2}/>
                            </Button>
                        )}
                    </div>
                )}
            >
                <TransactionFilters value={filter} onChange={setFilter} transactions={account.transactions ?? []} showAccountFilter={false}/>
                <TransactionsTable
                    transactions={filteredTransactions}
                    rowSelection={rowSelection}
                    onRowSelectionChange={setRowSelection}
                    onRowDoubleClick={editTransactionEntry}
                    getAccount={getAccount}
                    rowMenu={account.isBuiltIn ? undefined : (row) => {
                        const isOpeningBalance = row.journalId === account.id;

                        return (
                            <>
                                <ContextMenuItem disabled={row.journalId !== null || isOpeningBalance} onClick={quickReconcile}>{t('transactions.quick_reconcile')}</ContextMenuItem>
                                <ContextMenuSeparator/>
                                <ContextMenuItem disabled={isOpeningBalance} onClick={editTransactionEntry}>{t('transactions.edit_transaction')}</ContextMenuItem>
                                <ContextMenuItem disabled={isOpeningBalance} variant={'destructive'} onClick={deleteTransaction}>{t('transactions.delete_transaction')}</ContextMenuItem>
                            </>
                        );
                    }}
                />
            </Layout>
        </Tabs>
    );
};
