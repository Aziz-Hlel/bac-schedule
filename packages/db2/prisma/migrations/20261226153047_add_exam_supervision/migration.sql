-- CreateEnum
CREATE TYPE "SupervisorRole" AS ENUM ('PRIMARY_MALE', 'PRIMARY_FEMALE', 'SECONDARY');

-- CreateTable
CREATE TABLE "ExamSupervision" (
    "id" UUID NOT NULL,
    "supervisorId" UUID NOT NULL,
    "examSessionId" UUID NOT NULL,
    "role" "SupervisorRole" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ExamSupervision_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "ExamSupervision_supervisorId_idx" ON "ExamSupervision"("supervisorId");

-- CreateIndex
CREATE UNIQUE INDEX "ExamSupervision_examSessionId_role_key" ON "ExamSupervision"("examSessionId", "role");

-- CreateIndex
CREATE UNIQUE INDEX "ExamSupervision_examSessionId_supervisorId_key" ON "ExamSupervision"("examSessionId", "supervisorId");

-- AddForeignKey
ALTER TABLE "ExamSupervision" ADD CONSTRAINT "ExamSupervision_supervisorId_fkey" FOREIGN KEY ("supervisorId") REFERENCES "Teacher"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ExamSupervision" ADD CONSTRAINT "ExamSupervision_examSessionId_fkey" FOREIGN KEY ("examSessionId") REFERENCES "ExamSession"("id") ON DELETE CASCADE ON UPDATE CASCADE;
