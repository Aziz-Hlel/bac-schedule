import { CustomRouter } from '@/openapi/customRouter';
import { API_TAGS } from '@bac/contracts2/constants/api-tags';
import { classroomSchoolParamsSchema } from '@bac/contracts2/schemas/classroom/classroom-school-params.req';
import { createClassroomReqSchema } from '@bac/contracts2/schemas/classroom/create-classroom.req';
import { classroomIdParamSchema } from '@bac/contracts2/schemas/classroom/get-classroom-params.req';
import { updateClassroomReqSchema } from '@bac/contracts2/schemas/classroom/update-classroom.req';
import z from 'zod';
import canAccessSchool from '../school/middlewares/canAccessSchool';
import { classroomService } from './classroom.service';

const router = new CustomRouter('/schools/:schoolId/classrooms');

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

const classroomRouter = router.getRouter();
export default classroomRouter;
