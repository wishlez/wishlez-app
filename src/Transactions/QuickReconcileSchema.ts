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
