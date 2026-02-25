/*
  Warnings:

  - Changed the type of `status` on the `Bet` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- CreateEnum
CREATE TYPE "BetStatus" AS ENUM ('pending', 'won', 'lost', 'push');

-- AlterTable
ALTER TABLE "Bet" DROP COLUMN "status",
ADD COLUMN     "status" "BetStatus" NOT NULL;
