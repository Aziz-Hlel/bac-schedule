import type { ClassroomSummaryRes } from '@bac/contracts2/schemas/classroom/classroom-summary.res';
import type { ClassroomRes } from '@bac/contracts2/schemas/classroom/classroom.res';
import type { Classroom } from '@bac/db2/prisma';
import type { ClassroomSummaryRow } from './classroom.select';

export class ClassroomMapper {
  static toRes = (classroom: Classroom): ClassroomRes => ({
    id: classroom.id,
    name: classroom.name,
    createdAt: classroom.createdAt.toISOString(),
    updatedAt: classroom.updatedAt.toISOString(),
  });

  static toSummaryRes = (classroom: ClassroomSummaryRow): ClassroomSummaryRes => ({
    id: classroom.id,
    name: classroom.name,
  });
}
