import { adminSeedService } from './services/admin-seed.service';

const seed = async () => {
  await adminSeedService.seed();
  console.log('✅ SUCCESS : Seed ran successfully');
};

export default seed;
