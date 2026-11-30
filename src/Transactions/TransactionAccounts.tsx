import {TransactionAccount} from '@/src/Transactions/TransactionAccount.tsx';
import type {TransactionRow} from '@/src/Transactions/TransactionRow.ts';
import {FC} from 'react';

type TransactionAccountsProps = { row: TransactionRow };

export const TransactionAccounts: FC<TransactionAccountsProps> = ({row}) => {
    if (row.journal == null) return <>{row.transactions[0].account.name}</>;

    return (
        <>
            <TransactionAccount transactions={row.transactions.filter(tx => tx.amount < 0)}/>
            {' → '}
            <TransactionAccount transactions={row.transactions.filter(tx => tx.amount > 0)}/>
        </>
    );
};
