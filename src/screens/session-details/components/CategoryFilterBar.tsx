import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { EventCategory } from '../model/event.types';

interface Props {
  enabled: EventCategory[];
  onToggle: (category: EventCategory) => void;
}

const categories: EventCategory[] = [
  'navigation',
  'ui',
  'network',
  'error',
  'console',
  'performance',
  'unknown',
];

export const CategoryFilterBar = ({ enabled, onToggle }: Props) => {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
      {categories.map(cat => {
        const active = enabled.includes(cat);
        return (
          <TouchableOpacity
            key={cat}
            onPress={() => onToggle(cat)}
            style={{
              padding: 8,
              backgroundColor: active ? '#333' : '#ccc',
              margin: 4,
            }}
          >
            <Text style={{ color: active ? '#fff' : '#000' }}>{cat}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};
