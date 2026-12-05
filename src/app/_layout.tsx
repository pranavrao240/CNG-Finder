import { NavigationBar } from 'expo-navigation-bar';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SystemUI from 'expo-system-ui';
import { useEffect } from 'react';

SystemUI.setBackgroundColorAsync('#05130C').catch(() => {});

export default function RootLayout() {
  useEffect(() => {
    SystemUI.setBackgroundColorAsync('#05130C').catch(() => {});
  }, []);

  return (
    <>
      <StatusBar style="light" />
      <NavigationBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: '#05130C' },
          statusBarTranslucent: true,
          navigationBarTranslucent: true,
          navigationBarColor: 'transparent',
        }}
      />
    </>
  );
}
