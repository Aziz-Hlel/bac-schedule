export const removeSeedDataKey = <T extends { key: string }>(data: T[]): Omit<T, 'key'>[] => {
  return data.map((item) => {
    const { key, ...rest } = item;
    return rest;
  });
};
