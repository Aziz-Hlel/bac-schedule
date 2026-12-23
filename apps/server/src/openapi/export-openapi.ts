import { writeFileSync } from 'node:fs';
import path from 'node:path';
import openApiDoc from './generate';

const outputPath = path.resolve(import.meta.dirname, '../../openapi.json');
writeFileSync(outputPath, `${JSON.stringify(openApiDoc, null, 2)}\n`, 'utf-8');
console.log(`OpenAPI spec exported to ${outputPath}`);
