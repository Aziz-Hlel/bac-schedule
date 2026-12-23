import { isDev, isProd } from '@bac/env/server';
import pino from 'pino';
import { devTransport } from './transport/devTransport';
import { wrapErrorLogs } from './wrapErrorLogs';

const redactedPaths = [
  'req.authorization',
  'req.headers.cookie',
  'req.body.password',
  'req.body.token',
  'req.body.refreshToken',
  'res.body.data.accessToken',
  'res.body.data.refreshToken',
];

const logger = pino({
  level: isProd() ? 'info' : 'debug',
  timestamp: pino.stdTimeFunctions.isoTime,
  hooks: { logMethod: wrapErrorLogs },
  serializers: {
    error: pino.stdSerializers.err,
  },
  base: { pid: false }, // optional: remove pid from logs if you like
  redact: {
    censor: (value, path) => {
      if (redactedPaths.includes(path.join('.'))) {
        if (typeof value === 'undefined') return 'none';
        return '***';
      }
      return value;
    },

    paths: redactedPaths,
  },
  transport: isDev() ? devTransport() : undefined,
});

export default logger;
