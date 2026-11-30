import type {Transaction} from '@/components/types/Transaction.ts';
import {FC} from 'react';
import {useTranslation} from 'react-i18next';

type TransactionAccountProps = {
    transactions: Transaction[]
};

export const TransactionAccount: FC<TransactionAccountProps> = ({transactions}) => {
    const {t} = useTranslation();
    const names = new Map(transactions.map(tx => [tx.account.id, tx.account.name]));

    return <>{t('transactions.account', {count: names.size, name: [...names.values()][0]})}</>;
};
