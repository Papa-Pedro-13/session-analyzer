import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '@/app/store';
import { SessionModel } from '@/shared/types/session.types';

export const selectFilters = (state: RootState) => state.sessionList.filters;

export const selectSort = (state: RootState) => state.sessionList.sortBy;

export const selectProcessedSessions = (
  sessions: SessionModel[] | undefined,
  state: RootState,
) =>
  createSelector(
    () => sessions,
    selectFilters,
    selectSort,
    (items, filters, sortBy) => {
      if (!items) return [];

      let result = [...items];

      result = result.filter(session => {
        const { stats, corrupted } = session;

        if (filters.jsErrors && stats.jsErrors <= 0) return false;
        if (filters.failedRequests && stats.failedRequests <= 0) return false;
        if (filters.pendingRequests && stats.pendingRequests <= 0) return false;
        if (filters.rageClicks && stats.rageClicks <= 0) return false;
        if (filters.deadClicks && stats.deadClicks <= 0) return false;
        if (filters.corrupted && !corrupted) return false;

        if (filters.urlQuery) {
          const query = filters.urlQuery.toLowerCase();
          if (
            !session.entryUrl.toLowerCase().includes(query) &&
            !session.lastRoute.toLowerCase().includes(query)
          )
            return false;
        }

        return true;
      });

      result.sort((a, b) => {
        if (sortBy === 'startedAt') {
          return b.startedAt - a.startedAt;
        }
        if (sortBy === 'severity') {
          return b.severity - a.severity;
        }
        return 0;
      });

      return result;
    },
  )(state);
