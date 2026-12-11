import type {Transaction} from '@/components/types/Transaction.ts';
import {toCreateOrUpdateTransactionRequest} from '@/src/Transactions/toCreateOrUpdateTransactionRequest.ts';
import {useCreateTransaction} from '@/src/Transactions/useCreateTransaction.ts';
import {useCallback} from 'react';

export const useReconcileWithSelected = (current: Transaction | undefined, selected: Transaction[], onReconcile: () => void): () => Promise<void> => {
    const createTransaction = useCreateTransaction(onReconcile);

    return useCallback(async () => {
        if (!current || selected.length === 0) return;

        await createTransaction({
            id: null,
            description: current.description,
            transactions: [current, ...selected].map(toCreateOrUpdateTransactionRequest)
        });
    }, [current, selected, createTransaction]);
};
