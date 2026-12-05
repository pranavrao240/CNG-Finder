import { NavigationBar } from 'expo-navigation-bar';
import { Tabs } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SystemUI from 'expo-system-ui';
import { useEffect } from 'react';

import { BottomNavBar } from '@/components/BottomNavBar';

export default function TabsLayout() {
  useEffect(() => {
    SystemUI.setBackgroundColorAsync('#FFFFFF').catch(() => { });
    return () => {
      SystemUI.setBackgroundColorAsync('#05130C').catch(() => { });
    };
  }, []);

  return (
    <>
      <StatusBar style="dark" />
      <NavigationBar style="dark" />
      <Tabs
        backBehavior="history"
        tabBar={(props) => <BottomNavBar {...props} />}
        screenOptions={{
          headerShown: false,
          sceneStyle: { backgroundColor: '#F8FAFC' },
        }}>
        <Tabs.Screen name="home" options={{ title: 'Home' }} />
        <Tabs.Screen name="map" options={{ title: 'Map' }} />
        <Tabs.Screen name="reports" options={{ title: 'Reports' }} />
        <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
        <Tabs.Screen name="station" options={{ title: 'Station' }} />
      </Tabs>
    </>
  );
}
