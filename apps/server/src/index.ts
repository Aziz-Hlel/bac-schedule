import { logAndCrash } from './crash-handler';
import { createExpressApp } from './app';
import initializeServices from './bootstrap';
import ENV from './env';
import seed from './seed';

async function start() {
  await initializeServices();
  await seed();

  const app = createExpressApp();

  // Express 5 also calls this back when listen fails (port already in use, ...)
  app.listen(ENV.API_PORT, (error) => {
    if (error) logAndCrash(error);
    console.log(`✅ SUCCESS : Server running on port ${ENV.API_PORT}`);
  });
}

start().catch(logAndCrash);
