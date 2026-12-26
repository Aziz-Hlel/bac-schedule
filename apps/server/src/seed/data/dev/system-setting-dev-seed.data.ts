import type { Prisma } from '@bac/db2/prisma';

// 14 days between each date.
export const systemSettingDevSeedData = {
  principalStartDate: new Date('2027-01-13'),
  principalEndDate: new Date('2027-01-20'),
  retakeStartDate: new Date('2027-02-08'),
  retakeEndDate: new Date('2027-02-11'),
} as const satisfies Prisma.SystemSettingCreateInput;
