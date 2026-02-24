-- CreateTable
CREATE TABLE "BankrollConfig" (
    "id" INTEGER NOT NULL DEFAULT 1,
    "initialBankroll" DOUBLE PRECISION NOT NULL,
    "unitSize" DOUBLE PRECISION NOT NULL,
    "currency" TEXT NOT NULL,

    CONSTRAINT "BankrollConfig_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Bet" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "settledAt" TIMESTAMP(3),
    "sport" TEXT NOT NULL,
    "league" TEXT,
    "event" TEXT NOT NULL,
    "market" TEXT NOT NULL,
    "odds" DOUBLE PRECISION NOT NULL,
    "stake" DOUBLE PRECISION NOT NULL,
    "status" TEXT NOT NULL,
    "profit" DOUBLE PRECISION NOT NULL,
    "notes" TEXT,

    CONSTRAINT "Bet_pkey" PRIMARY KEY ("id")
);
