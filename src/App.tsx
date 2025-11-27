import { StatusBar } from "expo-status-bar";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ActionButtons } from "./components/ActionButtons";
import { ThumbnailStrip } from "./components/ThumbnailStrip";
import { ThumbnailView } from "./components/ThumbnailView";
import { ErrorMessage } from "./components/ui/ErrorMessage";
import { LoadingIndicator } from "./components/ui/LoadingIndicator";
import { VideoInfo } from "./components/VideoInfo";
import { VideoPlayer } from "./components/VideoPlayer";
import { theme } from "./constants/theme";
import { useVideoOperations } from "./hooks/useVideoOperations";

export default function App() {
	const insets = useSafeAreaInsets();
	const {
		videoState,
		currentVideoUri,
		thumbnailUri,
		stripUris,
		isBusy,
		error,
		pickVideo,
		trimVideo,
		transcodeVideo,
		generateThumbnail,
		generateStrip,
		setError,
	} = useVideoOperations();

	const handleTrim = () => {
		trimVideo(1000, 6000);
	};

	const handleTranscode = () => {
		transcodeVideo("low");
	};

	const handleGenerateThumbnail = () => {
		generateThumbnail(2000, 320, 180);
	};

	const handleGenerateStrip = () => {
		generateStrip(10, 160, 90);
	};

	return (
		<>
			<StatusBar style="auto" />
			<View
				style={[
					styles.container,
					{
						paddingTop: insets.top,
						paddingBottom: insets.bottom,
					},
				]}
			>
				<View style={styles.header}>
					<Text style={styles.headerTitle}>🎬 Native Video Toolkit</Text>
					<Text style={styles.headerSubtitle}>Sample App</Text>
				</View>
				<ScrollView
					style={styles.scrollView}
					contentContainerStyle={styles.scrollContent}
					showsVerticalScrollIndicator={false}
					bounces={true}
				>
					<ActionButtons
						hasVideo={!!currentVideoUri}
						isBusy={isBusy}
						onPickVideo={pickVideo}
						onTrim={handleTrim}
						onTranscode={handleTranscode}
						onGenerateThumbnail={handleGenerateThumbnail}
						onGenerateStrip={handleGenerateStrip}
					/>

					{isBusy && <LoadingIndicator />}

					{error && (
						<ErrorMessage message={error} onDismiss={() => setError(null)} />
					)}

					{currentVideoUri && <VideoPlayer uri={currentVideoUri} />}

					{videoState.info && <VideoInfo info={videoState.info} />}

					{thumbnailUri && <ThumbnailView uri={thumbnailUri} />}

					{stripUris.length > 0 && <ThumbnailStrip uris={stripUris} />}
				</ScrollView>
			</View>
		</>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: theme.colors.backgroundSecondary,
	},
	header: {
		backgroundColor: theme.colors.surface,
		paddingVertical: theme.spacing.md,
		paddingHorizontal: theme.spacing.lg,
		borderBottomWidth: 1,
		borderBottomColor: theme.colors.border,
		...theme.shadows.sm,
	},
	headerTitle: {
		...theme.typography.h1,
		color: theme.colors.text,
		textAlign: "center",
	},
	headerSubtitle: {
		...theme.typography.bodySmall,
		color: theme.colors.textSecondary,
		textAlign: "center",
		marginTop: theme.spacing.xs,
	},
	scrollView: {
		flex: 1,
	},
	scrollContent: {
		padding: theme.spacing.md,
		paddingBottom: theme.spacing.xxl,
	},
});
