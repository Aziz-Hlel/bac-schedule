-- Renamed by hand: Prisma would drop and re-add the column, losing the existing names.
ALTER TABLE "users" RENAME COLUMN "username" TO "suggestedUsername";
