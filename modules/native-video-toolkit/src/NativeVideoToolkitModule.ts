import { requireNativeModule } from "expo";
import type {
  ThumbnailOptions,
  ThumbnailStripOptions,
  TranscodeVideoOptions,
  TrimVideoOptions,
  VideoInfo,
} from "./NativeVideoToolkit.types";

type NativeVideoToolkitModule = {
  trimVideoAsync(options: TrimVideoOptions): Promise<VideoInfo>;
  generateThumbnailAsync(options: ThumbnailOptions): Promise<string>;
  generateThumbnailStripAsync(
    options: ThumbnailStripOptions
  ): Promise<string[]>;
  transcodeVideoAsync(options: TranscodeVideoOptions): Promise<VideoInfo>;
};

export default requireNativeModule<NativeVideoToolkitModule>(
  "NativeVideoToolkit"
);
