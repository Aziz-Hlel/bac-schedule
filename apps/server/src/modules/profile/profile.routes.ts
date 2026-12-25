import { CustomRouter } from '@/openapi/customRouter';
import { API_TAGS } from '@bac/contracts2/constants/api-tags';
import { createProfileReqSchema } from '@bac/contracts2/schemas/profile/create-profile.req';
import { profileResSchema } from '@bac/contracts2/schemas/profile/profile.res';
import { updateProfileReqSchema } from '@bac/contracts2/schemas/profile/update-profile.req';
import { profileService } from './profile.service';

const router = new CustomRouter('/profiles');

// GET /api/profiles/me
router
  .get('/me')
  .openapi({
    operationId: 'getMyProfile',
    summary: 'Get my profile',
    description: 'Retrieve the profile of the current user. Returns 404 if they have not created one yet.',
    tags: [API_TAGS.PROFILES],
  })
  .define({
    auth: true,
    userRoles: [],
    validate: {},
    response: profileResSchema,

    controller: async (req, res) => {
      const data = await profileService.getMine(req.user.id);

      res.json({
        message: 'Profile fetched successfully',
        data,
      });
    },
  });

// POST /api/profiles/me
router
  .post('/me')
  .openapi({
    operationId: 'createMyProfile',
    summary: 'Create my profile',
    description: 'Create the profile of the current user. Fails if they already have one.',
    tags: [API_TAGS.PROFILES],
  })
  .define({
    auth: true,
    userRoles: [],
    validate: {
      body: createProfileReqSchema,
    },
    response: profileResSchema,

    controller: async (req, res) => {
      const data = await profileService.create(req.user.id, req.body);

      res.status(201).json({
        message: 'Profile created successfully',
        data,
      });
    },
  });

// PUT /api/profiles/me
router
  .put('/me')
  .openapi({
    operationId: 'updateMyProfile',
    summary: 'Update my profile',
    description: 'Update the profile of the current user. Returns 404 if they have not created one yet.',
    tags: [API_TAGS.PROFILES],
  })
  .define({
    auth: true,
    userRoles: [],
    validate: {
      body: updateProfileReqSchema,
    },
    response: profileResSchema,

    controller: async (req, res) => {
      const data = await profileService.update(req.user.id, req.body);

      res.json({
        message: 'Profile updated successfully',
        data,
      });
    },
  });

const profileRouter = router.getRouter();
export default profileRouter;
