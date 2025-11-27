export type VideoPreset = "veryLow" | "low" | "medium" | "high";

export type VideoInfo = {
  path: string;
  durationMs: number;
  sizeBytes: number;
  width?: number;
  height?: number;
  videoCodec?: string | null;
  audioCodec?: string | null;
};

export type TrimVideoOptions = {
  input: string;
  output?: string;
  startMs: number;
  endMs: number;
};

export type ThumbnailOptions = {
  input: string;
  atMs: number;
  width?: number;
  height?: number;
};

export type ThumbnailStripOptions = {
  input: string;
  count: number;
  width?: number;
  height?: number;
};

export type TranscodeVideoOptions = {
  input: string;
  output?: string;
  preset?: VideoPreset;
  targetWidth?: number;
  targetHeight?: number;
  targetBitrate?: number;
};

export type ProgressCallback = (progress: number) => void;

type ProgressEvent = {
  operation: "trim" | "transcode";
  progress: number;
};

export type NativeVideoToolkitEvents = {
  onProgress: (event: ProgressEvent) => void;
};
