import {ContextMenu, ContextMenuContent, ContextMenuTrigger} from '@/components/ui/context-menu.tsx';
import {Table, TableBody, TableCell, TableHead, TableHeader, TableRow} from '@/components/ui/table';
import {ColumnDef, columnVisibilityFeature, type OnChangeFn, RowData, rowSelectionFeature, RowSelectionState, tableFeatures, useTable} from '@tanstack/react-table';
import {ReactNode} from 'react';

const dataTableFeatures = tableFeatures({
    columnVisibilityFeature,
    rowSelectionFeature,
    columnMeta: {} as { className?: string }
});

export type DataTableFeatures = typeof dataTableFeatures;

type DataTableProps<TData extends RowData> = {
    columns: ColumnDef<DataTableFeatures, TData>[];
    data: TData[];
    getRowId: (row: TData) => string;
    rowSelection?: RowSelectionState;
    onRowSelectionChange?: OnChangeFn<RowSelectionState>;
    onRowDoubleClick?: (row: TData) => void;
    rowMenu?: (row: TData) => ReactNode;
    multiRowSelection?: boolean;
}

export const DataTable = <TData extends RowData>(props: DataTableProps<TData>) => {
    const table = useTable({
        features: dataTableFeatures,
        data: props.data,
        columns: props.columns,
        getRowId: props.getRowId,
        enableMultiRowSelection: props.multiRowSelection ?? false,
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
                                    <TableHead key={header.id} className={header.column.columnDef.meta?.className}>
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
                        table.getRowModel().rows.map((row) => {
                            const tableRow = (
                                <TableRow
                                    key={row.id}
                                    data-state={row.getIsSelected() && 'selected'}
                                    onClick={() => props.multiRowSelection ? row.toggleSelected() : row.toggleSelected(true)}
                                    onContextMenu={() => props.multiRowSelection ? row.toggleSelected() : row.toggleSelected(true)}
                                    onDoubleClick={() => props.onRowDoubleClick?.(row.original)}
                                    className={'cursor-pointer data-[state=selected]:bg-primary/35'}
                                >
                                    {row.getVisibleCells().map((cell) => (
                                        <TableCell key={cell.id} className={cell.column.columnDef.meta?.className}>
                                            <table.FlexRender cell={cell}/>
                                        </TableCell>
                                    ))}
                                </TableRow>
                            );

                            return props.rowMenu ? (
                                <ContextMenu key={row.id}>
                                    <ContextMenuTrigger render={tableRow}/>
                                    <ContextMenuContent>{props.rowMenu(row.original)}</ContextMenuContent>
                                </ContextMenu>
                            ) : tableRow;
                        })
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
