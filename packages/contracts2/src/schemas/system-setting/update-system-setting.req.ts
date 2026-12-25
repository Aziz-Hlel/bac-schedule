import { z } from 'zod';
import { systemSettingBaseSchema } from '../../base/system-setting.base-schema';

// Dates are "YYYY-MM-DD" strings, so comparing them as text compares the dates.
export const updateSystemSettingReqSchema = z
  .object({
    principalStartDate: systemSettingBaseSchema.principalStartDate,
    principalEndDate: systemSettingBaseSchema.principalEndDate,
    retakeStartDate: systemSettingBaseSchema.retakeStartDate,
    retakeEndDate: systemSettingBaseSchema.retakeEndDate,
  })
  .refine((data) => data.principalEndDate >= data.principalStartDate, {
    message: 'Principal session cannot end before it starts',
    path: ['principalEndDate'],
  })
  .refine((data) => data.retakeEndDate >= data.retakeStartDate, {
    message: 'Retake session cannot end before it starts',
    path: ['retakeEndDate'],
  })
  .refine((data) => data.retakeStartDate > data.principalEndDate, {
    message: 'Retake session must start after the principal session ends',
    path: ['retakeStartDate'],
  })
  .meta({
    id: 'UpdateSystemSettingReq',
  });

export type UpdateSystemSettingReq = z.infer<typeof updateSystemSettingReqSchema>;
