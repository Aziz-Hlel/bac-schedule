import { OpenAPIRegistry } from '@asteasolutions/zod-to-openapi';

export const serverRegistry = new OpenAPIRegistry();

export const bearerAuth = serverRegistry.registerComponent('securitySchemes', 'bearerAuth', {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'JWT',
});
