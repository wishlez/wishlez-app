import {CreateOrUpdateJournalRequest} from '@/components/types/CreateOrUpdateJournalRequest.ts';
import {CreateOrUpdateTransactionRequest} from '@/components/types/CreateOrUpdateTransactionRequest.ts';

export const toBalancedTransaction = (
    first: CreateOrUpdateTransactionRequest,
    otherAccountId: string
): CreateOrUpdateJournalRequest => ({
    id: null,
    description: first.description,
    transactions: [first, {...first, id: null, accountId: otherAccountId, amount: -first.amount}]
});
