// App.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import WelcomeScreen from './src/screens/Welcome';
import Login from './src/screens/Login';
import SignUp from './src/screens/SignUp';
import SetPin from './src/screens/SetPin';
import Dashboard from './src/screens/Dashboard';
import DoubleSecurity from './src/screens/Doublesecurity';
import AddExpense from './src/screens/AddExpense';
import ViewExpenseList from './src/screens/ViewExpenseList';
import Profile from './src/screens/Profile';
import Notification from './src/screens/Notification';
import AddBalance from './src/screens/AddBalance';

const Stack = createNativeStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Welcome">
         <Stack.Screen name="Welcome" component={WelcomeScreen}
          options={{ headerShown: false }}  />
        <Stack.Screen name="Login" component={Login}options={{ headerShown: false }}  />
         <Stack.Screen name="SignUp" component={SignUp}options={{ headerShown: false }}  />
         <Stack.Screen name="SetPin" component={SetPin}options={{ headerShown: false }}  />
         <Stack.Screen name="Profile" component={Profile}options={{ headerShown: false }}  />
         <Stack.Screen name="Notification" component={Notification}options={{ headerShown: false }}  />
         <Stack.Screen name="AddBalance" component={AddBalance}options={{ headerShown: false }}  />
            <Stack.Screen name="Dashboard" component={Dashboard}options={{ headerShown: false }}  />
             <Stack.Screen name="AddExpense" component={AddExpense}options={{ headerShown: false }}  />
              <Stack.Screen name="ViewExpenseList" component={ViewExpenseList}options={{ headerShown: false }}  />
               <Stack.Screen name="Doublesecurity" component={DoubleSecurity}options={{ headerShown: false }}  />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
