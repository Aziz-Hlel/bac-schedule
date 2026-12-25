import { isDev, isProd } from '@bac/env/server';
import devSeed from './seed.dev';
import prodSeed from './seed.prod';
import sharedSeed from './seed.shared';

const seed = async () => {
  await sharedSeed();
  if (isDev()) await devSeed();
  if (isProd()) await prodSeed();
  console.log('✅ SUCCESS : Seed ran successfully');
};

export default seed;
