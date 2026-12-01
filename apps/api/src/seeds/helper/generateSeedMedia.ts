import { MediaStatus } from '@bac/db/prisma/enums';

export type SeedMedia = {
  baseName: string;
  key: string;
  fileType: string;
  mimeType: string;
  fileSize: number;
  status: MediaStatus;
};

const generateSeedMedia = (props: { prefix: string; baseName: string } | { key: string }): SeedMedia => {
  if ('key' in props) {
    const { key } = props;
    return {
      baseName: key,
      key,
      fileType: key.split('.')[1]!,
      mimeType: key.split('.')[1]!,
      fileSize: 1024 * 500,
      status: MediaStatus.CONFIRMED,
    };
  }

  const { prefix: unsanitzedPrefix, baseName } = props;

  let prefix = unsanitzedPrefix;
  if (unsanitzedPrefix.endsWith('/')) prefix = unsanitzedPrefix.slice(0, -1);
  if (unsanitzedPrefix.startsWith('/')) prefix = unsanitzedPrefix.slice(1);

  return {
    baseName,
    key: `${prefix}/${baseName}`,
    fileType: baseName.split('.')[1]!,
    mimeType: baseName.split('.')[1]!,
    fileSize: 1024 * 500,
    status: MediaStatus.CONFIRMED,
  };
};

export default generateSeedMedia;
