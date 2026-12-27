import { getApiErrorMessage } from '@/api/errors';
import type { ExamSessionSummaryRes, ExamSummaryRes } from '@/api/generated';
import { listExamsByMajorOptions, setClassroomExamSessionsMutation } from '@/api/generated/@tanstack/react-query.gen';
import { tagKey } from '@/api/query-keys';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { FieldError, FieldGroup } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import { useCurrentSchool } from '@/contexts/CurrentSchoolContext';
import { API_TAGS } from '@bac/contracts2/constants/api-tags';
import {
  setExamSessionsReqSchema,
  type SetExamSessionsReq,
} from '@bac/contracts2/schemas/exam-session/set-exam-sessions.req';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { BookOpen, Calendar, CheckCircle2, Clock, RotateCcw, Search, Sparkles } from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { Controller, useForm, type SubmitHandler } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import { formatEnumLabel } from '@/utils/formatEnumLabel';

interface UpdateClassroomExamsProps {
  onClose: () => void;
  currentExams: ExamSessionSummaryRes[];
  classroomId: string;
}

export const UpdateClassroomExamsDialog: React.FC<UpdateClassroomExamsProps> = ({
  onClose,
  currentExams,
  classroomId,
}) => {
  const { t } = useTranslation(['classrooms', 'common']);
  const schoolId = useCurrentSchool();
  const queryClient = useQueryClient();
  const [searchQuery, setSearchQuery] = useState('');

  // Every exam of the current term, grouped by major
  const { data, isLoading, isError, error } = useQuery(listExamsByMajorOptions());
  const examsByMajor = data?.data;

  const { majorGroups, electiveExams, allExamIds } = useMemo(() => {
    const { ELECTIVE: electiveExams = [], ...majors } = examsByMajor ?? {};
    const majorGroups = Object.entries(majors).map(([name, exams]) => ({ name, exams }));
    const allExamIds = [...majorGroups.flatMap((major) => major.exams), ...electiveExams].map((exam) => exam.id);

    return { majorGroups, electiveExams, allExamIds };
  }, [examsByMajor]);

  // `currentExams` has both terms, but only the exams of the current term can be saved.
  const values: SetExamSessionsReq | undefined = useMemo(() => {
    if (!examsByMajor) return undefined;

    const currentTermIds = new Set(allExamIds);
    return { examIds: currentExams.map((session) => session.exam.id).filter((id) => currentTermIds.has(id)) };
  }, [examsByMajor, allExamIds, currentExams]);

  const form = useForm<SetExamSessionsReq>({
    resolver: zodResolver(setExamSessionsReqSchema),
    defaultValues: { examIds: [] },
    values,
  });

  // Mutation to update classroom exams
  const { mutateAsync, isPending } = useMutation({
    ...setClassroomExamSessionsMutation(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: tagKey(API_TAGS.EXAM_SESSIONS) });
      queryClient.invalidateQueries({ queryKey: tagKey(API_TAGS.CLASSROOMS) });
      toast.success(t('calendar.updateExams.success'));
      onClose();
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, t('calendar.updateExams.error')));
    },
  });

  const onSubmit: SubmitHandler<SetExamSessionsReq> = async (data) => {
    try {
      await mutateAsync({ path: { schoolId, classroomId }, body: data });
    } catch {
      // Handled in onError
    }
  };

  // Filter helper for search
  const filterExams = (exams: ExamSummaryRes[]) => {
    if (!searchQuery.trim()) return exams;
    const query = searchQuery.trim().toLowerCase();
    return exams.filter((exam) => formatEnumLabel(exam.subject).toLowerCase().includes(query));
  };

  return (
    <Dialog open={true} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className='flex max-h-[90vh] max-w-4xl flex-col gap-0 overflow-hidden p-0 sm:max-w-7xl'>
        <DialogHeader className='border-border/60 border-b p-6 pb-4'>
          <div className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
            <div>
              <DialogTitle className='text-xl font-semibold tracking-tight'>
                {t('calendar.updateExams.title')}
              </DialogTitle>
              <DialogDescription className='text-muted-foreground mt-1 text-xs'>
                {t('calendar.updateExams.description')}
              </DialogDescription>
            </div>
            <div className='flex items-center gap-2'>
              <Badge variant='secondary' className='px-3 py-1 text-xs font-medium'>
                <CheckCircle2 className='text-primary mr-1.5 h-3.5 w-3.5' />
                {t('calendar.updateExams.selectedBadge', {
                  selected: (form.watch('examIds') || []).length,
                  total: allExamIds.length,
                })}
              </Badge>
            </div>
          </div>

          {/* Quick Actions & Search Bar */}
          <div className='border-border/40 mt-4 flex flex-col items-stretch justify-between gap-3 border-t pt-3 sm:flex-row sm:items-center'>
            <div className='relative max-w-sm flex-1'>
              <Search className='text-muted-foreground absolute top-2.5 left-2.5 h-4 w-4' />
              <Input
                placeholder={t('calendar.updateExams.searchPlaceholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className='h-9 pl-9 text-xs'
              />
            </div>

            <Button
              type='button'
              variant='ghost'
              size='sm'
              onClick={() =>
                form.setValue('examIds', [], {
                  shouldValidate: true,
                  shouldDirty: true,
                })
              }
              className='text-muted-foreground hover:text-foreground h-8 gap-1.5 text-xs'
              disabled={isLoading || (form.watch('examIds') || []).length === 0}
            >
              <RotateCcw className='h-3.5 w-3.5' />
              {t('calendar.updateExams.clearAll')}
            </Button>
          </div>
        </DialogHeader>

        {/* Form Body */}
        <form onSubmit={form.handleSubmit(onSubmit)} className='flex h-full min-h-0 flex-1 flex-col space-y-0'>
          <div className='min-h-0 flex-1 scrollbar-thin scrollbar-thumb-neutral-300 scrollbar-track-transparent space-y-6 overflow-y-auto overscroll-contain p-6 hover:scrollbar-thumb-neutral-400'>
            <FieldGroup>
              <Controller
                name='examIds'
                control={form.control}
                render={({ field, fieldState }) => {
                  const currentSelectedIds = field.value || [];
                  const selectedSet = new Set(currentSelectedIds);

                  const toggleExam = (examId: string) => {
                    const next = new Set(selectedSet);
                    if (next.has(examId)) {
                      next.delete(examId);
                    } else {
                      next.add(examId);
                    }
                    field.onChange(Array.from(next));
                  };

                  const toggleGroup = (exams: ExamSummaryRes[]) => {
                    const groupExamIds = exams.map((e) => e.id);
                    const allSelected = groupExamIds.every((id) => selectedSet.has(id));
                    const next = new Set(selectedSet);

                    if (allSelected) {
                      groupExamIds.forEach((id) => next.delete(id));
                    } else {
                      groupExamIds.forEach((id) => next.add(id));
                    }

                    field.onChange(Array.from(next));
                  };

                  return (
                    <>
                      {fieldState.invalid && <FieldError errors={[fieldState.error]} />}

                      {isLoading ? (
                        <div className='flex flex-col items-center justify-center space-y-3 py-16'>
                          <Spinner className='text-primary h-8 w-8' />
                          <p className='text-muted-foreground text-xs'>{t('calendar.updateExams.loading')}</p>
                        </div>
                      ) : isError ? (
                        <p className='text-destructive py-16 text-center text-sm'>
                          {getApiErrorMessage(error, t('common:states.loadFailed'))}
                        </p>
                      ) : (
                        <div className='space-y-6'>
                          {/* Majors Grid */}
                          <div>
                            <div className='mb-3 flex items-center gap-2'>
                              <BookOpen className='text-primary h-4 w-4' />
                              <h3 className='text-foreground text-sm font-semibold'>
                                {t('calendar.updateExams.majors')}
                              </h3>
                              <span className='text-muted-foreground text-xs'>
                                {t('calendar.updateExams.majorsAvailable', { available: majorGroups.length })}
                              </span>
                            </div>

                            <div className='grid grid-cols-1 gap-4 md:grid-cols-3'>
                              {majorGroups.map((major) => {
                                const filteredExams = filterExams(major.exams);
                                if (filteredExams.length === 0 && searchQuery) return null;

                                const groupExamIds = major.exams.map((e) => e.id);
                                const selectedCount = groupExamIds.filter((id) => selectedSet.has(id)).length;
                                const isAllSelected = groupExamIds.length > 0 && selectedCount === groupExamIds.length;
                                const isIndeterminate = selectedCount > 0 && !isAllSelected;

                                return (
                                  <div
                                    key={major.name}
                                    className='border-border bg-card/60 hover:border-border/80 flex flex-col rounded-xl border p-4 shadow-xs transition-all duration-200'
                                  >
                                    {/* Major Header with Select All Checkbox */}
                                    <div className='border-border/50 flex items-center justify-between border-b pb-3'>
                                      <label className='flex cursor-pointer items-center gap-2.5 select-none'>
                                        <Checkbox
                                          checked={isIndeterminate ? 'indeterminate' : isAllSelected}
                                          onCheckedChange={() => toggleGroup(major.exams)}
                                        />
                                        <span className='text-foreground text-sm font-semibold'>
                                          {formatEnumLabel(major.name)}
                                        </span>
                                      </label>
                                      <Badge
                                        variant={selectedCount > 0 ? 'default' : 'outline'}
                                        className='h-5 px-2 text-[11px] font-medium'
                                      >
                                        {selectedCount}/{major.exams.length}
                                      </Badge>
                                    </div>

                                    {/* Individual Exam Items */}
                                    <div className='mt-3 flex-1 space-y-2'>
                                      {filteredExams.length === 0 ? (
                                        <p className='text-muted-foreground py-2 text-center text-xs'>
                                          {t('calendar.updateExams.noMatchingExams')}
                                        </p>
                                      ) : (
                                        filteredExams.map((exam) => {
                                          const isChecked = selectedSet.has(exam.id);
                                          return (
                                            <label
                                              key={exam.id}
                                              className={`flex cursor-pointer items-center justify-between rounded-lg border p-2 text-xs transition-colors select-none ${
                                                isChecked
                                                  ? 'bg-primary/5 border-primary/20 text-foreground'
                                                  : 'bg-muted/30 text-muted-foreground hover:bg-muted/60 border-transparent'
                                              }`}
                                            >
                                              <div className='flex min-w-0 items-center gap-2.5'>
                                                <Checkbox
                                                  checked={isChecked}
                                                  onCheckedChange={() => toggleExam(exam.id)}
                                                />
                                                <span className='truncate font-medium'>
                                                  {formatEnumLabel(exam.subject)}
                                                </span>
                                              </div>
                                              <div className='text-muted-foreground flex shrink-0 items-center gap-2 text-[11px]'>
                                                <span className='flex items-center gap-1'>
                                                  <Calendar className='h-3 w-3' />
                                                  {dayjs(exam.date).format('MMM D')}
                                                </span>
                                                <span className='flex items-center gap-1'>
                                                  <Clock className='h-3 w-3' />
                                                  {exam.startTime} - {exam.endTime}
                                                </span>
                                              </div>
                                            </label>
                                          );
                                        })
                                      )}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>

                          {/* Optional / Elective Exams Section */}
                          {electiveExams.length > 0 && (
                            <div className='pt-2'>
                              <div className='mb-3 flex items-center gap-2'>
                                <Sparkles className='h-4 w-4 text-purple-500' />
                                <h3 className='text-foreground text-sm font-semibold'>
                                  {t('calendar.updateExams.electives')}
                                </h3>
                                <Badge
                                  variant='outline'
                                  className='border-purple-200 bg-purple-500/10 text-[11px] text-purple-600 dark:border-purple-900 dark:text-purple-400'
                                >
                                  {t('calendar.updateExams.optional')}
                                </Badge>
                              </div>

                              {(() => {
                                const filteredElectives = filterExams(electiveExams);
                                const electiveIds = electiveExams.map((e) => e.id);
                                const selectedElectivesCount = electiveIds.filter((id) => selectedSet.has(id)).length;
                                const isAllElectivesSelected =
                                  electiveIds.length > 0 && selectedElectivesCount === electiveIds.length;
                                const isElectivesIndeterminate = selectedElectivesCount > 0 && !isAllElectivesSelected;

                                return (
                                  <div className='rounded-xl border border-purple-200/60 bg-purple-50/30 p-4 shadow-xs dark:border-purple-900/50 dark:bg-purple-950/20'>
                                    <div className='flex items-center justify-between border-b border-purple-100 pb-3 dark:border-purple-900/60'>
                                      <label className='flex cursor-pointer items-center gap-2.5 select-none'>
                                        <Checkbox
                                          checked={isElectivesIndeterminate ? 'indeterminate' : isAllElectivesSelected}
                                          onCheckedChange={() => toggleGroup(electiveExams)}
                                        />
                                        <span className='text-foreground text-sm font-semibold'>
                                          {t('calendar.updateExams.selectAllElectives')}
                                        </span>
                                      </label>
                                      <Badge
                                        variant={selectedElectivesCount > 0 ? 'default' : 'outline'}
                                        className='h-5 bg-purple-600 px-2 text-[11px] font-medium text-white hover:bg-purple-600'
                                      >
                                        {selectedElectivesCount}/{electiveExams.length}
                                      </Badge>
                                    </div>

                                    <div className='mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3'>
                                      {filteredElectives.length === 0 ? (
                                        <p className='text-muted-foreground col-span-full py-2 text-center text-xs'>
                                          {t('calendar.updateExams.noMatchingElectives')}
                                        </p>
                                      ) : (
                                        filteredElectives.map((exam) => {
                                          const isChecked = selectedSet.has(exam.id);
                                          return (
                                            <label
                                              key={exam.id}
                                              className={`flex cursor-pointer items-center justify-between rounded-lg border p-2.5 text-xs transition-colors select-none ${
                                                isChecked
                                                  ? 'text-foreground border-purple-300 bg-purple-100/60 dark:border-purple-700 dark:bg-purple-900/40'
                                                  : 'bg-background/80 border-border/50 text-muted-foreground hover:bg-background'
                                              }`}
                                            >
                                              <div className='flex min-w-0 items-center gap-2'>
                                                <Checkbox
                                                  checked={isChecked}
                                                  onCheckedChange={() => toggleExam(exam.id)}
                                                />
                                                <span className='truncate font-medium'>
                                                  {formatEnumLabel(exam.subject)}
                                                </span>
                                              </div>
                                              <Badge
                                                variant='outline'
                                                className='text-muted-foreground px-1.5 py-0 text-[10px]'
                                              >
                                                {t('calendar.updateExams.elective')}
                                              </Badge>
                                            </label>
                                          );
                                        })
                                      )}
                                    </div>
                                  </div>
                                );
                              })()}
                            </div>
                          )}
                        </div>
                      )}
                    </>
                  );
                }}
              />
            </FieldGroup>
          </div>

          {/* Dialog Sticky Footer */}
          <DialogFooter className='border-border/60 bg-muted/20 flex flex-row items-center justify-between gap-3 border-t p-4'>
            <div className='text-muted-foreground hidden text-xs sm:block'>
              {t('calendar.updateExams.selectedFooter', { selected: (form.watch('examIds') || []).length })}
            </div>
            <div className='ml-auto flex items-center gap-2'>
              <DialogClose asChild>
                <Button type='button' variant='outline' onClick={onClose} disabled={isPending} className='h-9 text-xs'>
                  {t('common:actions.cancel')}
                </Button>
              </DialogClose>
              <Button
                type='submit'
                // Saving replaces the whole list, so never do it before the exams are loaded.
                disabled={isPending || !examsByMajor}
                className='bg-primary text-primary-foreground hover:bg-primary/90 h-9 min-w-28 gap-2 text-xs'
              >
                {isPending ? <Spinner className='h-4 w-4' /> : t('common:actions.save')}
              </Button>
            </div>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default UpdateClassroomExamsDialog;
