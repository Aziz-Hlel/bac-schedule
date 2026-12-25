import type { TeacherSummaryRes } from '@bac/contracts2/schemas/teacher/teacher-summary.res';
import type { TeacherSummaryRow } from './teacher.select';

export class TeacherMapper {
  static toSummaryRes = (teacher: TeacherSummaryRow): TeacherSummaryRes => ({
    id: teacher.id,
    firstName: teacher.firstName,
    lastName: teacher.lastName,
    subject: teacher.subject,
  });
}
