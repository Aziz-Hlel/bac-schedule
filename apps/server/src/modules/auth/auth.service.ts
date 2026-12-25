/**
 * ARCHITECTURE: Auth module = "who are you?" (credentials). Nothing about tokens.
 *
 * It verifies credentials, then hands off to the session module to start / end sessions.
 * It never signs JWTs or touches the token store. If you find yourself importing
 * jwt.service or token-store.service here, that logic probably belongs in session.service.
 *
 * `getMe` is the one exception to "credentials": it returns what the app needs right after login (user,
 * profile, school). It only reads, through the selects and mappers of those modules. If it ever needs
 * rules of its own, move it to a `me` module.
 */
import prisma from '@/db';
import { isUniqueViolation } from '@/db/errors/helper';
import { ConflictException, UnauthorizedException } from '@/exceptions';
import logger from '@/logger';
import { oauthProvider, type OauthIdentity } from '@/oauth';
import { ERROR_CODES } from '@bac/contracts2/exceptions/codes';
import type { AuthTokenRes } from '@bac/contracts2/schemas/auth/authToken.res';
import type { LoginInput } from '@bac/contracts2/schemas/auth/login.req';
import type { MeRes } from '@bac/contracts2/schemas/auth/me.res';
import type { OauthReq } from '@bac/contracts2/schemas/auth/oauth.req';
import type { RegisterInput } from '@bac/contracts2/schemas/auth/register.req';
import type { Prisma } from '@bac/db2/prisma';
import { MeMapper } from './me.mapper';
import { meSelect } from './me.select';
import { passwordService } from './password.service';
import { sessionService, type SessionAccount } from './session.service';

const sessionAccountSelect = { id: true, role: true, status: true } as const satisfies Prisma.UserSelect;

class AuthService {
  async register(input: RegisterInput): Promise<AuthTokenRes> {
    const existing = await prisma.user.findUnique({
      where: { email: input.email },
      select: { id: true },
    });

    if (existing) throw this.emailAlreadyRegistered();

    const hashedPassword = await passwordService.hashPassword(input.password);

    let user: SessionAccount;
    try {
      user = await prisma.user.create({
        data: { email: input.email, password: hashedPassword },
        select: sessionAccountSelect,
      });
    } catch (error) {
      // The findUnique above is a fast path; this catch is the real guarantee. Two concurrent
      // registrations can both pass the check, and the DB unique constraint is what stops the second.
      if (isUniqueViolation(error)) throw this.emailAlreadyRegistered();
      throw error;
    }

    return sessionService.issue(user);
  }

  async login(input: LoginInput): Promise<AuthTokenRes> {
    const user = await prisma.user.findUnique({
      where: { email: input.email },
      select: { ...sessionAccountSelect, password: true },
    });

    const INVALID_CREDENTIALS = 'Invalid email or password';

    if (!user || !user.password) {
      // Timing-safe: always hash to prevent timing attacks revealing account existence
      await passwordService.hashPassword(input.password);
      throw new UnauthorizedException(INVALID_CREDENTIALS, {
        code: ERROR_CODES.AUTH.INVALID_CREDENTIALS,
        internalLog: 'Account not found or does not have a password',
      });
    }

    const isValid = await passwordService.comparePassword(input.password, user.password);
    if (!isValid) {
      throw new UnauthorizedException(INVALID_CREDENTIALS, {
        code: ERROR_CODES.AUTH.INVALID_CREDENTIALS,
        internalLog: 'Password mismatch',
      });
    }

    return sessionService.issue(user);
  }

  async oauth(input: OauthReq): Promise<AuthTokenRes> {
    const identity = await oauthProvider.verifyToken(input.token, input.provider);
    const user = await this.resolveOauthUser(identity);
    return sessionService.issue(user);
  }

  // Thin delegations: the controller only talks to authService, and the rules live in sessionService.
  async refresh(rawRefreshToken: string): Promise<AuthTokenRes> {
    return sessionService.rotate(rawRefreshToken);
  }

  async logout(accountId: string, rawRefreshToken: string): Promise<void> {
    return sessionService.revoke(rawRefreshToken, accountId);
  }

  async logoutAllDevices(accountId: string): Promise<void> {
    return sessionService.revokeAll(accountId);
  }

  async getMe(userId: string): Promise<MeRes> {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: meSelect,
    });

    // Valid token but the account is gone, so treat it as unauthenticated.
    if (!user) {
      throw new UnauthorizedException('Unauthorized', {
        internalLog: { reason: 'Account from access token not found', userId },
      });
    }

    return MeMapper.toRes(user);
  }

  /** Finds the account of an OAuth identity (linking it by email the first time), or creates it. */
  private async resolveOauthUser(identity: OauthIdentity): Promise<SessionAccount> {
    const { authId, email, isEmailVerified, username } = identity;

    // authId first: it stays the same when the user changes the email of their Google account.
    const linkedUser = await prisma.user.findUnique({ where: { authId }, select: sessionAccountSelect });
    if (linkedUser) return linkedUser;

    const userWithEmail = await prisma.user.findUnique({
      where: { email },
      select: { id: true, authId: true, suggestedUsername: true },
    });

    if (userWithEmail) {
      if (userWithEmail.authId) {
        logger.warn(
          { userId: userWithEmail.id, previousAuthId: userWithEmail.authId, newAuthId: authId },
          'OAuth authId overwritten',
        );
      }

      return prisma.user.update({
        where: { id: userWithEmail.id },
        data: {
          authId,
          suggestedUsername: userWithEmail.suggestedUsername ?? username,
          // Only ever upgrade it: an unverified token must not undo a previous verification.
          ...(isEmailVerified && { isEmailVerified: true }),
        },
        select: sessionAccountSelect,
      });
    }

    try {
      return await prisma.user.create({
        data: { email, authId, isEmailVerified, suggestedUsername: username },
        select: sessionAccountSelect,
      });
    } catch (error) {
      // Two concurrent first sign-ins can both reach this create. The loser re-reads the winner's row.
      if (isUniqueViolation(error)) return this.resolveOauthUser(identity);
      throw error;
    }
  }

  private emailAlreadyRegistered() {
    return new ConflictException('Email already registered', {
      code: ERROR_CODES.USER.ALREADY_EXISTS,
    });
  }
}

export const authService = new AuthService();
