import type { MeRes } from '@bac/contracts2/schemas/auth/me.res';
import { ProfileMapper } from '../profile/profile.mapper';
import { SchoolMapper } from '../school/school.mapper';
import { UserMapper } from '../users/user.mapper';
import type { MeRow } from './me.select';

export class MeMapper {
  static toRes = (user: MeRow): MeRes => ({
    user: UserMapper.toSummaryRes(user),
    profile: user.profile ? ProfileMapper.toSummaryRes(user.profile) : null,
    school: user.ownedSchool ? SchoolMapper.toSummaryRes(user.ownedSchool) : null,
  });
}
