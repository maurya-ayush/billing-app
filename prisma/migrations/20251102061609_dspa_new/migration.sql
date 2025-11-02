/*
  Warnings:

  - A unique constraint covering the columns `[jobId]` on the table `InterpreterTeam` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `onSiteEmail` to the `Job` table without a default value. This is not possible if the table is not empty.
  - Added the required column `onSiteName` to the `Job` table without a default value. This is not possible if the table is not empty.
  - Added the required column `onSitePhone` to the `Job` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Job" ADD COLUMN     "onSiteEmail" TEXT NOT NULL,
ADD COLUMN     "onSiteName" TEXT NOT NULL,
ADD COLUMN     "onSitePhone" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "InterpreterTeam_jobId_key" ON "InterpreterTeam"("jobId");
