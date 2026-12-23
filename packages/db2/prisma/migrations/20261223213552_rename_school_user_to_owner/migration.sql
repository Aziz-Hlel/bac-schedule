-- Renamed by hand: Prisma would drop and re-add the column, losing the owner of every school.
ALTER TABLE "School" RENAME COLUMN "userId" TO "ownerId";

-- RenameIndex
ALTER INDEX "School_userId_key" RENAME TO "School_ownerId_key";

-- DropForeignKey
ALTER TABLE "School" DROP CONSTRAINT "School_userId_fkey";

-- AddForeignKey
ALTER TABLE "School" ADD CONSTRAINT "School_ownerId_fkey" FOREIGN KEY ("ownerId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
