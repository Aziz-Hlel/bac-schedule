/**
 * Prisma reads and writes `@db.Date` and `@db.Time` columns as a full `Date` in UTC,
 * while the API uses plain strings. Always convert here: local time would shift the values.
 */

/** "2027-01-10" -> `Date` for a `@db.Date` column. */
export const toDbDate = (date: string) => new Date(`${date}T00:00:00.000Z`);

/** "08:00" -> `Date` for a `@db.Time` column, which ignores the day. */
export const toDbTime = (time: string) => new Date(`1970-01-01T${time}:00.000Z`);

/** `@db.Date` value -> "2027-01-10". */
export const fromDbDate = (date: Date) => date.toISOString().slice(0, 10);

/** `@db.Time` value -> "08:00". */
export const fromDbTime = (time: Date) => time.toISOString().slice(11, 16);
