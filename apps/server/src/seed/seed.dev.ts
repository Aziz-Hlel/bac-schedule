import { systemSettingDevSeedData } from './data/dev/system-setting-dev-seed.data';
import { systemSettingSeedService } from './services/system-setting-seed.service';

const devSeed = async () => {
  await systemSettingSeedService.seed(systemSettingDevSeedData);
};

export default devSeed;
