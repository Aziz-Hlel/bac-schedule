import { CustomRouter } from '@/openapi/customRouter';
import { API_TAGS } from '@bac/contracts2/constants/api-tags';
import { examSessionClassroomParamsSchema } from '@bac/contracts2/schemas/exam-session/exam-session-classroom-params.req';
import { listExamSessionResSchema } from '@bac/contracts2/schemas/exam-session/list-exam-session.res';
import { setExamSessionsReqSchema } from '@bac/contracts2/schemas/exam-session/set-exam-sessions.req';
import z from 'zod';
import canAccessSchool from '../school/middlewares/canAccessSchool';
import { examSessionService } from './exam-session.service';

const router = new CustomRouter('/schools/:schoolId/classrooms/:classroomId/exam-sessions');

// GET /api/schools/:schoolId/classrooms/:classroomId/exam-sessions
router
  .get('/')
  .openapi({
    operationId: 'listClassroomExamSessions',
    summary: 'List classroom exam sessions',
    description:
      'Get all the exam sessions of a classroom for the current term, with their supervisors, sorted by date and start time. Admins can only do it in their own school, super admins in any.',
    tags: [API_TAGS.EXAM_SESSIONS],
  })
  .define({
    auth: true,
    userRoles: [],
    middlewares: [canAccessSchool('canRead')],
    validate: {
      params: examSessionClassroomParamsSchema,
    },
    response: listExamSessionResSchema,

    controller: async (req, res) => {
      const { classroomId, schoolId } = req.params;
      const data = await examSessionService.listForClassroom(classroomId, schoolId);

      res.json({
        message: 'Exam sessions fetched successfully',
        data,
      });
    },
  });

// PUT /api/schools/:schoolId/classrooms/:classroomId/exam-sessions
router
  .put('/')
  .openapi({
    operationId: 'setClassroomExamSessions',
    summary: 'Set classroom exam sessions',
    description:
      'Set the exams of a classroom for the current term. Exams left out are removed with their supervisions, the others keep theirs. Admins can only do it in their own school, super admins in any.',
    tags: [API_TAGS.EXAM_SESSIONS],
  })
  .define({
    auth: true,
    userRoles: [],
    middlewares: [canAccessSchool('canUpdate')],
    validate: {
      params: examSessionClassroomParamsSchema,
      body: setExamSessionsReqSchema,
    },
    response: z.null(),

    controller: async (req, res) => {
      const { classroomId, schoolId } = req.params;
      const data = await examSessionService.setForClassroom(classroomId, schoolId, req.body);

      res.json({
        message: 'Exam sessions set successfully',
        data,
      });
    },
  });

const examSessionRouter = router.getRouter();
export default examSessionRouter;
