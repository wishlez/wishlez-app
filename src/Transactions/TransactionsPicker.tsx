import {AmountText} from '@/components/AmountText.tsx';
import {DataTable, DataTableFeatures} from '@/components/DataTable.tsx';
import {DateText} from '@/components/DateText.tsx';
import {showError} from '@/components/showError.ts';
import type {Transaction} from '@/components/types/Transaction.ts';
import {Button} from '@/components/ui/button.tsx';
import {Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle} from '@/components/ui/dialog.tsx';
import {AccountName} from '@/src/Accounts/AccountName.tsx';
import {createColumnHelper, RowSelectionState} from '@tanstack/react-table';
import {invoke} from '@tauri-apps/api/core';
import {FC, useEffect, useMemo, useState} from 'react';
import {useTranslation} from 'react-i18next';

const columnHelper = createColumnHelper<DataTableFeatures, Transaction>();

type TransactionsPickerProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    excludeIds: string[];
    onSelect: (transactions: Transaction[]) => void;
};

export const TransactionsPicker: FC<TransactionsPickerProps> = (props) => {
    const {t} = useTranslation();
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [rowSelection, setRowSelection] = useState<RowSelectionState>({});

    useEffect(() => {
        if (!props.open) {
            return;
        }
        setRowSelection({});
        setTransactions([]);
        invoke<Transaction[]>('read_transactions_without_journal').then(setTransactions).catch(showError);
    }, [props.open]);

    const available = transactions.filter((transaction) => !props.excludeIds.includes(transaction.id));

    const columns = useMemo(() => columnHelper.columns([
        columnHelper.accessor('description', {
            header: t('transactions.columns.description'),
            meta: {className: 'w-full max-w-0 truncate'}
        }),
        columnHelper.accessor('date', {
            header: t('transactions.columns.date'),
            cell: (info) => <DateText>{info.getValue()}</DateText>
        }),
        columnHelper.accessor((transaction) => transaction.account?.name, {
            id: 'account',
            header: t('transactions.columns.account'),
            cell: (info) => <AccountName account={info.row.original.account}/>
        }),
        columnHelper.accessor('amount', {
            header: t('transactions.columns.amount'),
            cell: (info) => <AmountText>{info.getValue() / 100}</AmountText>,
            meta: {className: 'text-right'}
        })
    ]), [t]);

    const select = () => {
        props.onSelect(available.filter((transaction) => rowSelection[transaction.id]));
        props.onOpenChange(false);
    };

    return (
        <Dialog open={props.open} onOpenChange={props.onOpenChange}>
            <DialogContent className={'sm:max-w-2xl max-h-[calc(100vh-2rem)] grid-rows-[auto_minmax(0,1fr)_auto]'}>
                <DialogHeader>
                    <DialogTitle>{t('transactions.add_existing_transactions')}</DialogTitle>
                </DialogHeader>
                <div className={'overflow-y-auto'}>
                    <DataTable
                        columns={columns}
                        data={available}
                        getRowId={(transaction) => transaction.id}
                        rowSelection={rowSelection}
                        onRowSelectionChange={setRowSelection}
                        multiRowSelection
                    />
                </div>
                <DialogFooter>
                    <Button type="button" variant={'secondary'} onClick={() => props.onOpenChange(false)}>{t('common.cancel')}</Button>
                    <Button type="button" onClick={select}>{t('transactions.select_n_transactions', {count: Object.keys(rowSelection).length})}</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};
