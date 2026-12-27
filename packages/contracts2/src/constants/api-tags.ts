/**
 * OpenAPI tags, one per resource. Each tag is a group in the API docs and part of the
 * generated React Query keys, so it is also what the frontend invalidates:
 * `queryClient.invalidateQueries({ queryKey: [{ tags: [API_TAGS.AUTH] }] })`
 */
export const API_TAGS = {
  AUTH: 'Auth',
  CLASSROOMS: 'Classrooms',
  EXAMS: 'Exams',
  EXAM_SESSIONS: 'Exam sessions',
  EXAM_SUPERVISIONS: 'Exam supervisions',
  HEALTH: 'Health',
  PROFILES: 'Profiles',
  SCHOOLS: 'Schools',
  SYSTEM_SETTINGS: 'System settings',
  TEACHERS: 'Teachers',
} as const;
