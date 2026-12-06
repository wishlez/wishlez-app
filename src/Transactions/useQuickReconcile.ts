import {BuiltInAccountIds} from '@/components/builtInAccountIds.ts';
import {createBalancedTransaction} from '@/components/quickReconcileTransaction.ts';
import {showError} from '@/components/showError.ts';
import {showSuccess} from '@/components/showSuccess.ts';
import {TransactionRow} from '@/src/Transactions/TransactionRow.ts';
import {invoke} from '@tauri-apps/api/core';
import {useCallback} from 'react';
import {useTranslation} from 'react-i18next';

export const useQuickReconcile = (selected: TransactionRow | undefined, onReconcile: () => void): () => Promise<void> => {
    const {t} = useTranslation();

    return useCallback(async () => {
        if (!selected || !selected.transactions[0] || selected.transactions[0].journalId != null) return;

        const orphan = selected.transactions[0];
        const request = createBalancedTransaction({
            id: orphan.id,
            description: orphan.description,
            amount: orphan.amount,
            date: orphan.date,
            accountId: orphan.accountId,
            journalId: orphan.journalId,
            approvedTags: orphan.tags ?? []
        }, BuiltInAccountIds[orphan.amount < 0 ? 'cash-expenses' : 'cash-incomes']);

        try {
            await invoke('create_journal', {request});
            showSuccess(t('transactions.quick_reconcile_success'));
            onReconcile();
        } catch (error) {
            showError(error);
        }
    }, [selected, t, onReconcile]);
};

