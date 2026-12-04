import type {Transaction} from '@/components/types/Transaction.ts';
import {AccountName} from '@/src/Accounts/AccountName.tsx';
import {FC} from 'react';
import {Trans} from 'react-i18next';

type TransactionAccountProps = {
    transactions: Transaction[]
};

export const TransactionAccount: FC<TransactionAccountProps> = ({transactions}) => {
    const names = new Map(transactions.map(tx => [tx.account?.id, tx.account]));

    return (
        <Trans
            i18nKey={'transactions.account'}
            values={{count: names.size}}
            components={{accountName: <AccountName account={names.values().next().value}/>}}
        />
    );
};
