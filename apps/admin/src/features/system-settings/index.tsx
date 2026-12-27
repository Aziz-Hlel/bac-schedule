import { useQuery } from '@tanstack/react-query';
import { AlertCircle, BookOpen, CalendarClock, RefreshCw } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import systemSettingService from '@/api2/service/systemSettingService';
import { Button } from '@/components/ui/button';
import BreadcrumbHeader from '@/pages/Header';

import { SessionDetailCard } from './components/SessionDetailCard';
import { SystemSettingsEmptyState } from './components/SystemSettingsEmptyState';
import { SystemSettingsHeader } from './components/SystemSettingsHeader';
import { SystemSettingsSkeletons } from './components/SystemSettingsSkeletons';
import { SystemSettingsTimeline } from './components/SystemSettingsTimeline';
import { EditSystemSettingsDialog } from './dialogs/edit-system-settings';

const SystemSettingsFeature: React.FC = () => {
  const { t } = useTranslation(['system-settings', 'common']);
  const [isEditOpen, setIsEditOpen] = useState<boolean>(false);

  const {
    data: settings,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['system-settings'],
    queryFn: () => systemSettingService.get(),
  });

  const isConfigured = Boolean(
    settings?.principalStartDate && settings?.principalEndDate && settings?.retakeStartDate && settings?.retakeEndDate,
  );

  return (
    <div className='bg-background flex min-h-screen flex-col'>
      <BreadcrumbHeader breadcrumbs={[{ title: t('header.title'), href: '/system-settings' }]} />

      <main className='mx-auto w-full max-w-6xl flex-1 space-y-6 p-4 md:p-6 lg:p-8'>
        {/* Header Section */}
        <SystemSettingsHeader isConfigured={isConfigured} onEdit={() => setIsEditOpen(true)} />

        {/* Loading State */}
        {isLoading ? (
          <SystemSettingsSkeletons />
        ) : isError ? (
          /* Error State */
          <div className='border-destructive/30 bg-destructive/5 text-destructive space-y-3 rounded-xl border p-6 text-center'>
            <div className='bg-destructive/10 mx-auto flex h-10 w-10 items-center justify-center rounded-full'>
              <AlertCircle className='h-5 w-5' />
            </div>
            <div>
              <p className='text-sm font-semibold'>{t('error.title')}</p>
              <p className='mx-auto mt-1 max-w-md text-xs opacity-80'>
                {(error as Error)?.message || t('error.fallback')}
              </p>
            </div>
            <Button variant='outline' size='sm' onClick={() => refetch()} className='mt-2 gap-2'>
              <RefreshCw className='h-3.5 w-3.5' />
              <span>{t('common:states.retry')}</span>
            </Button>
          </div>
        ) : !isConfigured && !settings?.principalStartDate && !settings?.principalEndDate ? (
          /* Empty / Unconfigured State */
          <div className='space-y-6'>
            <SystemSettingsEmptyState onConfigure={() => setIsEditOpen(true)} />
          </div>
        ) : (
          /* Configured / Active Display */
          <div className='animate-in fade-in-50 space-y-6 duration-300'>
            {/* Session Cards Grid */}
            <div className='grid grid-cols-1 gap-6 md:grid-cols-2'>
              <SessionDetailCard
                title={t('sessions.principal.title')}
                subtitle={t('sessions.principal.cardSubtitle')}
                badgeLabel={t('sessions.principal.stage')}
                startDate={settings?.principalStartDate ?? null}
                endDate={settings?.principalEndDate ?? null}
                icon={BookOpen}
                accentColor='primary'
              />

              <SessionDetailCard
                title={t('sessions.retake.title')}
                subtitle={t('sessions.retake.cardSubtitle')}
                badgeLabel={t('sessions.retake.stage')}
                startDate={settings?.retakeStartDate ?? null}
                endDate={settings?.retakeEndDate ?? null}
                icon={CalendarClock}
                accentColor='amber'
              />
            </div>

            {/* Sequence & Timeline Overview */}
            <SystemSettingsTimeline
              principalStartDate={settings?.principalStartDate ?? null}
              principalEndDate={settings?.principalEndDate ?? null}
              retakeStartDate={settings?.retakeStartDate ?? null}
              retakeEndDate={settings?.retakeEndDate ?? null}
            />
          </div>
        )}
      </main>

      {/* Edit Dialog */}
      {isEditOpen && <EditSystemSettingsDialog settings={settings} onClose={() => setIsEditOpen(false)} />}
    </div>
  );
};

export default SystemSettingsFeature;
