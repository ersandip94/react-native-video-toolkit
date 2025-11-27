import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { theme } from "../constants/theme";
import { Card } from "./ui/Card";

interface ThumbnailStripProps {
	uris: string[];
}

export function ThumbnailStrip({ uris }: ThumbnailStripProps) {
	if (uris.length === 0) return null;

	return (
		<Card elevated style={styles.container}>
			<Text style={styles.title}>Thumbnail Strip ({uris.length} frames)</Text>
			<ScrollView
				horizontal
				showsHorizontalScrollIndicator={false}
				contentContainerStyle={styles.scrollContent}
			>
				{uris.map((uri, index) => (
					<View key={uri} style={styles.thumbnailWrapper}>
						<Image
							source={{ uri }}
							style={styles.thumbnail}
							resizeMode="cover"
						/>
						<Text style={styles.index}>{index + 1}</Text>
					</View>
				))}
			</ScrollView>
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
	scrollContent: {
		paddingRight: theme.spacing.md,
	},
	thumbnailWrapper: {
		marginRight: theme.spacing.sm,
		position: "relative",
	},
	thumbnail: {
		width: 140,
		height: 80,
		borderRadius: theme.borderRadius.md,
		backgroundColor: theme.colors.borderLight,
	},
	index: {
		...theme.typography.caption,
		position: "absolute",
		top: theme.spacing.xs,
		right: theme.spacing.xs,
		backgroundColor: "rgba(0, 0, 0, 0.6)",
		color: "#ffffff",
		paddingHorizontal: theme.spacing.xs,
		paddingVertical: 2,
		borderRadius: theme.borderRadius.sm,
		fontWeight: "600",
	},
});
