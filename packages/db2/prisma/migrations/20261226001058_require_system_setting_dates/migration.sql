-- AlterTable
ALTER TABLE "SystemSetting" ALTER COLUMN "principalStartDate" SET NOT NULL,
ALTER COLUMN "principalEndDate" SET NOT NULL,
ALTER COLUMN "retakeStartDate" SET NOT NULL,
ALTER COLUMN "retakeEndDate" SET NOT NULL;
