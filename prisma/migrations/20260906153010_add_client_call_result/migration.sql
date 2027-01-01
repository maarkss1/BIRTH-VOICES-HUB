-- CreateTable
CREATE TABLE "ClientCallResult" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT,
    "leadId" TEXT,
    "callId" TEXT NOT NULL,
    "status" TEXT,
    "completed" BOOLEAN,
    "callLength" DOUBLE PRECISION,
    "receivedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ClientCallResult_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ClientCallResult_callId_key" ON "ClientCallResult"("callId");

-- CreateIndex
CREATE INDEX "ClientCallResult_tenantId_idx" ON "ClientCallResult"("tenantId");

-- CreateIndex
CREATE INDEX "ClientCallResult_leadId_idx" ON "ClientCallResult"("leadId");

-- AddForeignKey
ALTER TABLE "ClientCallResult" ADD CONSTRAINT "ClientCallResult_tenantId_fkey" FOREIGN KEY ("tenantId") REFERENCES "Tenant"("id") ON DELETE SET NULL ON UPDATE CASCADE;
