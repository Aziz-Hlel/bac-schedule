import { CustomRouter } from '@/openapi/customRouter';
import { API_TAGS } from '@bac/contracts2/constants/api-tags';
import { examSupervisionTeacherParamsSchema } from '@bac/contracts2/schemas/exam-supervision/exam-supervision-teacher-params.req';
import { listTeacherSupervisionResSchema } from '@bac/contracts2/schemas/exam-supervision/list-teacher-supervision.res';
import canAccessSchool from '../school/middlewares/canAccessSchool';
import { examSupervisionService } from './exam-supervision.service';

const router = new CustomRouter('/schools/:schoolId/teachers/:teacherId/supervisions');

// GET /api/schools/:schoolId/teachers/:teacherId/supervisions
router
  .get('/')
  .openapi({
    operationId: 'listTeacherSupervisions',
    summary: 'List teacher supervisions',
    description:
      'Get all the exam supervisions of a teacher, for both terms, sorted by date and start time. Admins can only do it in their own school, super admins in any.',
    tags: [API_TAGS.EXAM_SUPERVISIONS],
  })
  .define({
    auth: true,
    userRoles: [],
    middlewares: [canAccessSchool('canRead')],
    validate: {
      params: examSupervisionTeacherParamsSchema,
    },
    response: listTeacherSupervisionResSchema,

    controller: async (req, res) => {
      const { teacherId, schoolId } = req.params;
      const data = await examSupervisionService.listForTeacher(teacherId, schoolId);

      res.json({
        message: 'Supervisions fetched successfully',
        data,
      });
    },
  });

const teacherSupervisionRouter = router.getRouter();
export default teacherSupervisionRouter;
