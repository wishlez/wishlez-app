import {Table, TableBody, TableCell, TableHead, TableHeader, TableRow} from '@/components/ui/table';
import {ColumnDef, columnVisibilityFeature, type OnChangeFn, RowData, rowSelectionFeature, RowSelectionState, tableFeatures, useTable} from '@tanstack/react-table';

const dataTableFeatures = tableFeatures({
    columnVisibilityFeature,
    rowSelectionFeature
});

export type DataTableFeatures = typeof dataTableFeatures;

type DataTableProps<TData extends RowData> = {
    columns: ColumnDef<DataTableFeatures, TData>[];
    data: TData[];
    getRowId: (row: TData) => string;
    rowSelection: RowSelectionState;
    onRowSelectionChange: OnChangeFn<RowSelectionState>;
}

export const DataTable = <TData extends RowData>(props: DataTableProps<TData>) => {
    const table = useTable({
        features: dataTableFeatures,
        data: props.data,
        columns: props.columns,
        getRowId: props.getRowId,
        enableMultiRowSelection: false,
        state: {rowSelection: props.rowSelection},
        onRowSelectionChange: props.onRowSelectionChange
    });

    return (
        <div className="overflow-hidden rounded-md border">
            <Table>
                <TableHeader>
                    {table.getHeaderGroups().map((headerGroup) => (
                        <TableRow key={headerGroup.id}>
                            {headerGroup.headers.map((header) => {
                                return (
                                    <TableHead key={header.id}>
                                        {header.isPlaceholder ? null : (
                                            <table.FlexRender header={header}/>
                                        )}
                                    </TableHead>
                                );
                            })}
                        </TableRow>
                    ))}
                </TableHeader>
                <TableBody>
                    {table.getRowModel().rows?.length ? (
                        table.getRowModel().rows.map((row) => (
                            <TableRow
                                key={row.id}
                                data-state={row.getIsSelected() && 'selected'}
                                onClick={() => row.toggleSelected(true)}
                                className="cursor-pointer"
                            >
                                {row.getVisibleCells().map((cell) => (
                                    <TableCell key={cell.id}>
                                        <table.FlexRender cell={cell}/>
                                    </TableCell>
                                ))}
                            </TableRow>
                        ))
                    ) : (
                        <TableRow>
                            <TableCell colSpan={props.columns.length} className="h-24 text-center">
                                No results.
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </div>
    );
};
