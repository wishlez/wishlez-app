import {AmountText} from '@/components/AmountText.tsx';
import {DataTable, DataTableFeatures} from '@/components/DataTable.tsx';
import {DateText} from '@/components/DateText.tsx';
import {Account} from '@/components/types/Account.ts';
import type {Transaction} from '@/components/types/Transaction.ts';
import {AccountName} from '@/src/Accounts/AccountName.tsx';
import {createColumnHelper, type OnChangeFn, RowSelectionState} from '@tanstack/react-table';
import {FC, ReactNode, useMemo} from 'react';
import {useTranslation} from 'react-i18next';

const columnHelper = createColumnHelper<DataTableFeatures, Transaction>();

type TransactionsTableProps = {
    transactions: Transaction[];
    rowSelection: RowSelectionState;
    onRowSelectionChange: OnChangeFn<RowSelectionState>;
    onRowDoubleClick?: (row: Transaction | null) => void;
    multiRowSelection?: boolean;
    rowMenu?: (row: Transaction) => ReactNode;
    getAccount?: (transaction: Transaction) => Account | null | undefined;
};

const defaultGetAccount = (transaction: Transaction) => transaction.account;

export const TransactionsTable: FC<TransactionsTableProps> = (props) => {
    const {t} = useTranslation();
    const getAccount = props.getAccount ?? defaultGetAccount;

    const columns = useMemo(() => columnHelper.columns([
        columnHelper.accessor('description', {
            header: t('transactions.columns.description'),
            meta: {className: 'w-full max-w-0 truncate'}
        }),
        columnHelper.accessor('date', {
            header: t('transactions.columns.date'),
            cell: (info) => <DateText>{info.getValue()}</DateText>
        }),
        columnHelper.accessor((transaction) => getAccount(transaction)?.name, {
            id: 'account',
            header: t('transactions.columns.account'),
            cell: (info) => <AccountName account={getAccount(info.row.original)}/>
        }),
        columnHelper.accessor('amount', {
            header: t('transactions.columns.amount'),
            cell: (info) => <AmountText>{info.getValue() / 100}</AmountText>,
            meta: {className: 'text-right'}
        })
    ]), [t, getAccount]);

    return (
        <DataTable
            columns={columns}
            data={props.transactions}
            getRowId={(transaction) => transaction.id}
            rowSelection={props.rowSelection}
            onRowSelectionChange={props.onRowSelectionChange}
            onRowDoubleClick={props.onRowDoubleClick}
            multiRowSelection={props.multiRowSelection}
            rowMenu={props.rowMenu}
        />
    );
};
