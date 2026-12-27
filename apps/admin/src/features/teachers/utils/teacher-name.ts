import type { TeacherSummaryRes } from '@/api/generated';

type TeacherName = Pick<TeacherSummaryRes, 'firstName' | 'lastName'>;

export const getTeacherFullName = ({ firstName, lastName }: TeacherName): string => `${firstName} ${lastName}`;

export const getTeacherInitials = ({ firstName, lastName }: TeacherName): string =>
  `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
