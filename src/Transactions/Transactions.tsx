import {DataTable, DataTableFeatures} from '@/components/DataTable.tsx';
import {DateText} from '@/components/DateText.tsx';
import {Layout} from '@/components/Layout.tsx';
import {showError} from '@/components/showError.ts';
import type {Journal} from '@/components/types/Journal.ts';
import {Button} from '@/components/ui/button.tsx';
import {ContextMenuItem, ContextMenuSeparator} from '@/components/ui/context-menu.tsx';
import {PortfolioMenuEvent, usePortfolioMenuEvent} from '@/components/usePortfolioMenuEvent.ts';
import {usePortfolioNavHandler} from '@/components/usePortfolioNavHandler.ts';
import {usePortfolioNavToggle} from '@/components/usePortfolioNavToggle.ts';
import {TransactionAccounts} from '@/src/Transactions/TransactionAccounts.tsx';
import {TransactionAmount} from '@/src/Transactions/TransactionAmount.tsx';
import {TransactionFilters} from '@/src/Transactions/TransactionFilters.tsx';
import {TransactionRow} from '@/src/Transactions/TransactionRow.ts';
import {TransactionRowWarning} from '@/src/Transactions/TransactionRowWarning.tsx';
import {useDeleteTransaction} from '@/src/Transactions/useDeleteTransaction.ts';
import {useFilteredTransactionRows} from '@/src/Transactions/useFilteredTransactions.ts';
import {useQuickReconcile} from '@/src/Transactions/useQuickReconcile.ts';
import {IconPlus} from '@tabler/icons-react';
import {createColumnHelper, RowSelectionState} from '@tanstack/react-table';
import {invoke} from '@tauri-apps/api/core';
import {FC, useCallback, useEffect, useMemo, useState} from 'react';
import {useTranslation} from 'react-i18next';

const columnHelper = createColumnHelper<DataTableFeatures, TransactionRow>();

const toRows = (journals: Journal[]): TransactionRow[] =>
    journals.flatMap((journal): TransactionRow[] => journal.id == null
        ? journal.transactions?.map(transaction => ({id: transaction.id, journal: null, transactions: [transaction]})) ?? []
        : [{id: journal.id, journal, transactions: journal.transactions ?? []}]);

export const Transactions: FC = () => {
    const {t} = useTranslation();
    const [transactions, setTransactions] = useState<TransactionRow[]>([]);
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
            cell: info => <DateText>{info.getValue()}</DateText>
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
        })
    ]), [t]);

    const [filter, setFilter, filteredRows] = useFilteredTransactionRows(transactions);
    const allEntries = useMemo(() => transactions.flatMap(row => row.transactions), [transactions]);
    const selected = filteredRows.find(row => rowSelection[row.id]);

    const createTransaction = usePortfolioNavHandler(PortfolioMenuEvent.transaction_create);

    const loadTransactions = useCallback(() => {
        invoke<Journal[]>('read_journals')
            .then(journals => setTransactions(toRows(journals)))
            .catch(showError);
    }, []);

    const refreshTransactions = useCallback(() => {
        loadTransactions();
        setRowSelection({});
    }, [loadTransactions]);

    const deleteTransaction = useDeleteTransaction(selected, refreshTransactions);
    const quickReconcile = useQuickReconcile(selected, refreshTransactions);

    const editNonJournalTransaction = usePortfolioNavHandler(PortfolioMenuEvent.transaction_entry_edit, {
        enabled: Boolean(selected && selected.journal == null),
        params: selected ? [selected.id] : []
    });

    const editJournalTransaction = usePortfolioNavHandler(PortfolioMenuEvent.transaction_edit, {
        enabled: Boolean(selected && selected.journal),
        params: selected && selected.journal ? [selected.journal.id as string] : []
    });

    const editTransaction = (row: TransactionRow) => {
        if (row.journal == null) {
            editNonJournalTransaction();
        } else {
            editJournalTransaction();
        }
    };

    useEffect(loadTransactions, [loadTransactions]);
    usePortfolioMenuEvent(PortfolioMenuEvent.transaction_edit, () => selected && editTransaction(selected));
    usePortfolioMenuEvent(PortfolioMenuEvent.transaction_delete, deleteTransaction);
    usePortfolioMenuEvent(PortfolioMenuEvent.transaction_quick_reconcile, quickReconcile);
    usePortfolioNavToggle(PortfolioMenuEvent.transaction_edit, selected != null);
    usePortfolioNavToggle(PortfolioMenuEvent.transaction_delete, selected != null);
    usePortfolioNavToggle(PortfolioMenuEvent.transaction_quick_reconcile, selected != null && selected.journal == null);

    return (
        <Layout
            title={t('transactions.list_title')}
            views={<TransactionFilters value={filter} onChange={setFilter} transactions={allEntries}/>}
            actions={
                <Button variant={'link'} onClick={createTransaction}>
                    <IconPlus stroke={2}/>
                    {t('transactions.create_transaction')}
                </Button>
            }
        >
            <DataTable
                columns={columns}
                data={filteredRows}
                getRowId={row => row.id}
                rowSelection={rowSelection}
                onRowSelectionChange={setRowSelection}
                onRowDoubleClick={editTransaction}
                rowMenu={(row) => (
                    <>
                        <ContextMenuItem disabled={row.journal != null} onClick={quickReconcile}>{t('transactions.quick_reconcile')}</ContextMenuItem>
                        <ContextMenuSeparator/>
                        <ContextMenuItem onClick={() => editTransaction(row)}>{t('transactions.edit_transaction')}</ContextMenuItem>
                        <ContextMenuItem variant={'destructive'} onClick={deleteTransaction}>{t('transactions.delete_transaction')}</ContextMenuItem>
                    </>
                )}
            />
        </Layout>
    );
};
