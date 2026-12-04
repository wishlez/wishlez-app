import {BuiltInAccountIds} from '@/components/builtInAccountIds.ts';
import {DataTable, DataTableFeatures} from '@/components/DataTable.tsx';
import {DateText} from '@/components/DateText.tsx';
import {Layout} from '@/components/Layout.tsx';
import {createBalancedTransaction} from '@/components/quickReconcileTransaction.ts';
import {showError} from '@/components/showError.ts';
import type {Journal} from '@/components/types/Journal.ts';
import {ContextMenuItem, ContextMenuSeparator} from '@/components/ui/context-menu.tsx';
import {PortfolioMenuEvent, usePortfolioMenuEvent} from '@/components/usePortfolioMenuEvent.ts';
import {usePortfolioNavHandler} from '@/components/usePortfolioNavHandler.ts';
import {usePortfolioNavToggle} from '@/components/usePortfolioNavToggle.ts';
import {TransactionAccounts} from '@/src/Transactions/TransactionAccounts.tsx';
import {TransactionAmount} from '@/src/Transactions/TransactionAmount.tsx';
import {TransactionRow} from '@/src/Transactions/TransactionRow.ts';
import {TransactionRowWarning} from '@/src/Transactions/TransactionRowWarning.tsx';
import {createColumnHelper, RowSelectionState} from '@tanstack/react-table';
import {invoke} from '@tauri-apps/api/core';
import {ask} from '@tauri-apps/plugin-dialog';
import {FC, useCallback, useEffect, useMemo, useState} from 'react';
import {useTranslation} from 'react-i18next';

const columnHelper = createColumnHelper<DataTableFeatures, TransactionRow>();

const toRows = (journals: Journal[]): TransactionRow[] =>
    journals.flatMap((journal): TransactionRow[] => journal.id == null
        ? journal.transactions?.map(tx => ({id: tx.id, journal: null, transactions: [tx]})) ?? []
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

    const selected = transactions.find(row => rowSelection[row.id]);

    const loadTransactions = useCallback(() => {
        invoke<Journal[]>('read_journals').then(journals => setTransactions(toRows(journals))).catch(showError);
    }, []);

    const deleteTransaction = useCallback(async () => {
        if (selected == null) return;

        const isJournal = selected.journal != null;
        const description = selected.journal?.description ?? selected.transactions[0].description;
        const confirmed = await ask(
            t(isJournal ? 'transactions.delete_confirmation' : 'transactions.delete_entry_confirmation', {description}),
            {
                title: t('transactions.delete_title'),
                kind: 'error',
                okLabel: t('common.delete'),
                cancelLabel: t('common.cancel')
            }
        );
        if (!confirmed) return;

        try {
            await invoke(isJournal ? 'delete_journal' : 'delete_transaction', {id: selected.id});
            setRowSelection({});
            loadTransactions();
        } catch (error) {
            showError(error);
        }
    }, [selected, t, loadTransactions]);

    const quickReconcile = useCallback(async () => {
        if (selected == null || selected.journal != null) return;

        const orphan = selected.transactions[0];
        const request = createBalancedTransaction({
            id: orphan.id,
            description: orphan.description,
            amount: orphan.amount,
            date: orphan.date,
            accountId: orphan.accountId,
            journalId: null,
            approvedTags: orphan.tags ?? []
        }, BuiltInAccountIds[orphan.amount < 0 ? 'cash-expenses' : 'cash-incomes']);

        try {
            await invoke('create_journal', {request});
            setRowSelection({});
            loadTransactions();
        } catch (error) {
            showError(error);
        }
    }, [selected, loadTransactions]);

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
        <Layout title={t('transactions.list_title')}>
            <DataTable
                columns={columns}
                data={transactions}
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
