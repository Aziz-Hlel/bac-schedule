import { CustomRouter } from '@/openapi/customRouter';
import { API_TAGS } from '@bac/contracts2/constants/api-tags';
import { examSupervisionSessionParamsSchema } from '@bac/contracts2/schemas/exam-supervision/exam-supervision-session-params.req';
import { setExamSupervisionsReqSchema } from '@bac/contracts2/schemas/exam-supervision/set-exam-supervisions.req';
import z from 'zod';
import canAccessSchool from '../school/middlewares/canAccessSchool';
import { examSupervisionService } from './exam-supervision.service';

const router = new CustomRouter('/schools/:schoolId/exam-sessions/:examSessionId/supervisions');

// PUT /api/schools/:schoolId/exam-sessions/:examSessionId/supervisions
router
  .put('/')
  .openapi({
    operationId: 'setExamSessionSupervisions',
    summary: 'Set exam session supervisions',
    description:
      'Set the 3 supervisors of an exam session, replacing the current ones. Send `null` to leave a role empty. Admins can only do it in their own school, super admins in any. Fails if a teacher already supervises another exam at the same time.',
    tags: [API_TAGS.EXAM_SUPERVISIONS],
  })
  .define({
    auth: true,
    userRoles: [],
    middlewares: [canAccessSchool('canUpdate')],
    validate: {
      params: examSupervisionSessionParamsSchema,
      body: setExamSupervisionsReqSchema,
    },
    response: z.null(),

    controller: async (req, res) => {
      const { examSessionId, schoolId } = req.params;
      const data = await examSupervisionService.setForSession(examSessionId, schoolId, req.body);

      res.json({
        message: 'Supervisions set successfully',
        data,
      });
    },
  });

const examSupervisionRouter = router.getRouter();
export default examSupervisionRouter;
