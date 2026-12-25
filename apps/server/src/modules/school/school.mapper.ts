import type { SchoolSummaryRes } from '@bac/contracts2/schemas/school/school-summary.res';
import type { SchoolRes } from '@bac/contracts2/schemas/school/school.res';
import type { School } from '@bac/db2/prisma';
import type { SchoolSummaryRow } from './school.select';

export class SchoolMapper {
  static toRes = (school: School): SchoolRes => ({
    id: school.id,
    name: school.name,
    publicId: school.publicId,
    city: school.city,
    createdAt: school.createdAt.toISOString(),
    updatedAt: school.updatedAt.toISOString(),
  });

  static toSummaryRes = (school: SchoolSummaryRow): SchoolSummaryRes => ({
    id: school.id,
    name: school.name,
    city: school.city,
  });
}
