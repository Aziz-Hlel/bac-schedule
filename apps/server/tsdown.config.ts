import { defineConfig } from 'tsdown';

export default defineConfig({
  entry: './src/index.ts',
  format: 'esm',
  outDir: './dist',
  clean: true,
  // pino loads this file by path in a worker thread, so it can't be bundled
  copy: [{ from: 'src/logger/transport/prettyTransport.mjs', to: 'dist' }],
  deps: {
    alwaysBundle: [/@bac\/.*/],
  },
});
