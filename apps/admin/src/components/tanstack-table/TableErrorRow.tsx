import { getApiErrorMessage } from '@/Api/errors';
import { useTranslation } from 'react-i18next';
import { Button } from '../ui/button';
import { TableCell, TableRow } from '../ui/table';

interface TableErrorRowProps {
  error: Error | null;
  columnsLength: number;
  refetch: () => unknown;
}

const TableErrorRow = ({ error, columnsLength, refetch }: TableErrorRowProps) => {
  const { t } = useTranslation();

  return (
    <TableRow>
      <TableCell colSpan={columnsLength} className='h-32 text-center'>
        <div className='flex flex-col items-center gap-2'>
          <p className='text-destructive text-sm'>{getApiErrorMessage(error, t('states.loadFailed'))}</p>
          <Button variant='outline' size='sm' onClick={() => refetch()}>
            {t('states.retry')}
          </Button>
        </div>
      </TableCell>
    </TableRow>
  );
};

export default TableErrorRow;
