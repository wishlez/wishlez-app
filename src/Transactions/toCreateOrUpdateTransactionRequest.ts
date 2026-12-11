import type {CreateOrUpdateTransactionRequest} from '@/components/types/CreateOrUpdateTransactionRequest.ts';
import type {Transaction} from '@/components/types/Transaction.ts';

export const toCreateOrUpdateTransactionRequest = (transaction: Transaction): CreateOrUpdateTransactionRequest => ({
    id: transaction.id,
    description: transaction.description,
    amount: transaction.amount,
    date: transaction.date,
    accountId: transaction.accountId,
    journalId: transaction.journalId,
    approvedTags: transaction.tags ?? []
});
