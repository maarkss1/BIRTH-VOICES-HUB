import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.mock('../lib/prisma.js', () => ({
  prisma: {
    clientCallResult: {
      upsert: vi.fn(),
      findUnique: vi.fn(),
      findMany: vi.fn(),
      count: vi.fn(),
    },
  },
}));

import { prisma } from '../lib/prisma.js';
import {
  upsertClientCallResult,
  findClientCallResultByCallId,
  listClientCallResultsForTenant,
} from './clientCallResultRepository.js';

beforeEach(() => vi.clearAllMocks());

// Covers .agents/handoffs/onda-1/06-para-01-persistir-resultado-bland.md.
describe('clientCallResultRepository.upsertClientCallResult', () => {
  it('upserts by callId (idempotent on redelivery, no fake tenant association)', async () => {
    vi.mocked(prisma.clientCallResult.upsert).mockResolvedValue({ id: 'row-1' } as any);

    await upsertClientCallResult({ callId: 'call-123', status: 'completed' });

    expect(prisma.clientCallResult.upsert).toHaveBeenCalledWith({
      where: { callId: 'call-123' },
      create: {
        callId: 'call-123',
        tenantId: null,
        leadId: null,
        status: 'completed',
        completed: null,
        callLength: null,
      },
      update: {
        tenantId: null,
        leadId: null,
        status: 'completed',
        completed: null,
        callLength: null,
      },
    });
  });

  it('passes tenantId through when the caller has one (e.g. CLIENT_TENANT_ID), but never invents one', async () => {
    vi.mocked(prisma.clientCallResult.upsert).mockResolvedValue({ id: 'row-2' } as any);

    await upsertClientCallResult({
      callId: 'call-456',
      tenantId: 'tenant-abc',
      leadId: 'lead-1',
      status: 'no-answer',
      completed: false,
      callLength: 12.5,
    });

    const call = vi.mocked(prisma.clientCallResult.upsert).mock.calls[0][0];
    expect(call.where).toEqual({ callId: 'call-456' });
    expect(call.create).toMatchObject({ tenantId: 'tenant-abc', leadId: 'lead-1', callLength: 12.5 });
  });
});

describe('clientCallResultRepository.findClientCallResultByCallId', () => {
  it('looks up by the unique callId', async () => {
    vi.mocked(prisma.clientCallResult.findUnique).mockResolvedValue({ id: 'row-1', callId: 'call-123' } as any);

    const result = await findClientCallResultByCallId('call-123');

    expect(prisma.clientCallResult.findUnique).toHaveBeenCalledWith({ where: { callId: 'call-123' } });
    expect(result).toEqual({ id: 'row-1', callId: 'call-123' });
  });
});

describe('clientCallResultRepository.listClientCallResultsForTenant', () => {
  it('scopes strictly to the given tenantId (never trusts client input, AGENTS.md §15)', async () => {
    vi.mocked(prisma.clientCallResult.findMany).mockResolvedValue([{ id: 'row-1' }] as any);
    vi.mocked(prisma.clientCallResult.count).mockResolvedValue(1);

    const result = await listClientCallResultsForTenant('tenant-abc', { page: 1, pageSize: 20 });

    expect(prisma.clientCallResult.findMany).toHaveBeenCalledWith({
      where: { tenantId: 'tenant-abc' },
      orderBy: { receivedAt: 'desc' },
      skip: 0,
      take: 20,
    });
    expect(prisma.clientCallResult.count).toHaveBeenCalledWith({ where: { tenantId: 'tenant-abc' } });
    expect(result).toEqual({ items: [{ id: 'row-1' }], total: 1 });
  });
});
