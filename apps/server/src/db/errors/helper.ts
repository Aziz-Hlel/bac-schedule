import { Prisma } from '@bac/db2/prisma';
import PrismaExceptionCodes from './codes';

export const isUniqueViolation = (error: unknown): boolean =>
  error instanceof Prisma.PrismaClientKnownRequestError && error.code === PrismaExceptionCodes.UNIQUE_CONSTRAINT;
