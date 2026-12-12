import TableBodyComp from '@/components/tanstack-table/TableBodyComp';
import TableErrorRow from '@/components/tanstack-table/TableErrorRow';
import TableHeadersComp from '@/components/tanstack-table/TableHeadersComp';
import TableLoadingRow from '@/components/tanstack-table/TableLoadingRow';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableHeader } from '@/components/ui/table';
import { cn } from '@/lib/utils';
import type { TeacherResponse } from '@bac/contracts/schemas/teacher/teacherResponse';
import { getCoreRowModel, useReactTable } from '@tanstack/react-table';
import { useDebounce } from '@uidotdev/usehooks';
import { ChevronLeft, ChevronRight, RefreshCw, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { DeleteTeacherDialog } from '../dialogs/delete-teacher-dialog';
import { UpdateTeacherDialog } from '../dialogs/update-teacher-dialog';
import { useTeachers } from '../hooks/use-teachers';
import { getTeachersColumns } from './teachers-columns';

export const TeachersTable = () => {
  const { t } = useTranslation(['teachers', 'common']);
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(10);
  const [searchInput, setSearchInput] = useState('');

  const [teacherToEdit, setTeacherToEdit] = useState<TeacherResponse | null>(null);
  const [teacherToDelete, setTeacherToDelete] = useState<TeacherResponse | null>(null);

  const debouncedSearch = useDebounce(searchInput, 300);

  const { data, isLoading, isFetching, isError, error, refetch, isSuccess } = useTeachers({
    page,
    size,
    search: debouncedSearch,
    sortBy: 'createdAt',
    order: 'desc',
  });

  const items = data?.items ?? [];
  const pagination = data?.pagination;

  const totalPages = Math.max(pagination?.totalPages ?? 1, 1);
  const totalElements = pagination?.totalElements ?? 0;

  const columns = useMemo(
    () =>
      getTeachersColumns({
        t,
        onEditTeacher: setTeacherToEdit,
        onDeleteTeacher: setTeacherToDelete,
      }),
    [t],
  );

  const table = useReactTable({
    data: items,
    columns,
    getCoreRowModel: getCoreRowModel(),
    manualPagination: true,
    pageCount: totalPages,
  });

  const handleSearchChange = (value: string) => {
    setSearchInput(value);
    setPage(1);
  };

  const handlePageSizeChange = (value: string) => {
    setSize(Number(value));
    setPage(1);
  };

  const handlePreviousPage = () => {
    setPage((current) => Math.max(1, current - 1));
  };

  const handleNextPage = () => {
    setPage((current) => Math.min(totalPages, current + 1));
  };

  return (
    <div className='space-y-4'>
      {/* Search and refresh toolbar */}
      <div className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
        <div className='relative w-full sm:max-w-xs'>
          <Search className='text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2' />
          <Input
            value={searchInput}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder={t('table.searchPlaceholder')}
            className='ps-9'
          />
        </div>

        <Button variant='outline' size='sm' onClick={() => refetch()} disabled={isFetching}>
          <RefreshCw className={cn('size-4', isFetching && 'animate-spin')} />
          {t('table.refresh')}
        </Button>
      </div>

      {/* Teachers data table */}
      <div className='overflow-hidden rounded-md border'>
        <Table>
          <TableHeader className='bg-muted/50'>
            <TableHeadersComp table={table} />
          </TableHeader>

          <TableBody>
            {isLoading && <TableLoadingRow columnsLength={columns.length} />}

            {isError && <TableErrorRow error={error} refetch={refetch} columnsLength={columns.length} />}

            {isSuccess && <TableBodyComp table={table} emptyMessage={t('table.empty')} />}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
        <p className='text-muted-foreground text-sm'>{t('table.total', { count: totalElements })}</p>

        <div className='flex items-center gap-6'>
          {/* Rows per page */}
          <div className='flex items-center gap-2'>
            <span className='text-muted-foreground text-sm'>{t('common:table.rowsPerPage')}</span>
            <Select value={String(size)} onValueChange={handlePageSizeChange}>
              <SelectTrigger className='h-8 w-18'>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='10'>10</SelectItem>
                <SelectItem value='20'>20</SelectItem>
                <SelectItem value='50'>50</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Page navigation */}
          <div className='flex items-center gap-2'>
            <span className='text-muted-foreground text-sm'>{t('common:table.pageOf', { page, totalPages })}</span>
            <Button
              variant='outline'
              size='icon-sm'
              disabled={page <= 1 || isFetching}
              onClick={handlePreviousPage}
              aria-label={t('common:table.previousPage')}
            >
              <ChevronLeft className='size-4' />
            </Button>
            <Button
              variant='outline'
              size='icon-sm'
              disabled={page >= totalPages || isFetching}
              onClick={handleNextPage}
              aria-label={t('common:table.nextPage')}
            >
              <ChevronRight className='size-4' />
            </Button>
          </div>
        </div>
      </div>

      {/* Edit teacher dialog */}
      {teacherToEdit && (
        <UpdateTeacherDialog
          teacher={teacherToEdit}
          open={Boolean(teacherToEdit)}
          onOpenChange={(open) => {
            if (!open) setTeacherToEdit(null);
          }}
        />
      )}

      {/* Delete teacher dialog */}
      <DeleteTeacherDialog
        teacher={teacherToDelete}
        open={Boolean(teacherToDelete)}
        onOpenChange={(open) => {
          if (!open) setTeacherToDelete(null);
        }}
      />
    </div>
  );
};
