import { StyleSheet, Text, View } from "react-native";
import type { VideoInfo as VideoInfoType } from "../../modules/native-video-toolkit";
import { theme } from "../constants/theme";
import { Card } from "./ui/Card";

interface VideoInfoProps {
	info: VideoInfoType | null;
}

function formatBytes(bytes: number): string {
	if (bytes === 0) return "0 Bytes";
	const k = 1024;
	const sizes = ["Bytes", "KB", "MB", "GB"];
	const i = Math.floor(Math.log(bytes) / Math.log(k));
	return Math.round((bytes / k ** i) * 100) / 100 + " " + sizes[i];
}

function formatDuration(ms: number): string {
	const seconds = Math.floor(ms / 1000);
	const minutes = Math.floor(seconds / 60);
	const hours = Math.floor(minutes / 60);

	if (hours > 0) {
		return `${hours}:${String(minutes % 60).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
	}
	return `${minutes}:${String(seconds % 60).padStart(2, "0")}`;
}

export function VideoInfo({ info }: VideoInfoProps) {
	if (!info) return null;

	return (
		<Card elevated style={styles.container}>
			<Text style={styles.title}>Video Information</Text>
			<View style={styles.infoGrid}>
				<InfoRow label="Duration" value={formatDuration(info.durationMs)} />
				<InfoRow label="Size" value={formatBytes(info.sizeBytes)} />
				{info.width && info.height && (
					<InfoRow
						label="Resolution"
						value={`${info.width} × ${info.height}`}
					/>
				)}
				{info.videoCodec && (
					<InfoRow label="Video Codec" value={info.videoCodec} />
				)}
				{info.audioCodec && (
					<InfoRow label="Audio Codec" value={info.audioCodec} />
				)}
			</View>
		</Card>
	);
}

function InfoRow({ label, value }: { label: string; value: string }) {
	return (
		<View style={styles.infoRow}>
			<Text style={styles.label}>{label}</Text>
			<Text style={styles.value}>{value}</Text>
		</View>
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
	infoGrid: {
		gap: theme.spacing.sm,
	},
	infoRow: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		paddingVertical: theme.spacing.xs,
		borderBottomWidth: 1,
		borderBottomColor: theme.colors.borderLight,
	},
	label: {
		...theme.typography.bodySmall,
		color: theme.colors.textSecondary,
		fontWeight: "500",
	},
	value: {
		...theme.typography.bodySmall,
		color: theme.colors.text,
		fontWeight: "600",
	},
});
