import { useClassroomStore } from '@/store/useClassroomStore';
import { useTranslation } from 'react-i18next';
import type { Params } from 'react-router';

/** Shows the selected classroom's name, read from the store the overview page fills when a card is opened. */
export const ClassroomBreadcrumb = ({ params }: { params: Params }) => {
  const { t } = useTranslation('classrooms');
  const currentClassroom = useClassroomStore((state) => state.currentClassroom);
  const name = currentClassroom?.id === params.classroomId ? currentClassroom?.name : undefined;

  return <span>{name ?? t('breadcrumb.fallback')}</span>;
};
