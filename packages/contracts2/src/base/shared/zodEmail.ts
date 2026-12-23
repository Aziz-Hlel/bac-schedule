import { z } from 'zod';

// Trim and lowercase run before the email check, so a pasted "  Bob@X.com " is accepted.
export const zodEmail = () =>
  z
    .string('Email is required')
    .trim()
    .toLowerCase()
    .max(255, 'Email must be at most 255 characters')
    .check(z.email('Invalid email'));
