import { flexRender, type RowData, type Table } from '@tanstack/react-table';
import { TableHead, TableRow } from '../ui/table';

interface TableHeadersCompProps<TData extends RowData> {
  table: Table<TData>;
}

const TableHeadersComp = <TData extends RowData>({ table }: TableHeadersCompProps<TData>) => {
  return (
    <>
      {table.getHeaderGroups().map((headerGroup) => (
        <TableRow key={headerGroup.id}>
          {headerGroup.headers.map((header) => (
            <TableHead key={header.id}>
              {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
            </TableHead>
          ))}
        </TableRow>
      ))}
    </>
  );
};

export default TableHeadersComp;
