import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import dayjs from '@/utils/dayjsConfig';
import type { TeacherResponse } from '@bac/contracts/schemas/teacher/teacherResponse';
import type { ColumnDef } from '@tanstack/react-table';
import type { TFunction } from 'i18next';
import { MoreHorizontal, SquarePen, Trash2 } from 'lucide-react';
import { getTeacherFullName, getTeacherInitials } from '../utils/teacher-name';

interface GetTeachersColumnsOptions {
  t: TFunction<['teachers', 'common']>;
  onEditTeacher: (teacher: TeacherResponse) => void;
  onDeleteTeacher: (teacher: TeacherResponse) => void;
}

export const getTeachersColumns = ({
  t,
  onEditTeacher,
  onDeleteTeacher,
}: GetTeachersColumnsOptions): ColumnDef<TeacherResponse>[] => [
  {
    id: 'name',
    header: t('table.columns.name'),
    cell: ({ row }) => {
      const teacher = row.original;
      const fullName = getTeacherFullName(teacher);

      return (
        <div className='flex w-fit items-center gap-3'>
          <Avatar>
            <AvatarFallback>{getTeacherInitials(teacher)}</AvatarFallback>
          </Avatar>
          <span className='truncate font-medium'>{fullName}</span>
        </div>
      );
    },
  },
  {
    accessorKey: 'publicId',
    header: t('table.columns.publicId'),
    cell: ({ row }) => <span className='text-muted-foreground font-mono text-xs'>{row.original.publicId}</span>,
  },
  {
    accessorKey: 'subject',
    header: t('table.columns.subject'),
    cell: ({ row }) =>
      row.original.isTeacher && row.original.subject ? (
        <Badge variant='secondary'>{row.original.subject}</Badge>
      ) : (
        <Badge variant='outline' className='text-muted-foreground'>
          {t('table.notATeacher')}
        </Badge>
      ),
  },
  {
    accessorKey: 'createdAt',
    header: t('table.columns.createdAt'),
    cell: ({ row }) => <span className='text-muted-foreground'>{dayjs(row.original.createdAt).format('LL')}</span>,
  },
  {
    id: 'actions',
    header: () => <span className='sr-only'>{t('table.columns.actions')}</span>,
    cell: ({ row }) => (
      <div className='flex justify-end'>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant='ghost' size='icon-sm' aria-label={t('table.columns.actions')}>
              <MoreHorizontal className='size-4' />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align='end'>
            <DropdownMenuItem onClick={() => onEditTeacher(row.original)}>
              <SquarePen className='size-4' />
              {t('common:actions.edit')}
            </DropdownMenuItem>
            <DropdownMenuItem variant='destructive' onClick={() => onDeleteTeacher(row.original)}>
              <Trash2 className='size-4' />
              {t('common:actions.delete')}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    ),
  },
];
