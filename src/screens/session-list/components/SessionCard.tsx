import React from 'react';
import { Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SessionModel } from '@/shared/types/session.types';

interface Props {
  session: SessionModel;
  onPress: () => void;
}

export const SessionCard = ({ session, onPress }: Props) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.card}>
      <Text style={styles.id}>{session.id}</Text>

      <Text>
        Entry: {session.entryUrl} → {session.lastRoute}
      </Text>

      <Text>Duration: {session.durationMs} ms</Text>

      <Text>
        Errors: {session.stats.jsErrors} | Failed:{' '}
        {session.stats.failedRequests}
      </Text>

      <Text style={styles.severity}>
        Severity: {session.severity.toFixed(2)}
      </Text>

      {session.corrupted && <Text style={styles.corrupted}>CORRUPTED</Text>}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderBottomWidth: 1,
  },
  id: {
    fontWeight: 'bold',
  },
  severity: {
    marginTop: 4,
  },
  corrupted: {
    color: 'red',
    fontWeight: 'bold',
  },
});
