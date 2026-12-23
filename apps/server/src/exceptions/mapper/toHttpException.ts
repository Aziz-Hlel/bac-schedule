import { ERROR_CODES } from '@bac/contracts2/exceptions/codes';
import { Prisma } from '@bac/db2/prisma';
import { z, ZodError } from 'zod';
import { BadRequestException, InternalServerErrorException } from '..';
import { HttpException } from '../httpException';

/** Errors thrown by express.json(): malformed JSON, body too large, ... The client is at fault, not the server. */
const isBodyParserError = (err: unknown): err is Error & { status: number } =>
  err instanceof Error &&
  'type' in err &&
  'status' in err &&
  typeof err.status === 'number' &&
  err.status >= 400 &&
  err.status < 500;

const toHttpException = (err: unknown): HttpException => {
  if (err instanceof HttpException) return err;
  if (err instanceof ZodError)
    return new BadRequestException('Validation failed', {
      code: ERROR_CODES.GLOBAL.BAD_REQUEST,
      details: z.flattenError(err).fieldErrors,
      cause: err,
    });

  if (isBodyParserError(err)) return new BadRequestException('Invalid request body', { internalLog: err.message });

  const isPrismaError =
    err instanceof Prisma.PrismaClientUnknownRequestError || err instanceof Prisma.PrismaClientKnownRequestError;

  if (isPrismaError)
    return new InternalServerErrorException('Unexpected database error occurred', {
      cause: err,
    });

  return new InternalServerErrorException('Internal server error', { cause: err });
};

export default toHttpException;
