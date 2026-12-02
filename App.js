import { StatusBar } from 'expo-status-bar';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {Ionicons} from '@expo/vector-icons';

import ManageExpense from './screens/ManageExpense';
import RecentExpense from './screens/RecentExpenses';
import AllExpense from './screens/AllExpenses';

import {GlobalStyles} from './constants/styles';

/* the Stack Variable will hold an Object that has access to two
components which are Navigator and screen regisration */
const Stack = createNativeStackNavigator();

/* the BottomTabs Variable will hold an Object that has access to two
components which are Navigator and screen registration   */
const BottomTabs = createBottomTabNavigator();

/* the ExpensesOverview function will return the BottomTabs Navigator */
function ExpensesOverview() {
  return (
    <BottomTabs.Navigator screenOptions={{
      headerStyle: {backgroundColor: GlobalStyles.colors.primary500},
      headerTintColor: 'white',
      tabBarStyle: {backgroundColor: GlobalStyles.colors.primary500},
      tabBarActiveTintColor: GlobalStyles.colors.accent500,
    }}>
      <BottomTabs.Screen 
      name="RecentExpenses" 
      component={RecentExpense} 
      options ={{
        title: 'Recent Expenses',
        tabBarLabel: 'Recent',
        /* the TabBarIcon normally gets a function 
        that returns a jsx element that is rendered as an icon
        color,size are props given to the function by react navigation */
        tabBarIcon: ({color, size}) => <Ionicons name="hourglass" size={size} color={color} />,
      }}
      />
      <BottomTabs.Screen 
      name="AllExpenses" 
      component={AllExpense} 
      options ={{
        title: 'All Expenses',
        tabBarLabel: 'All',
        tabBarIcon: ({color, size}) => <Ionicons name="calendar" size={size} color={color} />,
      }}
      />
    </BottomTabs.Navigator>
  )
}

export default function App() {
  return (
  <>
    <StatusBar style="auto" />
    <NavigationContainer>
      <Stack.Navigator>
        {/* By Default the displayed screen is the first one unless 
        specified otherwise by using the "initialRouteName" prop */}
        <Stack.Screen 
        name="ExpensesOverview" 
        component={ExpensesOverview} 
        options={{headerShown: false}}
        />
        <Stack.Screen name="ManageExpenses" component={ManageExpense} />
      </Stack.Navigator>
    </NavigationContainer>
  </>
  );
}

