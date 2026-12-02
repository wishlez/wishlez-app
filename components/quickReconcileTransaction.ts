import {BuiltInAccountIds} from '@/components/builtInAccountIds.ts';
import {CreateOrUpdateJournalRequest} from '@/components/types/CreateOrUpdateJournalRequest.ts';
import {CreateOrUpdateTransactionRequest} from '@/components/types/CreateOrUpdateTransactionRequest.ts';
import {invoke} from '@tauri-apps/api/core';
import {z} from 'zod';

export const QuickReconcileSchema = z.object({
    description: z.string().trim().min(1).max(100),
    accountId: z.string().min(1),
    date: z.date(),
    amount: z.number().positive(),
    action: z.enum(['spent', 'earned', 'transferred']),
    toAccountId: z.string().nullable()
}).refine((values) => values.action !== 'transferred' || (!!values.toAccountId && values.accountId !== values.toAccountId), {path: ['toAccountId']});

export type QuickReconcile = z.infer<typeof QuickReconcileSchema>;

export const createBalancedTransaction = (
    first: CreateOrUpdateTransactionRequest,
    counterAccountId: string
): CreateOrUpdateJournalRequest => ({
    id: null,
    description: first.description,
    transactions: [first, {...first, id: null, accountId: counterAccountId, amount: -first.amount}]
});

export const quickReconcileTransaction = async (values: QuickReconcile) => {
    const counterAccountId = {
        spent: BuiltInAccountIds['cash-expenses'],
        earned: BuiltInAccountIds['cash-incomes'],
        transferred: values.toAccountId!
    }[values.action];
    const cents = Math.round(values.amount * 100);

    const request = createBalancedTransaction({
        id: null,
        description: values.description,
        amount: values.action === 'earned' ? cents : -cents,
        date: values.date.toISOString(),
        accountId: values.accountId,
        journalId: null,
        approvedTags: []
    }, counterAccountId);

    await invoke('create_journal', {request});
};
