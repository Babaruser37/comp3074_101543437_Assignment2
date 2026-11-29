import { useState } from "react";
import {
	Button,
	ScrollView,
	StyleSheet,
	Text,
	TextInput,
	useColorScheme,
	View,
} from "react-native";

type PayResult = {
	pay: number;
	overtimePay: number;
	totalPay: number;
	tax: number;
	netPay: number;
};

export function calculatePay(
	hoursWorked: number,
	hourlyRate: number,
	taxRate: number,
): PayResult {
	const pay = Math.min(hoursWorked, 40) * hourlyRate;
	const overtimeHours = Math.max(hoursWorked - 40, 0);
	const overtimePay = overtimeHours * hourlyRate * 1.5;
	const totalPay = pay + overtimePay;
	const tax = pay * taxRate;
	const netPay = totalPay - tax;

	return { pay, overtimePay, totalPay, tax, netPay };
}

export default function CalculatorScreen() {
	const isDarkMode = useColorScheme() === "dark";
	const [hoursWorked, setHoursWorked] = useState("");
	const [hourlyRate, setHourlyRate] = useState("");
	const [taxRate, setTaxRate] = useState("");
	const [result, setResult] = useState<PayResult | null>(null);
	const [error, setError] = useState("");

	const handleSubmit = () => {
		const hours = Number(hoursWorked);
		const rate = Number(hourlyRate);
		const taxRatePercent = Number(taxRate);

		if (
			hoursWorked.trim() === "" ||
			hourlyRate.trim() === "" ||
			taxRate.trim() === ""
		) {
			setError("Please enter hours worked, hourly rate, and tax rate.");
			setResult(null);
			return;
		}

		if (hours < 0 || rate < 0) {
			setError("Hours worked and hourly rate cannot be negative.");
			setResult(null);
			return;
		}

		if (taxRatePercent < 0 || taxRatePercent > 100) {
			setError("Tax rate must be between 0 and 100.");
			setResult(null);
			return;
		}

		setError("");
		setResult(calculatePay(hours, rate, taxRatePercent / 100));
	};

	const textColor = { color: isDarkMode ? "#fff" : "#000" };
	const backgroundColor = {
		backgroundColor: isDarkMode ? "#121212" : "#F5F5F5",
	};
	const inputColors = {
		color: isDarkMode ? "#fff" : "#000",
		borderColor: isDarkMode ? "#888" : "gray",
	};

	return (
		<ScrollView contentContainerStyle={[styles.content, backgroundColor]}>
			<Text style={[styles.title, textColor]}>Pay Calculator</Text>

			<Text style={textColor}>Hours Worked</Text>
			<TextInput
				style={[styles.textInput, inputColors]}
				value={hoursWorked}
				onChangeText={setHoursWorked}
				keyboardType="decimal-pad"
			/>

			<Text style={textColor}>Hourly Rate</Text>
			<TextInput
				style={[styles.textInput, inputColors]}
				value={hourlyRate}
				onChangeText={setHourlyRate}
				keyboardType="decimal-pad"
			/>

			<Text style={textColor}>Tax Rate (%)</Text>
			<TextInput
				style={[styles.textInput, inputColors]}
				value={taxRate}
				onChangeText={setTaxRate}
				keyboardType="decimal-pad"
			/>

			<View style={styles.submit}>
				<Button title="Submit" onPress={handleSubmit} color="#FF9500" />
			</View>

			{error !== "" && (
				<Text style={styles.error} accessibilityLiveRegion="polite">
					{error}
				</Text>
			)}

			{result && (
				<View style={styles.results}>
					<Text style={textColor}>Pay: ${result.pay.toFixed(2)}</Text>
					<Text style={textColor}>
						Overtime Pay: ${result.overtimePay.toFixed(2)}
					</Text>
					<Text style={textColor}>
						Total Pay: ${result.totalPay.toFixed(2)}
					</Text>
					<Text style={textColor}>Tax: ${result.tax.toFixed(2)}</Text>
					<Text style={[styles.net, textColor]}>
						Net Pay: ${result.netPay.toFixed(2)}
					</Text>
				</View>
			)}
		</ScrollView>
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
	error: {
		color: "#C62828",
		marginBottom: 8,
		textAlign: "center",
	},
	results: {
		marginTop: 4,
		alignItems: "center",
	},
});
