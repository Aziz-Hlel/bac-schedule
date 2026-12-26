import prisma from '@/db';
import { schoolDevSeedData } from '../data/dev/school-dev-seed.data';
import { removeSeedDataKey } from '../data/helper/removeSeedDataKey';

class SchoolSeedService {
  seed = async () => {
    const seedDataWithKeys = Object.values(schoolDevSeedData);
    const seedData = removeSeedDataKey(seedDataWithKeys);
    await prisma.school.createMany({ data: seedData, skipDuplicates: true });
  };
}

export const schoolSeedService = new SchoolSeedService();
