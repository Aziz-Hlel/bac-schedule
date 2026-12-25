import { CustomRouter } from '@/openapi/customRouter';
import { API_TAGS } from '@bac/contracts2/constants/api-tags';
import { authSessionResSchema } from '@bac/contracts2/schemas/auth/auth-session.res';
import { loginSchema } from '@bac/contracts2/schemas/auth/login.req';
import { logoutQuerySchema } from '@bac/contracts2/schemas/auth/logout.req';
import { meResSchema } from '@bac/contracts2/schemas/auth/me.res';
import { oauthReqSchema } from '@bac/contracts2/schemas/auth/oauth.req';
import { registerSchema } from '@bac/contracts2/schemas/auth/register.req';
import z from 'zod';
import { authConfig } from './auth.config';
import { authService } from './auth.service';
import { isMobileClient, readRefreshToken, sendTokens } from './auth.utils';

const router = new CustomRouter('/auth');

// POST /api/auth/register
router
  .post('/register')
  .openapi({
    operationId: 'register',
    summary: 'Register',
    description:
      'Create an account and log in. Web clients get the refresh token in an httpOnly cookie, mobile clients (`X-Client: mobile`) get it in the body.',
    tags: [API_TAGS.AUTH],
  })
  .define({
    auth: false,
    userRoles: [],
    validate: {
      body: registerSchema,
    },
    response: authSessionResSchema,

    controller: async (req, res) => {
      const tokens = await authService.register(req.body);
      const data = sendTokens(req, res, tokens);

      res.status(201).json({
        message: 'Account created successfully',
        data,
      });
    },
  });

// POST /api/auth/login
router
  .post('/login')
  .openapi({
    operationId: 'login',
    summary: 'Login',
    description:
      'Log in with email and password. Web clients get the refresh token in an httpOnly cookie, mobile clients (`X-Client: mobile`) get it in the body.',
    tags: [API_TAGS.AUTH],
  })
  .define({
    auth: false,
    userRoles: [],
    validate: {
      body: loginSchema,
    },
    response: authSessionResSchema,

    controller: async (req, res) => {
      const tokens = await authService.login(req.body);
      const data = sendTokens(req, res, tokens);

      res.json({
        message: 'Logged in successfully',
        data,
      });
    },
  });

// POST /api/auth/oauth
router
  .post('/oauth')
  .openapi({
    operationId: 'oauthLogin',
    summary: 'Login with OAuth',
    description:
      'Log in (or sign up) with a Firebase ID token from Google. Web clients get the refresh token in an httpOnly cookie, mobile clients (`X-Client: mobile`) get it in the body.',
    tags: [API_TAGS.AUTH],
  })
  .define({
    auth: false,
    userRoles: [],
    validate: {
      body: oauthReqSchema,
    },
    response: authSessionResSchema,

    controller: async (req, res) => {
      const tokens = await authService.oauth(req.body);
      const data = sendTokens(req, res, tokens);

      res.json({
        message: 'Logged in successfully',
        data,
      });
    },
  });

// POST /api/auth/refresh
router
  .post('/refresh')
  .openapi({
    operationId: 'refreshTokens',
    summary: 'Refresh tokens',
    description:
      'Rotate the refresh token and get a new access token. Web clients send the refresh token in the cookie, mobile clients (`X-Client: mobile`) send `{ refreshToken }` in the body.',
    tags: [API_TAGS.AUTH],
  })
  .define({
    auth: false,
    userRoles: [],
    // No body validation: web clients send no body, the token is read from the cookie.
    validate: {},
    response: authSessionResSchema,

    controller: async (req, res) => {
      const refreshToken = readRefreshToken(req);
      const tokens = await authService.refresh(refreshToken);
      const data = sendTokens(req, res, tokens);

      res.json({
        message: 'Tokens refreshed successfully',
        data,
      });
    },
  });

// POST /api/auth/logout
router
  .post('/logout')
  .openapi({
    operationId: 'logout',
    summary: 'Logout',
    description:
      "Revoke the current refresh token, or all of the user's sessions with `?allDevices=true`. Mobile clients (`X-Client: mobile`) send `{ refreshToken }` in the body.",
    tags: [API_TAGS.AUTH],
  })
  .define({
    auth: true,
    userRoles: [],
    // No body validation: web clients send no body, the token is read from the cookie.
    validate: {
      query: logoutQuerySchema,
    },
    response: z.null(),

    controller: async (req, res) => {
      const allDevices = req.query.allDevices === 'true';

      if (allDevices) await authService.logoutAllDevices(req.user.id);
      else await authService.logout(req.user.id, readRefreshToken(req));

      if (!isMobileClient(req)) {
        res.clearCookie(authConfig.refreshCookieName, { ...authConfig.cookieOptions });
      }

      res.json({
        message: allDevices ? 'Logged out from all devices' : 'Logged out successfully',
        data: null,
      });
    },
  });

// GET /api/auth/me
router
  .get('/me')
  .openapi({
    operationId: 'getMe',
    summary: 'Get current authenticated user',
    description:
      'Returns the user with a summary of their profile and of the school they own. `profile` and `school` are null until they are created.',
    tags: [API_TAGS.AUTH],
  })
  .define({
    auth: true,
    userRoles: [],
    validate: {},
    response: meResSchema,

    controller: async (req, res) => {
      const data = await authService.getMe(req.user.id);

      res.json({
        message: 'Current user fetched successfully',
        data,
      });
    },
  });

const authRouter = router.getRouter();
export default authRouter;
