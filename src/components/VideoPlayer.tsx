import { Video } from "expo-av";
import { StyleSheet, Text, View } from "react-native";
import { theme } from "../constants/theme";
import { Card } from "./ui/Card";

interface VideoPlayerProps {
	uri: string | null;
}

export function VideoPlayer({ uri }: VideoPlayerProps) {
	if (!uri) return null;

	return (
		<Card elevated style={styles.container}>
			<Text style={styles.title}>Video Preview</Text>
			<View style={styles.videoWrapper}>
				<Video source={{ uri }} style={styles.video} useNativeControls />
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
	videoWrapper: {
		borderRadius: theme.borderRadius.md,
		overflow: "hidden",
		backgroundColor: theme.colors.text,
	},
	video: {
		width: "100%",
		height: 240,
	},
});
