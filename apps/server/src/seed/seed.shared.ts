import sharedAdminSeedData from './data/shared/admin-seed.data';
import { adminSeedService } from './services/admin-seed.service';

const sharedSeed = async () => {
  await adminSeedService.seed(sharedAdminSeedData);
};

export default sharedSeed;
