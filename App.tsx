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
            <Stack.Screen name="Dashboard" component={Dashboard}options={{ headerShown: false }}  />
               <Stack.Screen name="Doublesecurity" component={DoubleSecurity}options={{ headerShown: false }}  />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
