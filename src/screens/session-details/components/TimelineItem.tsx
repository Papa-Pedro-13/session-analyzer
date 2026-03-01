import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { TimelineEvent } from '../model/event.types';

interface Props {
  event: TimelineEvent;
  onPress?: () => void;
}

export const TimelineItem = ({ event, onPress }: Props) => {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      disabled={!onPress}
      style={styles.container}
    >
      <View style={styles.row}>
        <Text style={styles.timestamp}>{event.ts}</Text>

        <Text style={styles.type}>{event.type}</Text>
      </View>

      {event.isPending && <Text style={styles.pending}>Pending Request</Text>}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 12,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  timestamp: {
    fontSize: 12,
    color: '#666',
  },
  type: {
    fontWeight: '500',
  },
  pending: {
    marginTop: 4,
    color: 'orange',
    fontWeight: '600',
  },
});
