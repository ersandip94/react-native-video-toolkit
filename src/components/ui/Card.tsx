import type React from "react";
import { StyleSheet, View, type ViewStyle } from "react-native";
import { theme } from "../../constants/theme";

interface CardProps {
	children: React.ReactNode;
	style?: ViewStyle;
	elevated?: boolean;
}

export function Card({ children, style, elevated = false }: CardProps) {
	return (
		<View style={[styles.card, elevated && styles.elevated, style]}>
			{children}
		</View>
	);
}

const styles = StyleSheet.create({
	card: {
		backgroundColor: theme.colors.surface,
		borderRadius: theme.borderRadius.lg,
		padding: theme.spacing.md,
		borderWidth: 1,
		borderColor: theme.colors.border,
	},
	elevated: {
		...theme.shadows.md,
		borderWidth: 0,
	},
});
