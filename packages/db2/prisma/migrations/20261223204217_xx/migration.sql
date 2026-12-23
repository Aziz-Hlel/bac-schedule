-- CreateEnum
CREATE TYPE "SubjectEnum" AS ENUM ('ARABIC', 'FRENCH', 'ENGLISH', 'MATH', 'PHYSICS', 'BIOLOGY', 'TECHNOLOGY', 'ALGORITHMS', 'COMPUTER_SCIENCE', 'HISTORY_GEOGRAPHY', 'ECONOMICS', 'FINANCE', 'PHYLOSOPHY', 'SPORT', 'SPANISH', 'MUSIC', 'ITALIAN', 'MANDARIN', 'GERMAN');

-- CreateEnum
CREATE TYPE "ElectiveSubjetEnum" AS ENUM ('SPANISH', 'MUSIC', 'ITALIAN', 'MANDARIN', 'MATH', 'GERMAN');

-- CreateEnum
CREATE TYPE "MajorEnum" AS ENUM ('COMPUTER_SCIENCE', 'MATH', 'SCIENCE', 'LETTRE', 'TECHNIQUE', 'ECO', 'SPORT');

-- CreateEnum
CREATE TYPE "TermEnum" AS ENUM ('PRINCIPAL', 'RETAKE');

-- CreateEnum
CREATE TYPE "TimeOfDayEnum" AS ENUM ('MORNING', 'EVENING');

-- CreateEnum
CREATE TYPE "CityEnum" AS ENUM ('SOUSSE', 'TUNIS', 'SFAX', 'BIZERTE', 'KAIROUAN', 'GABES', 'MONASTIR', 'NABEUL', 'BEJA', 'JENDOUBA', 'KEF', 'SILIANA', 'KASSERINE', 'TOZEUR', 'GAFSA', 'MEDENINE', 'TATAOUINE', 'ZAGHOUAN', 'MANOUBA', 'ARIANA', 'BEN_AROUS', 'MAHDIA', 'SIDI_BOUZID', 'KEBILI');

-- CreateTable
CREATE TABLE "Classroom" (
    "id" UUID NOT NULL,
    "name" VARCHAR(255) NOT NULL,
    "schoolId" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Classroom_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Exam" (
    "id" UUID NOT NULL,
    "major" "MajorEnum",
    "subject" "SubjectEnum" NOT NULL,
    "term" "TermEnum" NOT NULL,
    "isElective" BOOLEAN NOT NULL DEFAULT false,
    "date" DATE NOT NULL,
    "startTime" TIME NOT NULL,
    "endTime" TIME NOT NULL,
    "timeOfDay" "TimeOfDayEnum" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Exam_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ExamSession" (
    "id" UUID NOT NULL,
    "classroomId" UUID NOT NULL,
    "examId" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ExamSession_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "School" (
    "id" UUID NOT NULL,
    "name" VARCHAR(255) NOT NULL,
    "publicId" TEXT NOT NULL,
    "city" "CityEnum" NOT NULL,
    "userId" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "School_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SystemSetting" (
    "id" INTEGER NOT NULL DEFAULT 1,
    "isOnly" BOOLEAN NOT NULL DEFAULT true,
    "principalStartDate" DATE,
    "principalEndDate" DATE,
    "retakeStartDate" DATE,
    "retakeEndDate" DATE,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SystemSetting_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Teacher" (
    "id" UUID NOT NULL,
    "publicId" VARCHAR(255) NOT NULL,
    "lastName" VARCHAR(255) NOT NULL,
    "firstName" VARCHAR(255) NOT NULL,
    "isTeacher" BOOLEAN NOT NULL,
    "subject" "SubjectEnum",
    "schoolId" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Teacher_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Classroom_schoolId_name_key" ON "Classroom"("schoolId", "name");

-- CreateIndex
CREATE INDEX "Exam_term_subject_isElective_idx" ON "Exam"("term", "subject", "isElective");

-- CreateIndex
CREATE UNIQUE INDEX "ExamSession_classroomId_examId_key" ON "ExamSession"("classroomId", "examId");

-- CreateIndex
CREATE UNIQUE INDEX "School_userId_key" ON "School"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "SystemSetting_isOnly_key" ON "SystemSetting"("isOnly");

-- AddForeignKey
ALTER TABLE "Classroom" ADD CONSTRAINT "Classroom_schoolId_fkey" FOREIGN KEY ("schoolId") REFERENCES "School"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ExamSession" ADD CONSTRAINT "ExamSession_classroomId_fkey" FOREIGN KEY ("classroomId") REFERENCES "Classroom"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ExamSession" ADD CONSTRAINT "ExamSession_examId_fkey" FOREIGN KEY ("examId") REFERENCES "Exam"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "School" ADD CONSTRAINT "School_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Teacher" ADD CONSTRAINT "Teacher_schoolId_fkey" FOREIGN KEY ("schoolId") REFERENCES "School"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
