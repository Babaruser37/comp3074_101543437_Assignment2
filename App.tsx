import "react-native-gesture-handler";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { NavigationContainer } from "@react-navigation/native";
import React from "react";
import AboutScreen from "./route/about";
import CalculatorScreen from "./route/calculator";

export type RootDrawerParamList = {
	Main: undefined;
	About: undefined;
};

const Drawer = createDrawerNavigator<RootDrawerParamList>();

export default function App() {
	return (
		<NavigationContainer>
			<Drawer.Navigator
				initialRouteName="Main"
				screenOptions={{ headerTitleAlign: "center" }}
			>
				<Drawer.Screen
					name="Main"
					component={CalculatorScreen}
					options={{ title: "Main" }}
				/>
				<Drawer.Screen
					name="About"
					component={AboutScreen}
					options={{ title: "About" }}
				/>
			</Drawer.Navigator>
		</NavigationContainer>
	);
}
