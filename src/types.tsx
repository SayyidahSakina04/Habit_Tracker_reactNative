// src/types.ts
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  Home: undefined;
  AddHabit: undefined;
};

export type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
