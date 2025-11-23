import 'react-native-gesture-handler';
import React, { useEffect } from 'react';
import { I18nManager, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Provider as PaperProvider, MD3LightTheme as DefaultTheme } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { CampProvider } from './src/context/CampContext';
import ScheduleScreen from './src/screens/ScheduleScreen';
import TasksScreen from './src/screens/TasksScreen';
import { RoomsScreen, StaffScreen, PlacesScreen, AttendanceScreen } from './src/screens/GenericListScreens';

// Force RTL
try {
  if (!I18nManager.isRTL) {
    I18nManager.allowRTL(true);
    I18nManager.forceRTL(true);
  }
} catch (e) {
  console.log(e);
}

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#1976D2', // Deep Blue
    secondary: '#FFA000', // Amber
  },
};

function MoreStack() {
    return (
        <Stack.Navigator screenOptions={{ headerTitleAlign: 'center' }}>
            <Stack.Screen name="Menu" component={MenuScreen} options={{ title: 'תפריט ניהול' }} />
            <Stack.Screen name="Staff" component={StaffScreen} options={{ title: 'רשימת צוות' }} />
            <Stack.Screen name="Rooms" component={RoomsScreen} options={{ title: 'רשימת חדרים' }} />
            <Stack.Screen name="Places" component={PlacesScreen} options={{ title: 'מקומות ומפעילים' }} />
            <Stack.Screen name="Groups" component={GroupsPlaceholder} options={{ title: 'קבוצות אחריות' }} />
            <Stack.Screen name="Docs" component={DocsPlaceholder} options={{ title: 'מסמכים' }} />
        </Stack.Navigator>
    );
}

// Simple Menu Screen for the "More" tab
import { List } from 'react-native-paper';
function MenuScreen({ navigation }) {
    return (
        <View style={{flex:1, backgroundColor:'#fff'}}>
            <List.Item title="רשימת חדרים" left={props => <List.Icon {...props} icon="bed" />} onPress={() => navigation.navigate('Rooms')} />
            <List.Item title="רשימת צוות" left={props => <List.Icon {...props} icon="account-group" />} onPress={() => navigation.navigate('Staff')} />
            <List.Item title="מקומות ומפעילים" left={props => <List.Icon {...props} icon="map-marker" />} onPress={() => navigation.navigate('Places')} />
            <List.Item title="קבוצות אחריות" left={props => <List.Icon {...props} icon="account-supervisor" />} onPress={() => navigation.navigate('Groups')} />
            <List.Item title="מסמכים ונהלים" left={props => <List.Icon {...props} icon="file-document" />} onPress={() => navigation.navigate('Docs')} />
        </View>
    );
}

function GroupsPlaceholder() { return <View><List.Item title="מודול קבוצות בפיתוח" description="כאן יוצגו קבוצות האחריות" /></View>; }
function DocsPlaceholder() { return <View><List.Item title="תקנון והוראות" /><List.Item title="טופס רפואי" /></View>; }

export default function App() {
  return (
    <SafeAreaProvider>
      <CampProvider>
        <PaperProvider theme={theme}>
          <NavigationContainer>
            <Tab.Navigator
              screenOptions={({ route }) => ({
                headerShown: true,
                headerTitleAlign: 'center',
                tabBarIcon: ({ color, size }) => {
                  let iconName;
                  if (route.name === 'Schedule') iconName = 'calendar-clock';
                  else if (route.name === 'Tasks') iconName = 'clipboard-check';
                  else if (route.name === 'Attendance') iconName = 'account-check';
                  else if (route.name === 'Management') iconName = 'menu';
                  return <MaterialCommunityIcons name={iconName} size={size} color={color} />;
                },
                tabBarLabelStyle: { fontSize: 12, fontWeight: 'bold' }
              })}
            >
              <Tab.Screen name="Schedule" component={ScheduleScreen} options={{ title: 'לו״ז מחנה' }} />
              <Tab.Screen name="Tasks" component={TasksScreen} options={{ title: 'משימות ותקלות' }} />
              <Tab.Screen name="Attendance" component={AttendanceScreen} options={{ title: 'נוכחות' }} />
              <Tab.Screen name="Management" component={MoreStack} options={{ title: 'ניהול', headerShown: false }} />
            </Tab.Navigator>
          </NavigationContainer>
        </PaperProvider>
      </CampProvider>
    </SafeAreaProvider>
  );
}
