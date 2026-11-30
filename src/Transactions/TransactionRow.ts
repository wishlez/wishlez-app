import type {Journal} from '@/components/types/Journal.ts';
import type {Transaction} from '@/components/types/Transaction.ts';

export type TransactionRow = {
    id: string;
    journal: Journal | null;
    transactions: Transaction[];
};
