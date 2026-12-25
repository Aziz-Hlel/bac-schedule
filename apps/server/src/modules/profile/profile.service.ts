import prisma from '@/db';
import { isUniqueViolation } from '@/db/errors/helper';
import { ConflictException, NotFoundException } from '@/exceptions';
import { ERROR_CODES } from '@bac/contracts2/exceptions/codes';
import type { CreateProfileReq } from '@bac/contracts2/schemas/profile/create-profile.req';
import type { ProfileRes } from '@bac/contracts2/schemas/profile/profile.res';
import type { UpdateProfileReq } from '@bac/contracts2/schemas/profile/update-profile.req';
import { ProfileMapper } from './profile.mapper';

/** A profile shares its user's ID, so `userId` is also the profile ID. */
class ProfileService {
  getMine = async (userId: string): Promise<ProfileRes> => {
    const profile = await prisma.profile.findUnique({
      where: { id: userId },
    });

    if (!profile) {
      throw new NotFoundException('You do not have a profile yet', {
        code: ERROR_CODES.PROFILE.NOT_FOUND,
      });
    }

    return ProfileMapper.toRes(profile);
  };

  create = async (userId: string, data: CreateProfileReq): Promise<ProfileRes> => {
    try {
      const profile = await prisma.profile.create({
        data: { ...data, id: userId },
      });

      return ProfileMapper.toRes(profile);
    } catch (error) {
      if (isUniqueViolation(error)) {
        throw new ConflictException('You already have a profile', {
          code: ERROR_CODES.PROFILE.ALREADY_EXISTS,
          internalLog: { reason: 'User already has a profile', userId },
        });
      }
      throw error;
    }
  };

  update = async (userId: string, data: UpdateProfileReq): Promise<ProfileRes> => {
    const existing = await prisma.profile.findUnique({
      where: { id: userId },
      select: { id: true },
    });

    if (!existing) {
      throw new NotFoundException('You do not have a profile yet', {
        code: ERROR_CODES.PROFILE.NOT_FOUND,
      });
    }

    const profile = await prisma.profile.update({
      where: { id: userId },
      data,
    });

    return ProfileMapper.toRes(profile);
  };
}

export const profileService = new ProfileService();
