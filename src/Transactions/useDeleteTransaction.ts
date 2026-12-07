import {showError} from '@/components/showError.ts';
import {showSuccess} from '@/components/showSuccess.ts';
import {TransactionRow} from '@/src/Transactions/TransactionRow.ts';
import {invoke} from '@tauri-apps/api/core';
import {ask, message} from '@tauri-apps/plugin-dialog';
import {useCallback} from 'react';
import {useTranslation} from 'react-i18next';

export const useDeleteTransaction = (selected: TransactionRow | undefined, onDelete: () => void): () => Promise<void> => {
    const {t} = useTranslation();

    return useCallback(async () => {
        if (!selected) return;

        const isJournal = selected.journal != null;
        const description = selected.journal?.description ?? selected.transactions[0].description;

        try {
            if (isJournal) {
                const no = t('transactions.delete_entries');
                const cancel = t('common.cancel');
                const result = await message(
                    t('transactions.delete_confirmation', {description}),
                    {
                        title: t('transactions.delete_title'),
                        kind: 'error',
                        buttons: {
                            yes: t('transactions.unpack'),
                            no: no,
                            cancel: cancel
                        }
                    }
                );

                if (result === cancel) return;

                const cascade = result === no;

                await invoke('delete_journal', {
                    id: selected.id,
                    cascade
                });

                showSuccess(t('transactions.delete_entries_success', {description, count: cascade ? selected.transactions.length : 0}));
            } else {
                const confirmed = await ask(
                    t('transactions.delete_entry_confirmation', {description}),
                    {
                        title: t('transactions.delete_title'),
                        kind: 'error',
                        okLabel: t('common.delete'),
                        cancelLabel: t('common.cancel')
                    }
                );

                if (!confirmed) return;

                await invoke('delete_transaction', {
                    id: selected.id
                });

            }

            onDelete();
        } catch (error) {
            showError(error);
        }

    }, [selected, t, onDelete]);
};
