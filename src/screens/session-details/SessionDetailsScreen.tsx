import React, { useMemo, useRef, useState, useCallback } from 'react';
import { View, ActivityIndicator, Button, Alert } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { useSessionDetails } from './hooks/useSessionDetails';
import { TimelineItem } from './components/TimelineItem';
import { CategoryFilterBar } from './components/CategoryFilterBar';
import { EventDetailsPanel } from './components/EventDetailsPanel';
import { useEventNavigation } from './hooks/useEventNavigation';
import { EventCategory, TimelineEvent } from './model/event.types';
import {
  buildLCSMatrix,
  backtrackDiff,
} from '@/features/session-clustering/model/lcs';
import { DiffView } from '@/features/session-clustering/components/DiffView';

export const SessionDetailsScreen = ({ route }: any) => {
  const { id } = route.params;
  const { data, isLoading } = useSessionDetails(id);

  const listRef = useRef<FlashList<TimelineEvent>>(null);

  const [enabledCategories, setEnabledCategories] = useState<EventCategory[]>([
    'navigation',
    'ui',
    'network',
    'error',
    'console',
    'performance',
    'unknown',
  ]);

  const [selectedEvent, setSelectedEvent] = useState<TimelineEvent | null>(
    null,
  );

  const [showDiff, setShowDiff] = useState(false);

  const filteredEvents = useMemo(
    () => data?.timeline.filter(e => enabledCategories.includes(e.category)),
    [data?.timeline, enabledCategories],
  );

  const { getNext } = useEventNavigation(filteredEvents ?? []);

  const [currentIndex, setCurrentIndex] = useState(0);

  const scrollToIndex = useCallback((index: number) => {
    listRef.current?.scrollToIndex({
      index,
      animated: true,
    });
    setCurrentIndex(index);
  }, []);

  const handleNextError = () => {
    const nextIndex = getNext(currentIndex, 'error');
    if (nextIndex == null) {
      Alert.alert('Больше ошибок нет');
      return;
    }
    scrollToIndex(nextIndex);
  };

  const handleNextFailed = () => {
    const nextIndex = getNext(currentIndex, 'failed');
    if (nextIndex == null) {
      Alert.alert('Больше failed request нет');
      return;
    }
    scrollToIndex(nextIndex);
  };

  const handleNextPending = () => {
    const nextIndex = getNext(currentIndex, 'pending');
    if (nextIndex == null) {
      Alert.alert('Больше pending нет');
      return;
    }
    scrollToIndex(nextIndex);
  };

  // --- CLUSTERING (пример diff текущей сессии с самой похожей) ---
  const currentSequence = useMemo(
    () => data?.timeline.map(e => `${e.category}:${e.type}`),
    [data?.timeline],
  );

  // В реальном использовании сюда передаются
  // последовательности других загруженных сессий
  const mockOtherSequence = currentSequence?.slice(
    0,
    currentSequence.length - 2,
  );

  const diff = useMemo(() => {
    if (!showDiff) return [];
    const dp = buildLCSMatrix(currentSequence ?? [], mockOtherSequence ?? []);
    return backtrackDiff(dp, currentSequence ?? [], mockOtherSequence ?? []);
  }, [showDiff, currentSequence]);

  const toggleCategory = (cat: EventCategory) => {
    setEnabledCategories(prev =>
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat],
    );
  };

  if (isLoading || !data) {
    return <ActivityIndicator />;
  }

  return (
    <View style={{ flex: 1 }}>
      <CategoryFilterBar
        enabled={enabledCategories}
        onToggle={toggleCategory}
      />

      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-around',
        }}
      >
        <Button title="Next Error" onPress={handleNextError} />
        <Button title="Next Failed" onPress={handleNextFailed} />
        <Button title="Next Pending" onPress={handleNextPending} />
        <Button title="Toggle Diff" onPress={() => setShowDiff(v => !v)} />
      </View>

      {showDiff && diff.length > 0 && <DiffView diff={diff} />}

      <FlashList<TimelineEvent>
        ref={listRef}
        data={filteredEvents}
        estimatedItemSize={80}
        keyExtractor={item => item.id}
        renderItem={({ item, index }) => (
          <TimelineItem
            event={item}
            onPress={() => {
              setSelectedEvent(item);
              setCurrentIndex(index);
            }}
          />
        )}
      />

      {selectedEvent && <EventDetailsPanel event={selectedEvent.raw} />}
    </View>
  );
};
