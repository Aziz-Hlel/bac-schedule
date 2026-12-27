import { CustomRouter } from '@/openapi/customRouter';
import { API_TAGS } from '@bac/contracts2/constants/api-tags';
import { systemSettingResSchema } from '@bac/contracts2/schemas/system-setting/system-setting.res';
import { updateSystemSettingReqSchema } from '@bac/contracts2/schemas/system-setting/update-system-setting.req';
import allAdminRoles from '@bac/contracts2/utils/roles/all-admin-roles';
import { UserRole } from '@bac/db2/prisma';
import z from 'zod';
import { systemSettingService } from './system-setting.service';

const router = new CustomRouter('/system-settings');

// GET /api/system-settings
router
  .get('/')
  .openapi({
    operationId: 'getSystemSettings',
    summary: 'Get system settings',
    description:
      'Admins only: retrieve the dates of the principal and retake sessions, shared by every school. Returns 404 if they have not been set yet.',
    tags: [API_TAGS.SYSTEM_SETTINGS],
  })
  .define({
    auth: true,
    userRoles: allAdminRoles,
    validate: {},
    response: systemSettingResSchema,

    controller: async (_req, res) => {
      const data = await systemSettingService.get();

      res.json({
        message: 'System settings fetched successfully',
        data,
      });
    },
  });

// PUT /api/system-settings
router
  .put('/')
  .openapi({
    operationId: 'updateSystemSettings',
    summary: 'Update system settings',
    description:
      'Super admin only: set the dates of the principal and retake sessions, for every school. Creates the settings if they have not been set yet.',
    tags: [API_TAGS.SYSTEM_SETTINGS],
  })
  .define({
    auth: true,
    userRoles: [UserRole.SUPER_ADMIN],
    validate: {
      body: updateSystemSettingReqSchema,
    },
    response: z.null(),

    controller: async (req, res) => {
      const data = await systemSettingService.update(req.body);

      res.json({
        message: 'System settings updated successfully',
        data,
      });
    },
  });

const systemSettingRouter = router.getRouter();
export default systemSettingRouter;
