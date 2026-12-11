import {BuiltInAccountIds} from '@/components/builtInAccountIds.ts';
import {toBalancedTransaction} from '@/src/Transactions/toBalancedTransaction.ts';
import {toCreateOrUpdateTransactionRequest} from '@/src/Transactions/toCreateOrUpdateTransactionRequest.ts';
import {TransactionRow} from '@/src/Transactions/TransactionRow.ts';
import {useCreateTransaction} from '@/src/Transactions/useCreateTransaction.ts';
import {useCallback} from 'react';

export const useQuickReconcile = (selected: TransactionRow | undefined, onReconcile: () => void, accountId?: string): () => Promise<void> => {
    const createTransaction = useCreateTransaction(onReconcile);

    return useCallback(async () => {
        if (!selected || !selected.transactions[0] || selected.transactions[0].journalId != null) return;

        const orphan = selected.transactions[0];
        await createTransaction(toBalancedTransaction(
            toCreateOrUpdateTransactionRequest(orphan),
            accountId ?? BuiltInAccountIds[orphan.amount < 0 ? 'cash-expenses' : 'cash-incomes']
        ));
    }, [selected, createTransaction, accountId]);
};
