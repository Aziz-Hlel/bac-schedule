import { CityEnum, type Prisma } from '@bac/db2/prisma';
import { genUuid } from '../helper/generateUuid';
import devAdminSeedData from './admin-seed.data';

export type SchoolKeys = `school${1 | 2 | 3 | 4 | 5}`;

export const schoolDevSeedData = {
  school1: {
    key: 'school1',
    id: genUuid('school1'),
    name: 'School 1',
    publicId: 'school1',
    city: CityEnum.SOUSSE,
    ownerId: devAdminSeedData.admin1.id,
  },
  school2: {
    key: 'school2',
    id: genUuid('school2'),
    name: 'School 2',
    publicId: 'school2',
    city: CityEnum.TUNIS,
    ownerId: devAdminSeedData.admin2.id,
  },
  school3: {
    key: 'school3',
    id: genUuid('school3'),
    name: 'School 3',
    publicId: 'school3',
    city: CityEnum.SFAX,
    ownerId: devAdminSeedData.admin3.id,
  },
  school4: {
    key: 'school4',
    id: genUuid('school4'),
    name: 'School 4',
    publicId: 'school4',
    city: CityEnum.MONASTIR,
    ownerId: devAdminSeedData.admin4.id,
  },
  school5: {
    key: 'school5',
    id: genUuid('school5'),
    name: 'School 5',
    publicId: 'school5',
    city: CityEnum.NABEUL,
    ownerId: devAdminSeedData.admin5.id,
  },
} as const satisfies Record<SchoolKeys, Prisma.SchoolCreateManyInput & { key: SchoolKeys }>;
