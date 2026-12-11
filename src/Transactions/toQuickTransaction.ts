import {BuiltInAccountIds} from '@/components/builtInAccountIds.ts';
import {CreateOrUpdateJournalRequest} from '@/components/types/CreateOrUpdateJournalRequest.ts';
import {QuickReconcile} from '@/src/Transactions/QuickReconcileSchema.ts';
import {toBalancedTransaction} from '@/src/Transactions/toBalancedTransaction.ts';

export const toQuickTransaction = (values: QuickReconcile): CreateOrUpdateJournalRequest => {
    const otherAccountId = {
        spent: BuiltInAccountIds['cash-expenses'],
        earned: BuiltInAccountIds['cash-incomes'],
        transferred: values.toAccountId!
    }[values.action];
    const cents = Math.round(values.amount * 100);

    return toBalancedTransaction({
        id: null,
        description: values.description,
        amount: values.action === 'earned' ? cents : -cents,
        date: values.date.toISOString(),
        accountId: values.accountId,
        journalId: null,
        approvedTags: []
    }, otherAccountId);
};
