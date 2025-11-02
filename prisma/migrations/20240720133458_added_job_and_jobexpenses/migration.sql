-- CreateEnum
CREATE TYPE "Status" AS ENUM ('ASSIGNMENT', 'CLIENT_OUT_OF_OFFICE', 'ORGANIATION_HOLIDAY', 'NOT_AVAILABLE_FOR_JOB', 'CANCELED', 'COMPLETED');

-- CreateTable
CREATE TABLE "Job" (
    "id" TEXT NOT NULL,
    "clientName" TEXT NOT NULL,
    "clientPhone" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "jobType" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "schedule" TIMESTAMP(3) NOT NULL,
    "address" TEXT NOT NULL,
    "jobstatus" "Status" NOT NULL,
    "userId" TEXT NOT NULL,

    CONSTRAINT "Job_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Team" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "imageUrl" TEXT,
    "userId" TEXT NOT NULL,

    CONSTRAINT "Team_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "InterpreterTeam" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "teamId" TEXT,
    "jobId" TEXT NOT NULL,

    CONSTRAINT "InterpreterTeam_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "JobExpenses" (
    "id" TEXT NOT NULL,
    "jobId" TEXT NOT NULL,
    "clientName" TEXT NOT NULL,
    "startime" TIMESTAMP(3) NOT NULL,
    "endtime" TIMESTAMP(3) NOT NULL,
    "setupHours" DOUBLE PRECISION,
    "drivingMiles" INTEGER,
    "tolls" DOUBLE PRECISION,
    "parking" DOUBLE PRECISION,
    "publicTransit" DOUBLE PRECISION,
    "cab" DOUBLE PRECISION,
    "companyBus" DOUBLE PRECISION,
    "carRentalFuel" DOUBLE PRECISION,
    "airfare" DOUBLE PRECISION,
    "lodging" DOUBLE PRECISION,
    "meals" DOUBLE PRECISION,
    "spcialExpenses" DOUBLE PRECISION,
    "specialExpensesDescription" TEXT,
    "noteToAccountant" TEXT,

    CONSTRAINT "JobExpenses_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "InterpreterTeam_teamId_key" ON "InterpreterTeam"("teamId");

-- CreateIndex
CREATE UNIQUE INDEX "JobExpenses_jobId_key" ON "JobExpenses"("jobId");

-- AddForeignKey
ALTER TABLE "Job" ADD CONSTRAINT "Job_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Team" ADD CONSTRAINT "Team_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "InterpreterTeam" ADD CONSTRAINT "InterpreterTeam_jobId_fkey" FOREIGN KEY ("jobId") REFERENCES "Job"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "InterpreterTeam" ADD CONSTRAINT "InterpreterTeam_teamId_fkey" FOREIGN KEY ("teamId") REFERENCES "Team"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JobExpenses" ADD CONSTRAINT "JobExpenses_jobId_fkey" FOREIGN KEY ("jobId") REFERENCES "Job"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
