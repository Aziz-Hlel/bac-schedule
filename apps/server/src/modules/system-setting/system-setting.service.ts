import prisma from '@/db';
import { NotFoundException } from '@/exceptions';
import { ERROR_CODES } from '@bac/contracts2/exceptions/codes';
import type { SystemSettingRes } from '@bac/contracts2/schemas/system-setting/system-setting.res';
import type { UpdateSystemSettingReq } from '@bac/contracts2/schemas/system-setting/update-system-setting.req';
import { TermEnum } from '@bac/db2/prisma';
import { SystemSettingMapper } from './system-setting.mapper';

/** The table has a single row, always with this ID. */
const SYSTEM_SETTING_ID = 1;

class SystemSettingService {
  get = async (): Promise<SystemSettingRes> => {
    const setting = await prisma.systemSetting.findUnique({
      where: { id: SYSTEM_SETTING_ID },
    });

    if (!setting) {
      throw new NotFoundException('System settings have not been set yet', {
        code: ERROR_CODES.SYSTEM_SETTING.NOT_FOUND,
      });
    }

    return SystemSettingMapper.toRes(setting);
  };

  /** Creates the row the first time, since nothing else does in production. */
  update = async (data: UpdateSystemSettingReq) => {
    const dbData = SystemSettingMapper.toDbData(data);

    await prisma.systemSetting.upsert({
      where: { id: SYSTEM_SETTING_ID },
      update: dbData,
      create: { id: SYSTEM_SETTING_ID, ...dbData },
      select: { id: true },
    });

    return null;
  };

  // TODO: work it out from the dates in the system settings. Already async, so callers won't have to change.
  getCurrentTerm = async (): Promise<TermEnum> => TermEnum.PRINCIPAL;
}

export const systemSettingService = new SystemSettingService();
