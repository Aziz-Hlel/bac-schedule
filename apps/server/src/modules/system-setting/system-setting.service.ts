import { TermEnum } from '@bac/db2/prisma';

class SystemSettingService {
  // TODO: work it out from the dates in the system settings. Already async, so callers won't have to change.
  getCurrentTerm = async (): Promise<TermEnum> => TermEnum.PRINCIPAL;
}

export const systemSettingService = new SystemSettingService();
