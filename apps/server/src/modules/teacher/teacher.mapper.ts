import type { TeacherSummaryRes } from '@bac/contracts2/schemas/teacher/teacher-summary.res';
import type { TeacherRes } from '@bac/contracts2/schemas/teacher/teacher.res';
import type { Teacher } from '@bac/db2/prisma';
import type { TeacherSummaryRow } from './teacher.select';

export class TeacherMapper {
  static toRes = (teacher: Teacher): TeacherRes => ({
    id: teacher.id,
    publicId: teacher.publicId,
    firstName: teacher.firstName,
    lastName: teacher.lastName,
    gender: teacher.gender,
    isTeacher: teacher.isTeacher,
    subject: teacher.subject,
    createdAt: teacher.createdAt.toISOString(),
    updatedAt: teacher.updatedAt.toISOString(),
  });

  static toSummaryRes = (teacher: TeacherSummaryRow): TeacherSummaryRes => ({
    id: teacher.id,
    firstName: teacher.firstName,
    lastName: teacher.lastName,
    subject: teacher.subject,
  });
}
