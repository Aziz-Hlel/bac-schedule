import { CustomRouter } from '@/openapi/customRouter';
import { API_TAGS } from '@bac/contracts2/constants/api-tags';
import { createTeacherReqSchema } from '@bac/contracts2/schemas/teacher/create-teacher.req';
import { teacherIdParamSchema } from '@bac/contracts2/schemas/teacher/get-teacher-params.req';
import { listTeacherResSchema } from '@bac/contracts2/schemas/teacher/list-teacher.res';
import { listTeacherQueryParamsSchema } from '@bac/contracts2/schemas/teacher/list-teachers-query-params.req';
import { teacherSchoolParamsSchema } from '@bac/contracts2/schemas/teacher/teacher-school-params.req';
import { updateTeacherReqSchema } from '@bac/contracts2/schemas/teacher/update-teacher.req';
import z from 'zod';
import canAccessSchool from '../school/middlewares/canAccessSchool';
import { teacherService } from './teacher.service';

const router = new CustomRouter('/schools/:schoolId/teachers');

// GET /api/schools/:schoolId/teachers
router
  .get('/')
  .openapi({
    operationId: 'listTeachers',
    summary: 'List teachers',
    description:
      'Get a paginated list of the teachers of a school. Admins can only do it in their own school, super admins in any. `search` matches the first name, the last name or the public ID.',
    tags: [API_TAGS.TEACHERS],
  })
  .define({
    auth: true,
    userRoles: [],
    middlewares: [canAccessSchool('canRead')],
    validate: {
      params: teacherSchoolParamsSchema,
      query: listTeacherQueryParamsSchema,
    },
    responseType: 'paginated',
    response: listTeacherResSchema,

    controller: async (req, res) => {
      const { data, pagination } = await teacherService.list(req.params.schoolId, req.query);

      res.json({
        message: 'Teachers fetched successfully',
        data,
        pagination,
      });
    },
  });

// POST /api/schools/:schoolId/teachers
router
  .post('/')
  .openapi({
    operationId: 'createTeacher',
    summary: 'Create teacher',
    description: 'Add a teacher to a school. Admins can only do it in their own school, super admins in any.',
    tags: [API_TAGS.TEACHERS],
  })
  .define({
    auth: true,
    userRoles: [],
    middlewares: [canAccessSchool('canUpdate')],
    validate: {
      params: teacherSchoolParamsSchema,
      body: createTeacherReqSchema,
    },
    response: z.null(),

    controller: async (req, res) => {
      const data = await teacherService.create(req.params.schoolId, req.body);

      res.status(201).json({
        message: 'Teacher created successfully',
        data,
      });
    },
  });

// PUT /api/schools/:schoolId/teachers/:id
router
  .put('/:id')
  .openapi({
    operationId: 'updateTeacher',
    summary: 'Update teacher',
    description: 'Update a teacher of a school. Admins can only do it in their own school, super admins in any.',
    tags: [API_TAGS.TEACHERS],
  })
  .define({
    auth: true,
    userRoles: [],
    middlewares: [canAccessSchool('canUpdate')],
    validate: {
      params: teacherIdParamSchema,
      body: updateTeacherReqSchema,
    },
    response: z.null(),

    controller: async (req, res) => {
      const { id, schoolId } = req.params;
      const data = await teacherService.update(id, schoolId, req.body);

      res.json({
        message: 'Teacher updated successfully',
        data,
      });
    },
  });

const teacherRouter = router.getRouter();
export default teacherRouter;
