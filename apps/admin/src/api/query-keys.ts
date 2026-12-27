import type { API_TAGS } from '@bac/contracts2/constants/api-tags';

export type ApiTag = (typeof API_TAGS)[keyof typeof API_TAGS];

/**
 * Query filter for every generated query with this tag, or only those whose path `{id}` is `id`.
 * It only matches the first tag of a route.
 *
 * @example
 * queryClient.invalidateQueries({ queryKey: tagKey(API_TAGS.CLASSROOMS) });     // list + every classroom
 * queryClient.invalidateQueries({ queryKey: tagKey(API_TAGS.CLASSROOMS, id) }); // this classroom only
 */
export const tagKey = (tag: ApiTag, id?: string) => [{ tags: [tag], ...(id ? { path: { id } } : {}) }];
