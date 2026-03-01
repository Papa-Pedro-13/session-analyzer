import React, { useMemo } from 'react';
import { FlashList } from '@shopify/flash-list';
import { TimelineEvent } from '../model/event.types';
import { TimelineItem } from './TimelineItem';

interface Props {
  events: TimelineEvent[];
  enabledCategories: string[];
}

export const Timeline = ({ events, enabledCategories }: Props) => {
  const filtered = useMemo(
    () => events.filter(e => enabledCategories.includes(e.category)),
    [events, enabledCategories],
  );

  return (
    <FlashList<TimelineEvent>
      data={filtered}
      estimatedItemSize={80}
      keyExtractor={item => item.id}
      renderItem={({ item }) => <TimelineItem event={item} />}
    />
  );
};
