/*
  Warnings:

  - The values [PHYLOSOPHY] on the enum `SubjectEnum` will be removed. If these variants are still used in the database, this will fail.
  - You are about to drop the column `isElective` on the `Exam` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[major,term,subject]` on the table `Exam` will be added. If there are existing duplicate values, this will fail.
  - Made the column `major` on table `Exam` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterEnum
ALTER TYPE "MajorEnum" ADD VALUE 'ELECTIVE';

-- AlterEnum
BEGIN;
CREATE TYPE "SubjectEnum_new" AS ENUM ('ARABIC', 'FRENCH', 'ENGLISH', 'MATH', 'PHYSICS', 'BIOLOGY', 'TECHNOLOGY', 'ALGORITHMS', 'COMPUTER_SCIENCE', 'HISTORY_GEOGRAPHY', 'HISTORY', 'GEOGRAPHY', 'ISLAMIC_THOUGHT', 'ECONOMICS', 'FINANCE', 'PHILOSOPHY', 'SPORT', 'SPANISH', 'ITALIAN', 'MANDARIN', 'GERMAN', 'RUSSIAN', 'TURKISH', 'PORTUGUESE', 'MUSIC', 'VISUAL_ARTS', 'THEATER');
ALTER TABLE "Exam" ALTER COLUMN "subject" TYPE "SubjectEnum_new" USING ("subject"::text::"SubjectEnum_new");
ALTER TABLE "Teacher" ALTER COLUMN "subject" TYPE "SubjectEnum_new" USING ("subject"::text::"SubjectEnum_new");
ALTER TYPE "SubjectEnum" RENAME TO "SubjectEnum_old";
ALTER TYPE "SubjectEnum_new" RENAME TO "SubjectEnum";
DROP TYPE "public"."SubjectEnum_old";
COMMIT;

-- DropIndex
DROP INDEX "Exam_term_subject_isElective_idx";

-- AlterTable
ALTER TABLE "Exam" DROP COLUMN "isElective",
ALTER COLUMN "major" SET NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Exam_major_term_subject_key" ON "Exam"("major", "term", "subject");
