import devAdminSeedData from './data/dev/admin-seed.data';
import { systemSettingDevSeedData } from './data/dev/system-setting-dev-seed.data';
import { adminSeedService } from './services/admin-seed.service';
import { classroomSeedService } from './services/classroom-seed.service';
import { examSeedService } from './services/exam-seed.service';
import { schoolSeedService } from './services/school-seed.service';
import { systemSettingSeedService } from './services/system-setting-seed.service';
import { teacherSeedService } from './services/teacher-seed.service';

const devSeed = async () => {
  await systemSettingSeedService.seed(systemSettingDevSeedData);
  await examSeedService.seed();
  await adminSeedService.seed(Object.values(devAdminSeedData));
  await schoolSeedService.seed();
  await classroomSeedService.seed();
  await teacherSeedService.seed();
};

export default devSeed;
