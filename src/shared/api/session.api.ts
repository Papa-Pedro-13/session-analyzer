import { apiClient } from './client';
import { endpoints } from './endpoints';
import {
  sessionListResponseSchema,
  sessionDetailsSchema,
} from '../schemas/session.schemas';
import { calculateSeverity } from '../utils/normalize';
import { SessionModel } from '../types/session.types';

export const fetchSessionList = async (
  page: number,
  limit: number,
): Promise<SessionModel[]> => {
  const response = await apiClient.get(endpoints.sessionList(page, limit));

  const parsed = sessionListResponseSchema.parse(response.data);

  return parsed.items.map(item => {
    const severity = calculateSeverity({
      ...item.stats,
      corrupted: item.flags.corrupted,
    });

    return {
      id: item.id,
      startedAt: item.startedAt,
      durationMs: item.durationMs,
      entryUrl: item.entryUrl,
      lastRoute: item.lastRoute,
      eventCount: item.eventCount,
      stats: item.stats,
      corrupted: item.flags.corrupted,
      severity,
    };
  });
};

export const fetchSessionDetails = async (id: string) => {
  const response = await apiClient.get(endpoints.sessionDetails(id));

  return sessionDetailsSchema.parse(response.data);
};
