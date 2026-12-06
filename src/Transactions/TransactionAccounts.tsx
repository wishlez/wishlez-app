import {AccountName} from '@/src/Accounts/AccountName.tsx';
import {TransactionAccount} from '@/src/Transactions/TransactionAccount.tsx';
import type {TransactionRow} from '@/src/Transactions/TransactionRow.ts';
import {FC} from 'react';

type TransactionAccountsProps = { row: TransactionRow };

export const TransactionAccounts: FC<TransactionAccountsProps> = ({row}) => {
    if (row.journal == null) return <AccountName account={row.transactions[0].account}/>;

    return (
        <span className={'inline-flex gap-2 items-center'}>
            <TransactionAccount transactions={row.transactions.filter(transaction => transaction.amount < 0)}/>
            {'→'}
            <TransactionAccount transactions={row.transactions.filter(transaction => transaction.amount > 0)}/>
        </span>
    );
};
