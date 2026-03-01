import { useMemo } from 'react';
import { buildEventIndex } from '../model/event.navigation';
import { TimelineEvent } from '../model/event.types';

export const useEventNavigation = (events: TimelineEvent[]) => {
  const index = useMemo(() => buildEventIndex(events), [events]);

  const getNext = (
    currentIndex: number,
    type: 'error' | 'failed' | 'pending',
  ) => {
    const list =
      type === 'error'
        ? index.errors
        : type === 'failed'
        ? index.failedRequests
        : index.pending;

    return list.find(i => i > currentIndex);
  };

  return { getNext };
};
