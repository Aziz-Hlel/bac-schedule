import prisma from '@/db';
import { teacherDevSeedData } from '../data/dev/teacher-seed.data';
import { removeSeedDataKey } from '../data/helper/removeSeedDataKey';

class TeacherSeedService {
  seed = async () => {
    const seedDataWithKeys = Object.values(teacherDevSeedData).flatMap((teachers) => Object.values(teachers));
    const seedData = removeSeedDataKey(seedDataWithKeys);
    await prisma.teacher.createMany({ data: seedData, skipDuplicates: true });
  };
}

export const teacherSeedService = new TeacherSeedService();
