import z from 'zod';

/** `id` and `isOnly` are left out: they only keep the table to a single row. */
export const systemSettingBaseSchema = {
  // Calendar dates, without a time ("2027-06-02").
  principalStartDate: z.iso.date('Principal session start date must be a valid date'),
  principalEndDate: z.iso.date('Principal session end date must be a valid date'),
  retakeStartDate: z.iso.date('Retake session start date must be a valid date'),
  retakeEndDate: z.iso.date('Retake session end date must be a valid date'),
  updatedAt: z.iso.datetime(),
};
