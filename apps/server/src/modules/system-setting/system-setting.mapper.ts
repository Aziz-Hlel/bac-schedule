import { fromDbDate, toDbDate } from '@/db/dateTime';
import type { SystemSettingRes } from '@bac/contracts2/schemas/system-setting/system-setting.res';
import type { UpdateSystemSettingReq } from '@bac/contracts2/schemas/system-setting/update-system-setting.req';
import type { Prisma, SystemSetting } from '@bac/db2/prisma';

export class SystemSettingMapper {
  static toRes = (setting: SystemSetting): SystemSettingRes => ({
    principalStartDate: fromDbDate(setting.principalStartDate),
    principalEndDate: fromDbDate(setting.principalEndDate),
    retakeStartDate: fromDbDate(setting.retakeStartDate),
    retakeEndDate: fromDbDate(setting.retakeEndDate),
    updatedAt: setting.updatedAt.toISOString(),
  });

  /** Request body -> database row. */
  static toDbData = (data: UpdateSystemSettingReq) =>
    ({
      principalStartDate: toDbDate(data.principalStartDate),
      principalEndDate: toDbDate(data.principalEndDate),
      retakeStartDate: toDbDate(data.retakeStartDate),
      retakeEndDate: toDbDate(data.retakeEndDate),
    }) satisfies Prisma.SystemSettingCreateInput;
}
