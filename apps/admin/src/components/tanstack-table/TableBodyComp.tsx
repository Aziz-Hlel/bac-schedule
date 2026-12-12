import { flexRender, type RowData, type Table } from '@tanstack/react-table';
import { useTranslation } from 'react-i18next';
import { TableCell, TableRow } from '../ui/table';

interface TableBodyCompProps<TData extends RowData> {
  table: Table<TData>;
  emptyMessage?: string;
}

const TableBodyComp = <TData extends RowData>({ table, emptyMessage }: TableBodyCompProps<TData>) => {
  const { t } = useTranslation();
  const rows = table.getRowModel().rows;

  if (rows.length === 0) {
    return (
      <TableRow>
        <TableCell colSpan={table.getAllLeafColumns().length} className='text-muted-foreground h-32 text-center'>
          {emptyMessage ?? t('states.noResults')}
        </TableCell>
      </TableRow>
    );
  }

  return (
    <>
      {rows.map((row) => (
        <TableRow key={row.id}>
          {row.getVisibleCells().map((cell) => (
            <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
          ))}
        </TableRow>
      ))}
    </>
  );
};

export default TableBodyComp;
