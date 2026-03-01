import { z } from 'zod';

export const sessionStatsSchema = z.object({
  jsErrors: z.number().catch(0),
  consoleErrors: z.number().catch(0),
  failedRequests: z.number().catch(0),
  pendingRequests: z.number().catch(0),
  p95RequestMs: z.number().catch(0),
  rageClicks: z.number().catch(0),
  deadClicks: z.number().catch(0),
});

export const sessionListItemSchema = z.object({
  id: z.string(),
  startedAt: z.number().catch(0),
  durationMs: z.number().catch(0),
  entryUrl: z.string().catch(''),
  lastRoute: z.string().catch(''),
  eventCount: z.number().catch(0),
  stats: sessionStatsSchema,
  flags: z
    .object({
      corrupted: z.boolean().catch(false),
    })
    .catch({ corrupted: false }),
});

export const sessionListResponseSchema = z.object({
  page: z.number(),
  limit: z.number(),
  total: z.number(),
  items: z.array(sessionListItemSchema),
});

export const sessionEventSchema = z.object({
  eventId: z.string().catch('unknown'),
  ts: z.number().catch(0),
  type: z.string().catch('unknown'),
  data: z.unknown().optional(),
});

export const sessionDetailsSchema = z.object({
  id: z.string(),
  startedAt: z.number(),
  endedAt: z.number().optional(),
  user: z
    .object({
      id: z.string().catch('unknown'),
      locale: z.string().catch('unknown'),
    })
    .catch({ id: 'unknown', locale: 'unknown' }),
  device: z
    .object({
      ua: z.string().catch('unknown'),
      viewport: z.string().catch('unknown'),
      os: z.string().catch('unknown'),
    })
    .catch({ ua: 'unknown', viewport: 'unknown', os: 'unknown' }),
  events: z.array(sessionEventSchema).catch([]),
});
