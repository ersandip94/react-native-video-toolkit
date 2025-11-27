import {
  ActivityIndicator,
  StyleSheet,
  Text,
  type TextStyle,
  TouchableOpacity,
  type ViewStyle,
} from 'react-native';
import { theme } from '../../constants/theme';

interface ButtonProps {
	title: string;
	onPress: () => void;
	disabled?: boolean;
	loading?: boolean;
	variant?: "primary" | "secondary" | "outline";
	style?: ViewStyle;
	textStyle?: TextStyle;
}

export function Button({
	title,
	onPress,
	disabled = false,
	loading = false,
	variant = "primary",
	style,
	textStyle,
}: ButtonProps) {
	const isDisabled = disabled || loading;

	const getButtonStyle = () => {
		if (variant === "outline") {
			return [
				styles.button,
				styles.outlineButton,
				isDisabled && styles.buttonDisabled,
				style,
			];
		}
		if (variant === "secondary") {
			return [
				styles.button,
				styles.secondaryButton,
				isDisabled && styles.buttonDisabled,
				style,
			];
		}
		return [
			styles.button,
			styles.primaryButton,
			isDisabled && styles.buttonDisabled,
			style,
		];
	};

	const getTextStyle = () => {
		if (variant === "outline") {
			return [
				styles.outlineButtonText,
				isDisabled && styles.textDisabled,
				textStyle,
			];
		}
		if (variant === "secondary") {
			return [
				styles.secondaryButtonText,
				isDisabled && styles.textDisabled,
				textStyle,
			];
		}
		return [
			styles.primaryButtonText,
			isDisabled && styles.textDisabled,
			textStyle,
		];
	};

	return (
		<TouchableOpacity
			style={getButtonStyle()}
			onPress={onPress}
			disabled={isDisabled}
			activeOpacity={0.7}
		>
			{loading ? (
				<ActivityIndicator
					color={variant === "outline" ? theme.colors.primary : "#ffffff"}
					size="small"
				/>
			) : (
				<Text style={getTextStyle()}>{title}</Text>
			)}
		</TouchableOpacity>
	);
}

const styles = StyleSheet.create({
	button: {
		paddingVertical: theme.spacing.md,
		paddingHorizontal: theme.spacing.lg,
		borderRadius: theme.borderRadius.md,
		alignItems: "center",
		justifyContent: "center",
		minHeight: 48,
		...theme.shadows.sm,
	},
	primaryButton: {
		backgroundColor: theme.colors.primary,
	},
	secondaryButton: {
		backgroundColor: theme.colors.secondary,
	},
	outlineButton: {
		backgroundColor: "transparent",
		borderWidth: 2,
		borderColor: theme.colors.primary,
	},
	buttonDisabled: {
		opacity: 0.5,
	},
	primaryButtonText: {
		...theme.typography.body,
		fontWeight: "600",
		color: "#ffffff",
	},
	secondaryButtonText: {
		...theme.typography.body,
		fontWeight: "600",
		color: "#ffffff",
	},
	outlineButtonText: {
		...theme.typography.body,
		fontWeight: "600",
		color: theme.colors.primary,
	},
	textDisabled: {
		opacity: 0.7,
	},
});
