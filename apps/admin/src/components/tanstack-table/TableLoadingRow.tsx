import { Skeleton } from '../ui/skeleton';
import { TableCell, TableRow } from '../ui/table';

interface TableLoadingRowProps {
  columnsLength: number;
}

const TableLoadingRow = ({ columnsLength }: TableLoadingRowProps) => {
  return Array.from({ length: 5 }).map((_, rowIdx) => (
    <TableRow key={rowIdx}>
      {Array.from({ length: columnsLength }).map((_, colIdx) => (
        <TableCell key={colIdx}>
          <Skeleton className='h-4 w-full max-w-40' />
        </TableCell>
      ))}
    </TableRow>
  ));
};

export default TableLoadingRow;
