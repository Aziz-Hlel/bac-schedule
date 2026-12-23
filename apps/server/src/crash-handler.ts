import { inspect } from 'node:util';

export function logAndCrash(error: unknown): never {
  console.error('❌ FATAL:', inspect(error, { depth: null, colors: true }));
  process.exit(1);
}

process.on('uncaughtException', logAndCrash);
process.on('unhandledRejection', logAndCrash);
