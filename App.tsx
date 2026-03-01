import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AppProviders } from '@/app/providers/AppProviders';
import { SessionListScreen } from '@/screens/session-list/SessionListScreen';
import { SessionDetailsScreen } from '@/screens/session-details/SessionDetailsScreen';

export type RootStackParamList = {
  SessionList: undefined;
  SessionDetails: { id: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

function RootNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="SessionList"
        component={SessionListScreen}
        options={{ title: 'Sessions' }}
      />
      <Stack.Screen
        name="SessionDetails"
        component={SessionDetailsScreen}
        options={{ title: 'Session Details' }}
      />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <AppProviders>
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </AppProviders>
  );
}
