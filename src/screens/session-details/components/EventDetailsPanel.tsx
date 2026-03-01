import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';

export const EventDetailsPanel = ({ event }: { event: any }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <View style={{ borderTopWidth: 1, padding: 12 }}>
      <TouchableOpacity onPress={() => setExpanded(v => !v)}>
        <Text>Toggle Raw JSON</Text>
      </TouchableOpacity>

      {expanded && (
        <ScrollView style={{ maxHeight: 200 }}>
          <Text selectable>{JSON.stringify(event, null, 2)}</Text>
        </ScrollView>
      )}
    </View>
  );
};
