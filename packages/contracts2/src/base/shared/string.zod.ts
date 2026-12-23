import z from 'zod';

export const zodString = (
  module: string,
  { min = 3, max = 255 }: { min?: number; max?: number } = { min: 3, max: 255 },
) => {
  return z
    .string()
    .trim()
    .nonempty(`${module} is required`)
    .min(min, `${module} must be at least ${min} characters`)
    .max(max, `${module} must be at most ${max} characters`);
};

export const zodNullableString = (
  module: string,
  { min = 3, max = 255 }: { min?: number; max?: number } = { min: 3, max: 255 },
) => {
  return z
    .string()
    .nullable()
    .transform((val) => (typeof val === 'string' && val.trim() === '' ? null : val))
    .pipe(
      z
        .string()
        .trim()
        .min(min, `${module} must be at least ${min} characters`)
        .max(max, `${module} must be at most ${max} characters`)
        .nullable(),
    );
};
