import prisma from '@/db';
import { classroomDevSeedData } from '../data/dev/classroom-seed.data';
import { removeSeedDataKey } from '../data/helper/removeSeedDataKey';

class ClassroomSeedService {
  seed = async () => {
    const seedDataWithKeys = Object.values(classroomDevSeedData).flatMap((classrooms) => Object.values(classrooms));
    const seedData = removeSeedDataKey(seedDataWithKeys);
    await prisma.classroom.createMany({ data: seedData, skipDuplicates: true });
  };
}

export const classroomSeedService = new ClassroomSeedService();
