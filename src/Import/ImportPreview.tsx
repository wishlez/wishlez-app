import {AmountText} from '@/components/AmountText.tsx';
import {DataTable, DataTableFeatures} from '@/components/DataTable.tsx';
import {DateText} from '@/components/DateText.tsx';
import {createColumnHelper} from '@tanstack/react-table';
import {FC, useMemo} from 'react';
import {useTranslation} from 'react-i18next';

export type ImportPreviewRow = {
    id: string;
    description: string | null;
    date: Date | null;
    amount: number | null;
};

const columnHelper = createColumnHelper<DataTableFeatures, ImportPreviewRow>();

type ImportPreviewProps = {
    rows: ImportPreviewRow[];
};

export const ImportPreview: FC<ImportPreviewProps> = (props) => {
    const {t} = useTranslation();

    const columns = useMemo(() => columnHelper.columns([
        columnHelper.accessor('description', {
            header: t('transactions.columns.description'),
            meta: {className: 'w-full max-w-0 truncate'}
        }),
        columnHelper.accessor('date', {
            header: t('transactions.columns.date'),
            cell: (info) => info.getValue() && <DateText>{info.getValue()!.toISOString()}</DateText>
        }),
        columnHelper.accessor('amount', {
            header: t('transactions.columns.amount'),
            cell: (info) => info.getValue() != null && <AmountText>{info.getValue()}</AmountText>,
            meta: {className: 'text-right'}
        })
    ]), [t]);

    return (
        <DataTable
            columns={columns}
            data={props.rows}
            getRowId={(row) => row.id}
        />
    );
};
