import prisma from '@/db';
import { ExamMapper } from '@/modules/exam/exam.mapper';
import { MajorEnum, TermEnum } from '@bac/db2/prisma';
import { principalExamDevSeedData, type ExamSeed } from '../data/dev/principal-exam-dev-seed.data';
import { retakeExamDevSeedData } from '../data/dev/retake-exam-dev-seed.data';

class ExamSeedService {
  seed = async () => {
    const data = [
      ...this.toDbData(principalExamDevSeedData, TermEnum.PRINCIPAL),
      ...this.toDbData(retakeExamDevSeedData, TermEnum.RETAKE),
    ];

    // Existing exams (same major, term and subject) are left as they are, so this is safe to run on every start.
    await prisma.exam.createMany({ data, skipDuplicates: true });
  };

  private toDbData(examsByMajor: Record<MajorEnum, readonly ExamSeed[]>, term: TermEnum) {
    return Object.values(MajorEnum).flatMap((major) =>
      examsByMajor[major].map(({ id, ...exam }) => ({ id, ...ExamMapper.toDbData({ ...exam, major, term }) })),
    );
  }
}

export const examSeedService = new ExamSeedService();
