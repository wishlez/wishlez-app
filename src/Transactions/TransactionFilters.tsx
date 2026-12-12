import {DateInput} from '@/components/DateInput.tsx';
import type {Transaction} from '@/components/types/Transaction.ts';
import {Button} from '@/components/ui/button.tsx';
import {Input} from '@/components/ui/input.tsx';
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from '@/components/ui/select.tsx';
import {emptyTransactionFilter, isTransactionFilterEmpty, TransactionFilter} from '@/src/Transactions/useFilteredTransactions.ts';
import {FC, useMemo} from 'react';
import {useTranslation} from 'react-i18next';

const ALL_ACCOUNTS = '__all__';

type TransactionFiltersProps = {
    value: TransactionFilter;
    onChange: (value: TransactionFilter) => void;
    transactions: Transaction[];
    showAccountFilter?: boolean;
};

export const TransactionFilters: FC<TransactionFiltersProps> = (props) => {
    const {t} = useTranslation();
    const showAccountFilter = props.showAccountFilter ?? true;

    const tagOptions = useMemo(
        () => [...new Set(props.transactions.flatMap((transaction) => transaction.tags ?? []))].sort(),
        [props.transactions]
    );
    const accountOptions = useMemo(() => {
        const accounts = new Map<string, string>();
        props.transactions.forEach((transaction) => accounts.set(transaction.accountId, transaction.account?.name ?? transaction.accountId));
        return [...accounts].map(([value, label]) => ({value, label})).sort((first, second) => first.label.localeCompare(second.label));
    }, [props.transactions]);

    const update = (changes: Partial<TransactionFilter>) => props.onChange({...props.value, ...changes});

    return (
        <div className={'flex flex-wrap items-center gap-2 mbe-2'}>
            <Input
                className={'w-56'}
                type={'search'}
                aria-label={t('transactions.filters.search')}
                placeholder={t('transactions.filters.search')}
                value={props.value.search}
                onChange={(event) => update({search: event.target.value})}
            />
            <DateInput
                className={'w-40'}
                placeholder={t('transactions.filters.from')}
                value={props.value.from}
                onChange={(from) => update({from})}
            />
            <DateInput
                className={'w-40'}
                placeholder={t('transactions.filters.to')}
                value={props.value.to}
                onChange={(to) => update({to})}
            />
            {tagOptions.length > 0 && (
                <Select
                    multiple
                    items={tagOptions.map((tag) => ({value: tag, label: tag}))}
                    value={props.value.tags}
                    onValueChange={(tags: string[]) => update({tags})}
                >
                    <SelectTrigger className={'w-44'}>
                        <SelectValue placeholder={t('transactions.filters.tags')}>
                            {(tags: string[]) => tags.length > 0 ? tags.join(', ') : t('transactions.filters.tags')}
                        </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                        {tagOptions.map((tag) => <SelectItem key={tag} value={tag}>{tag}</SelectItem>)}
                    </SelectContent>
                </Select>
            )}
            {showAccountFilter && accountOptions.length > 0 && (
                <Select
                    items={[{value: ALL_ACCOUNTS, label: t('transactions.filters.all_accounts')}, ...accountOptions]}
                    value={props.value.accountId ?? ALL_ACCOUNTS}
                    onValueChange={(accountId) => update({accountId: accountId === ALL_ACCOUNTS ? null : accountId})}
                >
                    <SelectTrigger className={'w-44'}>
                        <SelectValue/>
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value={ALL_ACCOUNTS}>{t('transactions.filters.all_accounts')}</SelectItem>
                        {accountOptions.map((account) => <SelectItem key={account.value} value={account.value}>{account.label}</SelectItem>)}
                    </SelectContent>
                </Select>
            )}
            {!isTransactionFilterEmpty(props.value) && (
                <Button type={'button'} variant={'ghost'} onClick={() => props.onChange(emptyTransactionFilter)}>{t('common.reset')}</Button>
            )}
        </div>
    );
};
