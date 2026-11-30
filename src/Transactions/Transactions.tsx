import {DataTable, DataTableFeatures} from '@/components/DataTable.tsx';
import {DateText} from '@/components/DateText.tsx';
import {Layout} from '@/components/Layout.tsx';
import {showError} from '@/components/showError.ts';
import type {Journal} from '@/components/types/Journal.ts';
import {TransactionAccounts} from '@/src/Transactions/TransactionAccounts.tsx';
import {TransactionAmount} from '@/src/Transactions/TransactionAmount.tsx';
import {TransactionRow} from '@/src/Transactions/TransactionRow.ts';
import {TransactionRowWarning} from '@/src/Transactions/TransactionRowWarning.tsx';
import {createColumnHelper, RowSelectionState} from '@tanstack/react-table';
import {invoke} from '@tauri-apps/api/core';
import {FC, useEffect, useMemo, useState} from 'react';
import {useTranslation} from 'react-i18next';

const columnHelper = createColumnHelper<DataTableFeatures, TransactionRow>();

const toRows = (journals: Journal[]): TransactionRow[] =>
    journals.flatMap((journal): TransactionRow[] => journal.id == null
        ? journal.transactions.map(tx => ({id: tx.id, journal: null, transactions: [tx]}))
        : [{id: journal.id, journal, transactions: journal.transactions}]);

export const Transactions: FC = () => {
    const {t} = useTranslation();
    const [rows, setRows] = useState<TransactionRow[]>([]);
    const [rowSelection, setRowSelection] = useState<RowSelectionState>({});

    const columns = useMemo(() => columnHelper.columns([
        columnHelper.accessor(row => row.journal?.description ?? row.transactions[0].description, {
            id: 'description',
            header: t('transactions.columns.description'),
            meta: {className: 'w-full max-w-0 truncate'}
        }),
        columnHelper.accessor(row => row.transactions[0].date, {
            id: 'date',
            header: t('transactions.columns.date'),
            cell: info => <DateText>{info.getValue()}</DateText>,
        }),
        columnHelper.display({
            id: 'account',
            header: t('transactions.columns.account'),
            cell: info => <TransactionAccounts row={info.row.original}/>
        }),
        columnHelper.display({
            id: 'amount',
            header: t('transactions.columns.amount'),
            cell: info => <TransactionAmount row={info.row.original}/>,
            meta: {className: 'text-right'}
        }),
        columnHelper.display({
            id: 'warning',
            header: '',
            cell: info => <TransactionRowWarning row={info.row.original}/>
        }),
    ]), [t]);

    useEffect(() => {
        invoke<Journal[]>('read_journals').then(journals => setRows(toRows(journals))).catch(showError);
    }, []);

    return (
        <Layout title={t('transactions.list_title')}>
            <DataTable
                columns={columns}
                data={rows}
                getRowId={row => row.id}
                rowSelection={rowSelection}
                onRowSelectionChange={setRowSelection}
            />
        </Layout>
    );
};
