import React from "react";
import { View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "./src/screens/LoginScreen";
import RegisterScreen from "./src/screens/RegisterScreen";
import HomeScreen from "./src/screens/HomeScreen";
import AddHabitScreen from "./src/screens/AddHabitScreen";
import EditHabitScreen from "./src/screens/EditHabitScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerShown: true,
          headerTransparent: true,                    // makes header see-through
          headerBackground: () => (
            <View style={{ flex: 1, backgroundColor: "#f8e8f8" }} />
          ),
          headerTintColor: "#f8e8f8",                 // back arrow becomes invisible
          headerTitleStyle: {
            color: "#f8e8f8",                         // title becomes invisible
          },
          headerBackVisible: false,                   // hides "Back" text on iOS
          animation: "fade_from_bottom",
        }}
      >
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="AddHabit" component={AddHabitScreen} />
        <Stack.Screen name="EditHabit" component={EditHabitScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}