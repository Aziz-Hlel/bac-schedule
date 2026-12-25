import type { ProfileSummaryRes } from '@bac/contracts2/schemas/profile/profile-summary.res';
import type { ProfileRes } from '@bac/contracts2/schemas/profile/profile.res';
import type { Profile } from '@bac/db2/prisma';
import type { ProfileSummaryRow } from './profile.select';

export class ProfileMapper {
  static toRes = (profile: Profile): ProfileRes => ({
    id: profile.id,
    username: profile.username,
    phone: profile.phone,
    occupation: profile.occupation,
    createdAt: profile.createdAt.toISOString(),
    updatedAt: profile.updatedAt.toISOString(),
  });

  static toSummaryRes = (profile: ProfileSummaryRow): ProfileSummaryRes => ({
    id: profile.id,
    username: profile.username,
  });
}
