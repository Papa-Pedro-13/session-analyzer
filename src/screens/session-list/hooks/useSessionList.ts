import { useInfiniteQuery } from '@tanstack/react-query';
import { fetchSessionList } from '@/shared/api/session.api';

const LIMIT = 50;

export const useSessionList = () => {
  return useInfiniteQuery({
    queryKey: ['sessions'],
    queryFn: ({ pageParam = 1 }) => fetchSessionList(pageParam, LIMIT),
    initialPageParam: 1,
    getNextPageParam: (lastPage, pages) => {
      if (!lastPage || lastPage.length < LIMIT) {
        return undefined;
      }
      return pages.length + 1;
    },
    staleTime: 1000 * 30,
  });
};
