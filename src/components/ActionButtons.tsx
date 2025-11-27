import { StyleSheet, Text, View } from "react-native";
import { theme } from "../constants/theme";
import { Button } from "./ui/Button";
import { Card } from "./ui/Card";

interface ActionButtonsProps {
	hasVideo: boolean;
	isBusy: boolean;
	onPickVideo: () => void;
	onTrim: () => void;
	onTranscode: () => void;
	onGenerateThumbnail: () => void;
	onGenerateStrip: () => void;
}

export function ActionButtons({
	hasVideo,
	isBusy,
	onPickVideo,
	onTrim,
	onTranscode,
	onGenerateThumbnail,
	onGenerateStrip,
}: ActionButtonsProps) {
	return (
		<Card elevated style={styles.container}>
			<Text style={styles.title}>Actions</Text>
			<View style={styles.buttonContainer}>
				<Button
					title="📁 Pick Video"
					onPress={onPickVideo}
					disabled={isBusy}
					variant="primary"
					style={styles.button}
				/>
				<Button
					title="✂️ Trim (1s - 6s)"
					onPress={onTrim}
					disabled={!hasVideo || isBusy}
					loading={isBusy}
					variant="outline"
					style={styles.button}
				/>
				<Button
					title="🎬 Transcode (Low)"
					onPress={onTranscode}
					disabled={!hasVideo || isBusy}
					loading={isBusy}
					variant="outline"
					style={styles.button}
				/>
				<Button
					title="🖼️ Generate Thumbnail"
					onPress={onGenerateThumbnail}
					disabled={!hasVideo || isBusy}
					loading={isBusy}
					variant="outline"
					style={styles.button}
				/>
				<Button
					title="🎞️ Generate Strip"
					onPress={onGenerateStrip}
					disabled={!hasVideo || isBusy}
					loading={isBusy}
					variant="outline"
					style={styles.button}
				/>
			</View>
		</Card>
	);
}

const styles = StyleSheet.create({
	container: {
		marginVertical: theme.spacing.md,
	},
	title: {
		...theme.typography.h3,
		color: theme.colors.text,
		marginBottom: theme.spacing.md,
	},
	buttonContainer: {
		gap: theme.spacing.sm,
	},
	button: {
		width: "100%",
	},
});
