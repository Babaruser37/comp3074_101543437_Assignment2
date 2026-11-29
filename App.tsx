import React from "react";
import { Button } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import CalculatorScreen from "./route/calculator";
import AboutScreen from "./route/about";

export type RootStackParamList = {
	Calculate: undefined;
	About: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
	return (
		<NavigationContainer>
			<Stack.Navigator initialRouteName="Calculate">
				<Stack.Screen
					name="Calculate"
					component={CalculatorScreen}
					options={({ navigation }) => ({
						title: "COMP3047 Assignment 2",
						headerRight: () => (
							<Button title="About" onPress={() => navigation.navigate("About")} />
						),
					})}
				/>
				<Stack.Screen
					name="About"
					component={AboutScreen}
					options={{ title: "About" }}
				/>
			</Stack.Navigator>
		</NavigationContainer>
	);
}