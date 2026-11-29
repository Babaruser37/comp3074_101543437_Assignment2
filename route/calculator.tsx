import { useState } from "react";
import {
	Button,
	StyleSheet,
	Text,
	TextInput,
	useColorScheme,
	View,
} from "react-native";

type PayResult = {
	pay: number;
	overtimePay: number;
	tax: number;
	netPay: number;
};

function calcTax(hoursWorked: number, hourlyRate: number, taxRate: number): PayResult {
	const regularHours = Math.min(hoursWorked, 40);
	const overtimeHours = Math.max(hoursWorked - 40, 0);

	const pay = regularHours * hourlyRate;
	const overtimePay = overtimeHours * hourlyRate * 1.5;
	const tax = (pay + overtimePay) * taxRate;
	const netPay = pay + overtimePay - tax;

	return { pay, overtimePay, tax, netPay };
}

export default function CalculatorScreen() {
	const isDarkMode = useColorScheme() === "dark";
	const [hoursWorked, setHoursWorked] = useState("");
	const [hourlyRate, setHourlyRate] = useState("");
	const [taxRate, setTaxRate] = useState("");
	const [result, setResult] = useState<PayResult | null>(null);

	const handleSubmit = () => {
		const hours = parseFloat(hoursWorked);
		const rate = parseFloat(hourlyRate);
		const tax = parseFloat(taxRate) / 100;

		if (Number.isNaN(hours) || Number.isNaN(rate) || Number.isNaN(tax)) {
			setResult(null);
			return;
		}
		setResult(calcTax(hours, rate, tax));
	};

	const textColor = { color: isDarkMode ? "#fff" : "#000" };
	const backgroundColor = { backgroundColor: isDarkMode ? "#121212" : "#F5F5F5" };
	const inputColors = {
		color: isDarkMode ? "#fff" : "#000",
		borderColor: isDarkMode ? "#888" : "gray",
	};

	return (
		<View style={[styles.content, backgroundColor]}>
			<Text style={[styles.title, textColor]}>Pay Calculator</Text>

			<Text style={textColor}>Hours Worked</Text>
			<TextInput
				style={[styles.textInput, inputColors]}
				value={hoursWorked}
				onChangeText={setHoursWorked}
				keyboardType="numeric"
			/>

			<Text style={textColor}>Hourly Rate</Text>
			<TextInput
				style={[styles.textInput, inputColors]}
				value={hourlyRate}
				onChangeText={setHourlyRate}
				keyboardType="numeric"
			/>

			<Text style={textColor}>Tax Rate (%)</Text>
			<TextInput
				style={[styles.textInput, inputColors]}
				value={taxRate}
				onChangeText={setTaxRate}
				keyboardType="numeric"
			/>

			<View style={styles.submit}>
				<Button title="Submit" onPress={handleSubmit} color="#FF9500" />
			</View>

			{result && (
				<View>
					<Text style={textColor}>Regular pay: ${result.pay.toFixed(2)}</Text>
					<Text style={textColor}>Overtime pay: ${result.overtimePay.toFixed(2)}</Text>
					<Text style={textColor}>Tax: ${result.tax.toFixed(2)}</Text>
					<Text style={[styles.net, textColor]}>Net pay: ${result.netPay.toFixed(2)}</Text>
				</View>
			)}

			{/* <View style={styles.submit}>
				<Button title="About" onPress={() => navigation.navigate("About")} />
			</View> */}
		</View>
	);
}

const styles = StyleSheet.create({
	content: {
		flex: 1,
		padding: 24,
		justifyContent: "center",
		alignItems: "center",
	},
	title: {
		fontSize: 28,
		fontWeight: "bold",
		marginBottom: 16,
	},
	textInput: {
		height: 40,
		width: 120,
		borderWidth: 1,
		borderRadius: 6,
		paddingHorizontal: 8,
		marginBottom: 12,
	},
	submit: {
		marginVertical: 10,
	},
	net: {
		fontWeight: "bold",
	},
});