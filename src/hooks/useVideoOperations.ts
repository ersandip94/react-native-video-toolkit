import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import {
  generateThumbnailAsync,
  generateThumbnailStripAsync,
  transcodeVideoAsync,
  trimVideoAsync,
  type VideoInfo,
} from "../../modules/native-video-toolkit";
import { ensureMediaLibraryPermission } from "../utils/mediaPermission";

export type SelectedVideoState = {
	originalUri: string | null;
	workingUri: string | null;
	info: VideoInfo | null;
};

export function useVideoOperations() {
	const [videoState, setVideoState] = useState<SelectedVideoState>({
		originalUri: null,
		workingUri: null,
		info: null,
	});

	const [thumbnailUri, setThumbnailUri] = useState<string | null>(null);
	const [stripUris, setStripUris] = useState<string[]>([]);
	const [isBusy, setIsBusy] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const currentVideoUri = videoState.workingUri ?? videoState.originalUri;

	const reset = () => {
		setThumbnailUri(null);
		setStripUris([]);
		setVideoState({ originalUri: null, workingUri: null, info: null });
		setError(null);
	};

	const pickVideo = async () => {
		setError(null);
		setThumbnailUri(null);
		setStripUris([]);
		setVideoState({ originalUri: null, workingUri: null, info: null });

		const perm = await ensureMediaLibraryPermission();
		if (perm !== "granted") {
			setError("Media library permission not granted");
			return;
		}

		const result = await ImagePicker.launchImageLibraryAsync({
			mediaTypes: ImagePicker.MediaTypeOptions.Videos,
			allowsMultipleSelection: false,
			quality: 1,
		});

		if (result.canceled || !result.assets?.[0]?.uri) {
			return;
		}

		const uri = result.assets[0].uri;
		setVideoState({
			originalUri: uri,
			workingUri: null,
			info: null,
		});
	};

	const trimVideo = async (startMs: number, endMs: number) => {
		if (!videoState.originalUri) {
			setError("Pick a video first");
			return;
		}

		setIsBusy(true);
		setError(null);

		try {
			const info = await trimVideoAsync({
				input: videoState.originalUri,
				startMs,
				endMs,
			});

			setVideoState((prev) => ({
				...prev,
				workingUri: info.path,
				info,
			}));
		} catch (e: unknown) {
			console.error(e);
			const errorMessage = e instanceof Error ? e.message : "Trim failed";
			setError(errorMessage);
		} finally {
			setIsBusy(false);
		}
	};

	const transcodeVideo = async (
		preset: "veryLow" | "low" | "medium" | "high",
	) => {
		if (!currentVideoUri) {
			setError("Pick a video first");
			return;
		}

		setIsBusy(true);
		setError(null);

		try {
			const info = await transcodeVideoAsync({
				input: currentVideoUri,
				preset,
			});

			setVideoState((prev) => ({
				...prev,
				workingUri: info.path,
				info,
			}));
		} catch (e: unknown) {
			console.error(e);
			const errorMessage = e instanceof Error ? e.message : "Transcode failed";
			setError(errorMessage);
		} finally {
			setIsBusy(false);
		}
	};

	const generateThumbnail = async (
		atMs: number,
		width?: number,
		height?: number,
	) => {
		if (!currentVideoUri) {
			setError("Pick a video first");
			return;
		}

		setIsBusy(true);
		setError(null);

		try {
			const thumbPath = await generateThumbnailAsync({
				input: currentVideoUri,
				atMs,
				width: width ?? 320,
				height: height ?? 180,
			});

			setThumbnailUri(thumbPath);
		} catch (e: unknown) {
			console.error(e);
			const errorMessage =
				e instanceof Error ? e.message : "Thumbnail generation failed";
			setError(errorMessage);
		} finally {
			setIsBusy(false);
		}
	};

	const generateStrip = async (
		count: number,
		width?: number,
		height?: number,
	) => {
		if (!currentVideoUri) {
			setError("Pick a video first");
			return;
		}

		setIsBusy(true);
		setError(null);

		try {
			const thumbs = await generateThumbnailStripAsync({
				input: currentVideoUri,
				count,
				width: width ?? 160,
				height: height ?? 90,
			});

			setStripUris(thumbs);
		} catch (e: unknown) {
			console.error(e);
			const errorMessage =
				e instanceof Error ? e.message : "Thumbnail strip generation failed";
			setError(errorMessage);
		} finally {
			setIsBusy(false);
		}
	};

	return {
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
		reset,
		setError,
	};
}
