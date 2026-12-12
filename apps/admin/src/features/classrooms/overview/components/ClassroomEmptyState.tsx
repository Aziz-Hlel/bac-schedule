import React from 'react';
import { Button } from '@/components/ui/button';
import { DoorClosed, SearchX, Plus } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface ClassroomEmptyStateProps {
  isSearchActive?: boolean;
  onClearSearch?: () => void;
}

export const ClassroomEmptyState: React.FC<ClassroomEmptyStateProps> = ({ isSearchActive = false, onClearSearch }) => {
  const { t } = useTranslation('classrooms');

  return (
    <div className='border-border/80 bg-card/30 flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-dashed p-8 text-center'>
      <div className='bg-muted/80 text-muted-foreground flex h-14 w-14 items-center justify-center rounded-2xl shadow-sm'>
        {isSearchActive ? <SearchX className='h-7 w-7 opacity-80' /> : <DoorClosed className='h-7 w-7 opacity-80' />}
      </div>

      <h3 className='text-foreground mt-4 text-base font-semibold'>
        {isSearchActive ? t('overview.emptyState.searchTitle') : t('overview.emptyState.title')}
      </h3>

      <p className='text-muted-foreground mt-1 max-w-sm text-sm'>
        {isSearchActive ? t('overview.emptyState.searchDescription') : t('overview.emptyState.description')}
      </p>

      <div className='mt-6 flex items-center gap-3'>
        {isSearchActive ? (
          <Button variant='outline' size='sm' onClick={onClearSearch}>
            {t('overview.emptyState.clearSearch')}
          </Button>
        ) : (
          <Button
            size='sm'
            className='flex items-center gap-2'
            onClick={() => {
              // Display only - no logic
            }}
          >
            <Plus className='h-4 w-4' />
            <span>{t('overview.emptyState.add')}</span>
          </Button>
        )}
      </div>
    </div>
  );
};
