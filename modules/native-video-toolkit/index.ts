// Reexport the native module. On web, it will be resolved to NativeVideoToolkitModule.web.ts
// and on native platforms to NativeVideoToolkitModule.ts

import NativeVideoToolkitModule from "./src/NativeVideoToolkitModule";

export * from "./src/NativeVideoToolkit.types";
export { default as NativeVideoToolkit } from "./src/NativeVideoToolkitModule";

export const trimVideoAsync = NativeVideoToolkitModule.trimVideoAsync;
export const generateThumbnailAsync =
  NativeVideoToolkitModule.generateThumbnailAsync;
export const generateThumbnailStripAsync =
  NativeVideoToolkitModule.generateThumbnailStripAsync;
export const transcodeVideoAsync = NativeVideoToolkitModule.transcodeVideoAsync;
