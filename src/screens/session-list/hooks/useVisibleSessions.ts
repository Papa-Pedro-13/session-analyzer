import { useMemo } from 'react';
import { useAppSelector } from '@/app/store';
import { SessionModel } from '@/shared/types/session.types';

export const useVisibleSessions = (allSessions: SessionModel[]) => {
  const { filters, sortBy } = useAppSelector(s => s.sessionList);

  return useMemo(() => {
    let result = [...allSessions];

    result = result.filter(session => {
      const { stats, corrupted } = session;

      if (filters.jsErrors && stats.jsErrors <= 0) return false;
      if (filters.failedRequests && stats.failedRequests <= 0) return false;
      if (filters.pendingRequests && stats.pendingRequests <= 0) return false;
      if (filters.rageClicks && stats.rageClicks <= 0) return false;
      if (filters.deadClicks && stats.deadClicks <= 0) return false;
      if (filters.corrupted && !corrupted) return false;

      if (filters.urlQuery) {
        const q = filters.urlQuery.toLowerCase();
        if (
          !session.entryUrl.toLowerCase().includes(q) &&
          !session.lastRoute.toLowerCase().includes(q)
        )
          return false;
      }

      return true;
    });

    result.sort((a, b) => {
      if (sortBy === 'severity') {
        return b.severity - a.severity;
      }
      return b.startedAt - a.startedAt;
    });

    return result;
  }, [allSessions, filters, sortBy]);
};
