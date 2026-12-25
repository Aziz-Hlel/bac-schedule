import type { Prisma } from '@bac/db2/prisma';

// 14 days between each date.
export const systemSettingDevSeedData = {
  principalStartDate: new Date('2027-01-10'),
  principalEndDate: new Date('2027-01-24'),
  retakeStartDate: new Date('2027-02-07'),
  retakeEndDate: new Date('2027-02-21'),
} as const satisfies Prisma.SystemSettingCreateInput;
