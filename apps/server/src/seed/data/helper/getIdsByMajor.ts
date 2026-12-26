import { MajorEnum } from '@bac/db2/prisma';

/** Turns seed data grouped by major into the list of ids of each major. */
export const getIdsByMajor = (dataByMajor: Record<MajorEnum, readonly { id: string }[]>) =>
  Object.fromEntries(
    Object.values(MajorEnum).map((major) => [major, dataByMajor[major].map(({ id }) => id)]),
  ) as Record<MajorEnum, string[]>;
