import type {Transaction} from '@/components/types/Transaction.ts';
import type {TransactionRow} from '@/src/Transactions/TransactionRow.ts';
import Fuse, {type IFuseOptions} from 'fuse.js';
import {Dispatch, SetStateAction, useMemo, useState} from 'react';

export type TransactionFilter = {
    search: string;
    from: string;
    to: string;
    tags: string[];
    accountId: string | null;
};

export const emptyTransactionFilter: TransactionFilter = {search: '', from: '', to: '', tags: [], accountId: null};

export const isTransactionFilterEmpty = (filter: TransactionFilter): boolean =>
    filter.search === '' && filter.from === '' && filter.to === '' && filter.tags.length === 0 && filter.accountId === null;

type Searchable = {
    description: string;
    entries: Transaction[];
};

type SearchRecord = {
    index: number;
    description: string;
    amounts: string;
    dates: string;
};

type FilteredResult<Item> = [TransactionFilter, Dispatch<SetStateAction<TransactionFilter>>, Item[]];

const toLocalDate = (isoDate: string): string => new Date(isoDate).toLocaleDateString('en-CA');

const toAmountText = (cents: number): string => (Math.abs(cents) / 100).toFixed(2);

const toDateText = (isoDate: string): string => {
    const readable = new Date(isoDate).toLocaleDateString('en-US', {month: 'long', day: 'numeric', year: 'numeric'});
    return `${toLocalDate(isoDate)} ${readable}`;
};

const searchOptions: IFuseOptions<SearchRecord> = {
    keys: ['description', 'amounts', 'dates'],
    ignoreLocation: true,
    threshold: 0.3
};

const toSearchRecord = (searchable: Searchable, index: number): SearchRecord => ({
    index,
    description: searchable.description,
    amounts: searchable.entries.map((entry) => toAmountText(entry.amount)).join(' '),
    dates: searchable.entries.map((entry) => toDateText(entry.date)).join(' ')
});

const matchesFilter = (filter: TransactionFilter, searchable: Searchable): boolean =>
    (filter.from === '' || searchable.entries.some((entry) => toLocalDate(entry.date) >= filter.from))
    && (filter.to === '' || searchable.entries.some((entry) => toLocalDate(entry.date) <= filter.to))
    && (filter.tags.length === 0 || searchable.entries.some((entry) => entry.tags?.some((tag) => filter.tags.includes(tag))))
    && (filter.accountId === null || searchable.entries.some((entry) => entry.accountId === filter.accountId));

const transactionToSearchable = (transaction: Transaction): Searchable => ({description: transaction.description, entries: [transaction]});

const rowToSearchable = (row: TransactionRow): Searchable => ({
    description: row.journal?.description ?? row.transactions[0]?.description ?? '',
    entries: row.transactions
});

const useFilteredItems = <Item, >(items: Item[], toSearchable: (item: Item) => Searchable): FilteredResult<Item> => {
    const [filter, setFilter] = useState<TransactionFilter>(emptyTransactionFilter);
    const fuse = useMemo(
        () => new Fuse(items.map((item, index) => toSearchRecord(toSearchable(item), index)), searchOptions),
        [items, toSearchable]
    );
    const filtered = useMemo(() => {
        const search = filter.search.trim();
        const matchedIndexes = search === '' ? null : new Set(fuse.search(search).map((result) => result.item.index));

        return items.filter((item, index) => (matchedIndexes === null || matchedIndexes.has(index)) && matchesFilter(filter, toSearchable(item)));
    }, [items, filter, fuse, toSearchable]);

    return [filter, setFilter, filtered];
};

export const useFilteredTransactions = (transactions: Transaction[]): FilteredResult<Transaction> =>
    useFilteredItems(transactions, transactionToSearchable);

export const useFilteredTransactionRows = (rows: TransactionRow[]): FilteredResult<TransactionRow> =>
    useFilteredItems(rows, rowToSearchable);
