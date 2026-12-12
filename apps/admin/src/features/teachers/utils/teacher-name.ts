import type { TeacherResponse } from '@bac/contracts/schemas/teacher/teacherResponse';

export const getTeacherFullName = (teacher: TeacherResponse): string =>
  [teacher.firstName, teacher.lastName].filter(Boolean).join(' ').trim() || teacher.publicId;

export const getTeacherInitials = (teacher: TeacherResponse): string => {
  const initials = [teacher.firstName?.[0], teacher.lastName?.[0]].filter(Boolean).join('').toUpperCase();
  return initials || teacher.publicId.slice(0, 2).toUpperCase();
};
