import { useQuery } from '@tanstack/react-query';
import { fetchSessionDetails } from '@/shared/api/session.api';
import { buildTimeline } from '../model/event.utils';

export const useSessionDetails = (id: string) => {
  return useQuery({
    queryKey: ['session-details', id],
    queryFn: async () => {
      const data = await fetchSessionDetails(id);

      return {
        ...data,
        timeline: buildTimeline(data.events),
      };
    },
    staleTime: 1000 * 60,
  });
};
