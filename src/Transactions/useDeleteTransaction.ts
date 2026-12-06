import {showError} from '@/components/showError.ts';
import {TransactionRow} from '@/src/Transactions/TransactionRow.ts';
import {invoke} from '@tauri-apps/api/core';
import {ask} from '@tauri-apps/plugin-dialog';
import {useCallback} from 'react';
import {useTranslation} from 'react-i18next';

export const useDeleteTransaction = (selected: TransactionRow | undefined, onDelete: () => void): () => Promise<void> => {
    const {t} = useTranslation();

    return useCallback(async () => {
        if (!selected) return;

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
            onDelete();
        } catch (error) {
            showError(error);
        }
    }, [selected, t, onDelete]);
};
