import { z } from 'zod';
import { systemSettingBaseSchema } from '../../base/system-setting.base-schema';

export const systemSettingResSchema = z
  .object({
    principalStartDate: systemSettingBaseSchema.principalStartDate,
    principalEndDate: systemSettingBaseSchema.principalEndDate,
    retakeStartDate: systemSettingBaseSchema.retakeStartDate,
    retakeEndDate: systemSettingBaseSchema.retakeEndDate,
    updatedAt: systemSettingBaseSchema.updatedAt,
  })
  .meta({
    id: 'SystemSettingRes',
  });

export type SystemSettingRes = z.infer<typeof systemSettingResSchema>;
