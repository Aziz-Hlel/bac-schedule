import { CustomRouter } from '@/openapi/customRouter';
import { API_TAGS } from '@bac/contracts2/constants/api-tags';
import { createExamReqSchema } from '@bac/contracts2/schemas/exam/create-exam.req';
import { examResSchema } from '@bac/contracts2/schemas/exam/exam.res';
import { examIdParamSchema } from '@bac/contracts2/schemas/exam/get-exam-params.req';
import { listExamByMajorResSchema } from '@bac/contracts2/schemas/exam/list-exam-by-major.res';
import { listExamResSchema } from '@bac/contracts2/schemas/exam/list-exam.res';
import { listExamByMajorQueryParamsSchema } from '@bac/contracts2/schemas/exam/list-exams-by-major-query-params.req';
import { listExamQueryParamsSchema } from '@bac/contracts2/schemas/exam/list-exams-query-params.req';
import { updateExamReqSchema } from '@bac/contracts2/schemas/exam/update-exam.req';
import { UserRole } from '@bac/db2/prisma';
import z from 'zod';
import { examService } from './exam.service';

const router = new CustomRouter('/exams');

// GET /api/exams
router
  .get('/')
  .openapi({
    operationId: 'listExams',
    summary: 'List exams',
    description:
      'Get a paginated list of exams, for any logged-in user. Can be filtered by `term` and `major`, use the `ELECTIVE` major for elective exams.',
    tags: [API_TAGS.EXAMS],
  })
  .define({
    auth: true,
    userRoles: [],
    validate: {
      query: listExamQueryParamsSchema,
    },
    responseType: 'paginated',
    response: listExamResSchema,

    controller: async (req, res) => {
      const { data, pagination } = await examService.list(req.query);

      res.json({
        message: 'Exams fetched successfully',
        data,
        pagination,
      });
    },
  });

// GET /api/exams/by-major
router
  .get('/by-major')
  .openapi({
    operationId: 'listExamsByMajor',
    summary: 'List exams by major',
    description:
      'Get all the exams of a term grouped by major, for any logged-in user. Uses the current term if `term` is not set. Every major is in the response, with an empty list if it has no exams.',
    tags: [API_TAGS.EXAMS],
  })
  .define({
    auth: true,
    userRoles: [],
    validate: {
      query: listExamByMajorQueryParamsSchema,
    },
    response: listExamByMajorResSchema,

    controller: async (req, res) => {
      const data = await examService.listByMajor(req.query);

      res.json({
        message: 'Exams fetched successfully',
        data,
      });
    },
  });

// GET /api/exams/:id
router
  .get('/:id')
  .openapi({
    operationId: 'getExamById',
    summary: 'Get exam by ID',
    description: 'Retrieve an exam by ID, for any logged-in user.',
    tags: [API_TAGS.EXAMS],
  })
  .define({
    auth: true,
    userRoles: [],
    validate: {
      params: examIdParamSchema,
    },
    response: examResSchema,

    controller: async (req, res) => {
      const data = await examService.getById(req.params.id);

      res.json({
        message: 'Exam fetched successfully',
        data,
      });
    },
  });

// POST /api/exams
router
  .post('/')
  .openapi({
    operationId: 'createExam',
    summary: 'Create exam',
    description:
      'Super admin only: create an exam. Fails if the major already has an exam for this subject in the same term.',
    tags: [API_TAGS.EXAMS],
  })
  .define({
    auth: true,
    userRoles: [UserRole.SUPER_ADMIN],
    validate: {
      body: createExamReqSchema,
    },
    response: z.null(),

    controller: async (req, res) => {
      const data = await examService.create(req.body);

      res.status(201).json({
        message: 'Exam created successfully',
        data,
      });
    },
  });

// PUT /api/exams/:id
router
  .put('/:id')
  .openapi({
    operationId: 'updateExam',
    summary: 'Update exam',
    description:
      'Super admin only: update an exam by ID. Fails if the major already has another exam for this subject in the same term.',
    tags: [API_TAGS.EXAMS],
  })
  .define({
    auth: true,
    userRoles: [UserRole.SUPER_ADMIN],
    validate: {
      params: examIdParamSchema,
      body: updateExamReqSchema,
    },
    response: z.null(),

    controller: async (req, res) => {
      const data = await examService.update(req.params.id, req.body);

      res.json({
        message: 'Exam updated successfully',
        data,
      });
    },
  });

// DELETE /api/exams/:id
router
  .delete('/:id')
  .openapi({
    operationId: 'deleteExam',
    summary: 'Delete exam',
    description: 'Super admin only: delete an exam by ID, with its exam sessions in every school.',
    tags: [API_TAGS.EXAMS],
  })
  .define({
    auth: true,
    userRoles: [UserRole.SUPER_ADMIN],
    validate: {
      params: examIdParamSchema,
    },
    response: z.null(),

    controller: async (req, res) => {
      const data = await examService.delete(req.params.id);

      res.status(204).json({
        message: 'Exam deleted successfully',
        data,
      });
    },
  });

const examRouter = router.getRouter();
export default examRouter;
