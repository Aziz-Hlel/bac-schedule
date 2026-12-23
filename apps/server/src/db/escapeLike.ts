/** Prisma's `contains` doesn't escape LIKE wildcards: without this, searching "%" matches every row. */
export const escapeLike = (value: string) => value.replace(/[\\%_]/g, '\\$&');
