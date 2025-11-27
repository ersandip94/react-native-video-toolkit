import { StyleSheet, Text, View } from "react-native";
import { theme } from "../../constants/theme";

interface ErrorMessageProps {
	message: string;
	onDismiss?: () => void;
}

export function ErrorMessage({ message }: ErrorMessageProps) {
	if (!message) return null;

	return (
		<View style={styles.container}>
			<Text style={styles.text}>{message}</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		backgroundColor: theme.colors.error + "15",
		borderLeftWidth: 4,
		borderLeftColor: theme.colors.error,
		padding: theme.spacing.md,
		borderRadius: theme.borderRadius.md,
		marginVertical: theme.spacing.sm,
	},
	text: {
		...theme.typography.bodySmall,
		color: theme.colors.error,
	},
});
