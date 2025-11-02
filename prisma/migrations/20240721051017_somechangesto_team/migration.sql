/*
  Warnings:

  - You are about to drop the column `teamId` on the `InterpreterTeam` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[userId]` on the table `InterpreterTeam` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[userId]` on the table `Team` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[email]` on the table `Team` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `milesRate` to the `JobExpenses` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "InterpreterTeam" DROP CONSTRAINT "InterpreterTeam_teamId_fkey";

-- DropForeignKey
ALTER TABLE "Team" DROP CONSTRAINT "Team_userId_fkey";

-- DropIndex
DROP INDEX "InterpreterTeam_teamId_key";

-- AlterTable
ALTER TABLE "InterpreterTeam" DROP COLUMN "teamId",
ADD COLUMN     "userId" TEXT;

-- AlterTable
ALTER TABLE "JobExpenses" ADD COLUMN     "milesRate" DOUBLE PRECISION NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "InterpreterTeam_userId_key" ON "InterpreterTeam"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Team_userId_key" ON "Team"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Team_email_key" ON "Team"("email");
