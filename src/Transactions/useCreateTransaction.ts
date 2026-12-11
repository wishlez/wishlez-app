import {showError} from '@/components/showError.ts';
import {showSuccess} from '@/components/showSuccess.ts';
import type {CreateOrUpdateJournalRequest} from '@/components/types/CreateOrUpdateJournalRequest.ts';
import {invoke} from '@tauri-apps/api/core';
import {useCallback} from 'react';
import {useTranslation} from 'react-i18next';

export const useCreateTransaction = (onDone: () => void): (request: CreateOrUpdateJournalRequest) => Promise<void> => {
    const {t} = useTranslation();

    return useCallback(async (request) => {
        try {
            await invoke('create_journal', {request});
            showSuccess(t('transactions.create_success'));
            onDone();
        } catch (error) {
            showError(error);
        }
    }, [t, onDone]);
};
