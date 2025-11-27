import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { theme } from "../../constants/theme";

interface LoadingIndicatorProps {
	message?: string;
}

export function LoadingIndicator({
	message = "Processing...",
}: LoadingIndicatorProps) {
	return (
		<View style={styles.container}>
			<ActivityIndicator size="small" color={theme.colors.primary} />
			<Text style={styles.text}>{message}</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "center",
		padding: theme.spacing.md,
		marginVertical: theme.spacing.sm,
	},
	text: {
		...theme.typography.bodySmall,
		color: theme.colors.textSecondary,
		marginLeft: theme.spacing.sm,
	},
});
