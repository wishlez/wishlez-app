import {AmountText} from '@/components/AmountText.tsx';
import {DataTable, DataTableFeatures} from '@/components/DataTable.tsx';
import {DateText} from '@/components/DateText.tsx';
import {showError} from '@/components/showError.ts';
import type {Account} from '@/components/types/Account.ts';
import type {CreateOrUpdateTransactionRequest} from '@/components/types/CreateOrUpdateTransactionRequest.ts';
import {Transaction} from '@/components/types/Transaction.ts';
import {Button} from '@/components/ui/button.tsx';
import {ContextMenuItem} from '@/components/ui/context-menu.tsx';
import {Dialog, DialogContent, DialogHeader, DialogTitle} from '@/components/ui/dialog.tsx';
import {AccountName} from '@/src/Accounts/AccountName.tsx';
import {TransactionEntryForm, TransactionEntryFormValues} from '@/src/Transactions/TransactionEntryForm.tsx';
import {TransactionsPicker} from '@/src/Transactions/TransactionsPicker.tsx';
import {createColumnHelper, RowSelectionState} from '@tanstack/react-table';
import {invoke} from '@tauri-apps/api/core';
import {FC, useEffect, useMemo, useState} from 'react';
import {useTranslation} from 'react-i18next';

const columnHelper = createColumnHelper<DataTableFeatures, CreateOrUpdateTransactionRequest>();

export type TransactionsTableInputProps = {
    value: CreateOrUpdateTransactionRequest[];
    onChange: (value: CreateOrUpdateTransactionRequest[]) => void;
    onSavedRowDelete?: (row: CreateOrUpdateTransactionRequest) => Promise<boolean>;
};

export const TransactionsTableInput: FC<TransactionsTableInputProps> = (props) => {
    const {t} = useTranslation();
    const [accounts, setAccounts] = useState<Account[]>([]);
    const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
    const [isEntryOpen, setIsEntryOpen] = useState(false);
    const [editing, setEditing] = useState<CreateOrUpdateTransactionRequest | null>(null);
    const [isExistingOpen, setIsExistingOpen] = useState(false);

    useEffect(() => {
        invoke<Account[]>('read_accounts').then(setAccounts).catch(showError);
    }, []);

    const total = props.value.reduce((sum, transaction) => sum + transaction.amount, 0);

    const openEntry = (row: CreateOrUpdateTransactionRequest | null) => {
        setEditing(row);
        setIsEntryOpen(true);
    };

    const addExisting = (selected: Transaction[]) => {
        props.onChange([
            ...props.value,
            ...selected.map((transaction): CreateOrUpdateTransactionRequest => ({
                id: transaction.id,
                description: transaction.description,
                amount: transaction.amount,
                date: transaction.date,
                accountId: transaction.accountId,
                journalId: null,
                approvedTags: transaction.tags ?? []
            }))
        ]);
    };

    const saveTransaction = async (values: TransactionEntryFormValues) => {
        const cents = Math.round(values.amount * 100);
        const row: CreateOrUpdateTransactionRequest = {
            id: editing?.id ?? crypto.randomUUID(),
            description: values.description,
            amount: values.type === 'credit' ? cents : -cents,
            date: values.date.toISOString(),
            accountId: values.accountId,
            journalId: editing?.journalId ?? null,
            approvedTags: editing?.approvedTags ?? []
        };
        props.onChange(
            editing
                ? props.value.map((candidate) => candidate.id === editing.id ? row : candidate)
                : [...props.value, row]
        );
        setIsEntryOpen(false);
    };

    const deleteTransaction = async (row: CreateOrUpdateTransactionRequest) => {
        if (row.journalId != null && props.onSavedRowDelete && !(await props.onSavedRowDelete(row))) {
            return;
        }

        props.onChange(props.value.filter((candidate) => candidate.id !== row.id));
        setRowSelection({});
    };

    const columns = useMemo(() => columnHelper.columns([
        columnHelper.accessor('description', {
            header: t('transactions.columns.description'),
            meta: {className: 'w-full max-w-0 truncate'}
        }),
        columnHelper.accessor('date', {
            header: t('transactions.columns.date'),
            cell: (info) => <DateText>{info.getValue()}</DateText>
        }),
        columnHelper.accessor((transaction) => accounts.find((account) => account.id === transaction.accountId)?.name ?? '', {
            id: 'account',
            header: t('transactions.columns.account'),
            cell: (info) => <AccountName account={accounts.find((account) => account.id === info.row.original.accountId)}/>
        }),
        columnHelper.accessor('amount', {
            header: t('transactions.columns.amount'),
            cell: (info) => <AmountText>{info.getValue() / 100}</AmountText>,
            meta: {className: 'text-right'}
        })
    ]), [t, accounts]);

    return (
        <div className={'flex flex-col gap-2'} onSubmit={(event) => event.stopPropagation()}>
            <DataTable
                columns={columns}
                data={props.value}
                getRowId={(transaction) => transaction.id!}
                rowSelection={rowSelection}
                onRowSelectionChange={setRowSelection}
                onRowDoubleClick={openEntry}
                rowMenu={(row) => (
                    <>
                        <ContextMenuItem onClick={() => openEntry(row)}>{t('transactions.edit_transaction')}</ContextMenuItem>
                        <ContextMenuItem variant={'destructive'} onClick={() => deleteTransaction(row)}>{t('transactions.delete_transaction')}</ContextMenuItem>
                    </>
                )}
            />

            <div className={'flex items-center justify-between'}>
                <div className={'flex gap-2 text-lg'}>
                    <span>{t('transactions.form.total')}</span>
                    <AmountText>{total / 100}</AmountText>
                </div>
                <div className={'flex gap-2'}>
                    <Button type="button" variant={'outline'} onClick={() => setIsExistingOpen(true)}>
                        {t('transactions.add_existing_transactions')}
                    </Button>
                    <Button type="button" variant={'outline'} onClick={() => openEntry(null)}>
                        {t('transactions.add_transaction')}
                    </Button>
                </div>
            </div>

            <TransactionsPicker
                open={isExistingOpen}
                onOpenChange={setIsExistingOpen}
                excludeIds={props.value.map((transaction) => transaction.id!)}
                onSelect={addExisting}
            />

            <Dialog open={isEntryOpen} onOpenChange={setIsEntryOpen}>
                <DialogContent className={'max-h-[calc(100vh-2rem)] overflow-y-auto'}>
                    <DialogHeader>
                        <DialogTitle>{editing ? t('transactions.update_transaction') : t('transactions.add_transaction')}</DialogTitle>
                    </DialogHeader>
                    <TransactionEntryForm
                        key={editing?.id ?? 'new'}
                        submitButtonText={editing ? t('transactions.update_transaction') : t('common.add')}
                        onSubmit={saveTransaction}
                        defaultValues={editing ? {
                            description: editing.description,
                            accountId: editing.accountId,
                            date: new Date(editing.date),
                            amount: Math.abs(editing.amount) / 100,
                            type: editing.amount >= 0 ? 'credit' : 'debit'
                        } : undefined}
                    />
                </DialogContent>
            </Dialog>
        </div>
    );
};
