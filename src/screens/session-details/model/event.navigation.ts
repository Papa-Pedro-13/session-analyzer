import { TimelineEvent } from './event.types';

export const buildEventIndex = (events: TimelineEvent[]) => {
  const errors: number[] = [];
  const failedRequests: number[] = [];
  const pending: number[] = [];

  events.forEach((event, index) => {
    if (event.category === 'error') {
      errors.push(index);
    }

    if (event.type === 'net.error') {
      failedRequests.push(index);
    }

    if (event.isPending) {
      pending.push(index);
    }
  });

  return {
    errors,
    failedRequests,
    pending,
  };
};
