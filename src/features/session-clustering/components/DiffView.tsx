import React from 'react';
import { View, Text } from 'react-native';

export const DiffView = ({
  diff,
}: {
  diff: { left?: string; right?: string }[];
}) => {
  return (
    <View>
      {diff.map((row, index) => (
        <View key={index} style={{ flexDirection: 'row' }}>
          <Text style={{ flex: 1 }}>{row.left ?? '-'}</Text>
          <Text style={{ flex: 1 }}>{row.right ?? '-'}</Text>
        </View>
      ))}
    </View>
  );
};
