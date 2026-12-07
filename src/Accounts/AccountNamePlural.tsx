import type {Transaction} from '@/components/types/Transaction.ts';
import {AccountName} from '@/src/Accounts/AccountName.tsx';
import {FC} from 'react';
import {Trans} from 'react-i18next';

type AccountNamePluralProps = {
    transactions: Transaction[]
};

export const AccountNamePlural: FC<AccountNamePluralProps> = ({transactions}) => {
    const names = new Map(transactions.map(transaction => [transaction.account?.id, transaction.account]));

    return (
        <Trans
            i18nKey={'accounts.name.account'}
            values={{count: names.size}}
            components={{
                accountName: <AccountName account={names.values().next().value}/>,
                span: <span/>
            }}
        />
    );
};
