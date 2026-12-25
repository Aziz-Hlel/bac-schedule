/**
 * OpenAPI tags, one per resource. Each tag is a group in the API docs and part of the
 * generated React Query keys, so it is also what the frontend invalidates:
 * `queryClient.invalidateQueries({ queryKey: [{ tags: [API_TAGS.AUTH] }] })`
 */
export const API_TAGS = {
  AUTH: 'Auth',
  CLASSROOMS: 'Classrooms',
  HEALTH: 'Health',
  PROFILES: 'Profiles',
  SCHOOLS: 'Schools',
  TEACHERS: 'Teachers',
} as const;
