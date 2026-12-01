import { UserPageQuery } from '@bac/contracts/schemas/user/UserPageQuery';

// ! i tink there s  better solution with a package that meyar told you about b4
// const stableHash = (value: unknown): string => {
//   return crypto.createHash('sha1').update(JSON.stringify(value)).digest('hex');
// };

// const normalizeEnumArray = <T extends string>(values: readonly T[]): string | null => {
//   if (values.length === 0) return null;
//   return [...new Set(values)].sort().join(',');
// };

export const RedisKeys = {
  user: (userId: string) => `user:${userId}`,

  usersPage: {
    pattern: () => 'users:list:*',
    genKey: ({ page, size, order, sort, search, role, status }: UserPageQuery) =>
      [
        'users:list',
        `page=${page}`,
        `size=${size}`,
        `order=${order}`,
        `sort=${sort}`,
        search ? `search=${search}` : null,
        role ? `role=${role}` : null,
        status ? `status=${status}` : null,
      ]
        .filter(Boolean)
        .join(':'),
  },
};
