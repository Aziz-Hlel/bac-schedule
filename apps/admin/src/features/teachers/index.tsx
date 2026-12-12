import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { TeachersTable } from './components/teachers-table';
import { CreateTeacherDialog } from './dialogs/create-teacher-dialog';

const Teachers = () => {
  const { t } = useTranslation('teachers');
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  return (
    <div className='px-4 pb-4'>
      <div className='w-full space-y-6'>
        <div className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
          <div>
            <h1 className='text-2xl font-semibold tracking-tight'>{t('page.title')}</h1>
            <p className='text-muted-foreground text-sm'>{t('page.description')}</p>
          </div>

          <Button onClick={() => setIsCreateOpen(true)}>
            <Plus className='size-4' />
            {t('page.add')}
          </Button>
        </div>

        <TeachersTable />
      </div>

      <CreateTeacherDialog open={isCreateOpen} onOpenChange={setIsCreateOpen} />
    </div>
  );
};

export default Teachers;
