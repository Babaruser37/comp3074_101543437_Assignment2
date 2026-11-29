// about.tsx
import { StyleSheet, Text, useColorScheme, View } from "react-native";

export default function AboutScreen() {
	const isDarkMode = useColorScheme() === "dark";

	const textColor = { color: isDarkMode ? "#fff" : "#000" };
	const backgroundColor = { backgroundColor: isDarkMode ? "#121212" : "#F5F5F5" };

	return (
		<View style={[styles.container, backgroundColor]}>
			<Text style={[styles.title, textColor]}>Christian Garica Flores</Text>
			<Text style={textColor}>Student ID: 101543437</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		padding: 24,
	},
	title: {
		fontSize: 24,
		fontWeight: "bold",
		marginBottom: 12,
	},
});