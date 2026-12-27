import devAdminSeedData, { devAdminPassword } from './data/dev/admin-seed.data';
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
  const admins = Object.values(devAdminSeedData);

  await adminSeedService.seed(admins);
  await adminSeedService.setMissingPasswords(
    admins.map((admin) => admin.id),
    devAdminPassword,
  );
  await schoolSeedService.seed();
  await classroomSeedService.seed();
  await teacherSeedService.seed();
};

export default devSeed;
