import { Image, StyleSheet, Text, View } from "react-native";
import { theme } from "../constants/theme";
import { Card } from "./ui/Card";

interface ThumbnailViewProps {
	uri: string | null;
}

export function ThumbnailView({ uri }: ThumbnailViewProps) {
	if (!uri) return null;

	return (
		<Card elevated style={styles.container}>
			<Text style={styles.title}>Thumbnail</Text>
			<View style={styles.imageWrapper}>
				<Image source={{ uri }} style={styles.image} resizeMode="cover" />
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
	imageWrapper: {
		borderRadius: theme.borderRadius.md,
		overflow: "hidden",
		backgroundColor: theme.colors.borderLight,
	},
	image: {
		width: "100%",
		height: 200,
	},
});
