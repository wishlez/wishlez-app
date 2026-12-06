import {AmountText} from '@/components/AmountText.tsx';
import type {TransactionRow} from '@/src/Transactions/TransactionRow.ts';
import {FC} from 'react';

type TransactionAmountProps = { row: TransactionRow };

export const TransactionAmount: FC<TransactionAmountProps> = ({row}) => {
    const amount = row.journal == null
        ? row.transactions[0].amount
        : row.transactions.reduce((sum, transaction) => sum + Math.max(transaction.amount, 0), 0);

    return <AmountText>{amount / 100}</AmountText>;
};
