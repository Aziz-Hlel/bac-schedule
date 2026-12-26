import type { Prisma } from '@bac/db2/prisma';
import { genUuid } from '../helper/generateUuid';
import { schoolDevSeedData, type SchoolKeys } from './school-dev-seed.data';

export type ClassroomKeys = `${SchoolKeys}-classroom${1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10}`;

// Each school only accepts its own keys. Schools are optional until they get their classrooms.
type ClassroomSeedData = {
  [School in SchoolKeys]?: {
    [Key in Extract<ClassroomKeys, `${School}-${string}`>]: Prisma.ClassroomCreateManyInput & { key: Key };
  };
};

export const classroomDevSeedData = {
  school1: {
    'school1-classroom1': {
      key: 'school1-classroom1',
      id: genUuid('school1-classroom1'),
      name: 'A1',
      schoolId: schoolDevSeedData.school1.id,
    },
    'school1-classroom2': {
      key: 'school1-classroom2',
      id: genUuid('school1-classroom2'),
      name: 'A2',
      schoolId: schoolDevSeedData.school1.id,
    },
    'school1-classroom3': {
      key: 'school1-classroom3',
      id: genUuid('school1-classroom3'),
      name: 'A3',
      schoolId: schoolDevSeedData.school1.id,
    },
    'school1-classroom4': {
      key: 'school1-classroom4',
      id: genUuid('school1-classroom4'),
      name: 'A4',
      schoolId: schoolDevSeedData.school1.id,
    },
    'school1-classroom5': {
      key: 'school1-classroom5',
      id: genUuid('school1-classroom5'),
      name: 'A5',
      schoolId: schoolDevSeedData.school1.id,
    },
    'school1-classroom6': {
      key: 'school1-classroom6',
      id: genUuid('school1-classroom6'),
      name: 'A6',
      schoolId: schoolDevSeedData.school1.id,
    },
    'school1-classroom7': {
      key: 'school1-classroom7',
      id: genUuid('school1-classroom7'),
      name: 'A7',
      schoolId: schoolDevSeedData.school1.id,
    },
    'school1-classroom8': {
      key: 'school1-classroom8',
      id: genUuid('school1-classroom8'),
      name: 'A8',
      schoolId: schoolDevSeedData.school1.id,
    },
    'school1-classroom9': {
      key: 'school1-classroom9',
      id: genUuid('school1-classroom9'),
      name: 'A9',
      schoolId: schoolDevSeedData.school1.id,
    },
    'school1-classroom10': {
      key: 'school1-classroom10',
      id: genUuid('school1-classroom10'),
      name: 'A10',
      schoolId: schoolDevSeedData.school1.id,
    },
  },
} as const satisfies ClassroomSeedData;
