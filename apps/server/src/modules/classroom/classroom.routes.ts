import { CustomRouter } from '@/openapi/customRouter';
import { API_TAGS } from '@bac/contracts2/constants/api-tags';
import { classroomSchoolParamsSchema } from '@bac/contracts2/schemas/classroom/classroom-school-params.req';
import { classroomResSchema } from '@bac/contracts2/schemas/classroom/classroom.res';
import { createClassroomReqSchema } from '@bac/contracts2/schemas/classroom/create-classroom.req';
import { classroomIdParamSchema } from '@bac/contracts2/schemas/classroom/get-classroom-params.req';
import { listClassroomExamSessionCountsQueryParamsSchema } from '@bac/contracts2/schemas/classroom/list-classroom-exam-session-counts-query-params.req';
import { listClassroomExamSessionCountsResSchema } from '@bac/contracts2/schemas/classroom/list-classroom-exam-session-counts.res';
import { listClassroomResSchema } from '@bac/contracts2/schemas/classroom/list-classroom.res';
import { listClassroomQueryParamsSchema } from '@bac/contracts2/schemas/classroom/list-classrooms-query-params.req';
import { updateClassroomReqSchema } from '@bac/contracts2/schemas/classroom/update-classroom.req';
import z from 'zod';
import canAccessSchool from '../school/middlewares/canAccessSchool';
import { classroomService } from './classroom.service';

const router = new CustomRouter('/schools/:schoolId/classrooms');

// GET /api/schools/:schoolId/classrooms
router
  .get('/')
  .openapi({
    operationId: 'listClassrooms',
    summary: 'List classrooms',
    description:
      'Get a paginated list of the classrooms of a school. Admins can only do it in their own school, super admins in any. `search` matches the name.',
    tags: [API_TAGS.CLASSROOMS],
  })
  .define({
    auth: true,
    userRoles: [],
    middlewares: [canAccessSchool('canRead')],
    validate: {
      params: classroomSchoolParamsSchema,
      query: listClassroomQueryParamsSchema,
    },
    responseType: 'paginated',
    response: listClassroomResSchema,

    controller: async (req, res) => {
      const { data, pagination } = await classroomService.list(req.params.schoolId, req.query);

      res.json({
        message: 'Classrooms fetched successfully',
        data,
        pagination,
      });
    },
  });

// GET /api/schools/:schoolId/classrooms/exam-session-counts
router
  .get('/exam-session-counts')
  .openapi({
    operationId: 'listClassroomExamSessionCounts',
    summary: 'List classrooms with exam session counts',
    description:
      'Get a paginated list of the classrooms of a school, with their number of exam sessions for each major. Uses the current term if `term` is not set. Admins can only do it in their own school, super admins in any. `search` matches the name.',
    tags: [API_TAGS.CLASSROOMS, API_TAGS.EXAM_SESSIONS],
  })
  .define({
    auth: true,
    userRoles: [],
    middlewares: [canAccessSchool('canRead')],
    validate: {
      params: classroomSchoolParamsSchema,
      query: listClassroomExamSessionCountsQueryParamsSchema,
    },
    responseType: 'paginated',
    response: listClassroomExamSessionCountsResSchema,

    controller: async (req, res) => {
      const { data, pagination } = await classroomService.listWithExamSessionCounts(req.params.schoolId, req.query);

      res.json({
        message: 'Classrooms fetched successfully',
        data,
        pagination,
      });
    },
  });

// GET /api/schools/:schoolId/classrooms/:id
router
  .get('/:id')
  .openapi({
    operationId: 'getClassroomById',
    summary: 'Get classroom by ID',
    description:
      'Retrieve a classroom of a school by ID. Admins can only do it in their own school, super admins in any.',
    tags: [API_TAGS.CLASSROOMS],
  })
  .define({
    auth: true,
    userRoles: [],
    middlewares: [canAccessSchool('canRead')],
    validate: {
      params: classroomIdParamSchema,
    },
    response: classroomResSchema,

    controller: async (req, res) => {
      const { id, schoolId } = req.params;
      const data = await classroomService.getById(id, schoolId);

      res.json({
        message: 'Classroom fetched successfully',
        data,
      });
    },
  });

// POST /api/schools/:schoolId/classrooms
router
  .post('/')
  .openapi({
    operationId: 'createClassroom',
    summary: 'Create classroom',
    description:
      'Add a classroom to a school. Admins can only do it in their own school, super admins in any. Fails if the school already has a classroom with this name.',
    tags: [API_TAGS.CLASSROOMS],
  })
  .define({
    auth: true,
    userRoles: [],
    middlewares: [canAccessSchool('canUpdate')],
    validate: {
      params: classroomSchoolParamsSchema,
      body: createClassroomReqSchema,
    },
    response: z.null(),

    controller: async (req, res) => {
      const data = await classroomService.create(req.params.schoolId, req.body);

      res.status(201).json({
        message: 'Classroom created successfully',
        data,
      });
    },
  });

// PUT /api/schools/:schoolId/classrooms/:id
router
  .put('/:id')
  .openapi({
    operationId: 'updateClassroom',
    summary: 'Update classroom',
    description:
      'Update a classroom of a school. Admins can only do it in their own school, super admins in any. Fails if the school already has another classroom with this name.',
    tags: [API_TAGS.CLASSROOMS],
  })
  .define({
    auth: true,
    userRoles: [],
    middlewares: [canAccessSchool('canUpdate')],
    validate: {
      params: classroomIdParamSchema,
      body: updateClassroomReqSchema,
    },
    response: z.null(),

    controller: async (req, res) => {
      const { id, schoolId } = req.params;
      const data = await classroomService.update(id, schoolId, req.body);

      res.json({
        message: 'Classroom updated successfully',
        data,
      });
    },
  });

// DELETE /api/schools/:schoolId/classrooms/:id
router
  .delete('/:id')
  .openapi({
    operationId: 'deleteClassroom',
    summary: 'Delete classroom',
    description:
      'Delete a classroom of a school, with its exam sessions. Admins can only do it in their own school, super admins in any.',
    tags: [API_TAGS.CLASSROOMS],
  })
  .define({
    auth: true,
    userRoles: [],
    middlewares: [canAccessSchool('canUpdate')],
    validate: {
      params: classroomIdParamSchema,
    },
    response: z.null(),

    controller: async (req, res) => {
      const { id, schoolId } = req.params;
      const data = await classroomService.delete(id, schoolId);

      res.status(204).json({
        message: 'Classroom deleted successfully',
        data,
      });
    },
  });

const classroomRouter = router.getRouter();
export default classroomRouter;
