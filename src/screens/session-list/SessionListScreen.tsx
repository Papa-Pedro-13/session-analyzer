import React, { useMemo, useRef } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { useAppSelector, useAppDispatch } from '@/app/store';
import { setScrollOffset } from '@/entities/session/model/session.slice';
import { useSessionList } from './hooks/useSessionList';
import { SessionCard } from './components/SessionCard';
import { SessionModel } from '@/shared/types/session.types';
import { selectProcessedSessions } from './selectors';

export const SessionListScreen = () => {
  const dispatch = useAppDispatch();
  const { data, fetchNextPage, hasNextPage, isLoading } = useSessionList();

  const state = useAppSelector(s => s);

  const allSessions = useMemo(() => {
    return data?.pages.flat() ?? [];
  }, [data]);

  const sessions = selectProcessedSessions(allSessions, state);

  const listRef = useRef<FlashList<SessionModel>>(null);

  if (isLoading) {
    return <ActivityIndicator />;
  }

  return (
    <View style={{ flex: 1 }}>
      <FlashList
        ref={listRef}
        data={sessions}
        estimatedItemSize={120}
        keyExtractor={item => item.id}
        onEndReached={() => {
          if (hasNextPage) fetchNextPage();
        }}
        onScroll={e => dispatch(setScrollOffset(e.nativeEvent.contentOffset.y))}
        renderItem={({ item }) => (
          <SessionCard session={item} onPress={() => {}} />
        )}
        ListEmptyComponent={
          <View>
            <ActivityIndicator />
          </View>
        }
      />
    </View>
  );
};
