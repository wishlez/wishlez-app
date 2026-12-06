import {TransactionRow} from '@/src/Transactions/TransactionRow.ts';
import {IconAlertSquare, IconCurrencyDollar} from '@tabler/icons-react';
import {FC} from 'react';
import {useTranslation} from 'react-i18next';

export const TransactionRowWarning: FC<{ row: TransactionRow }> = ({row}) => {
    const {t} = useTranslation();

    if (row.journal == null) {
        const message = t('transactions.warning.orphaned');

        return (
            <IconAlertSquare
                aria-label={message}
                title={message}
                className={'size-5 text-yellow-500'}
                stroke={2}
            />
        );
    } else if (row.transactions.reduce((sum, transaction) => sum + Number(transaction.amount), 0) !== 0) {
        const message = t('transactions.warning.unbalanced');

        return (
            <IconCurrencyDollar
                aria-label={message}
                title={message}
                className={'size-5 text-yellow-500'}
                stroke={2}
            />
        );
    }

    return null;
};
