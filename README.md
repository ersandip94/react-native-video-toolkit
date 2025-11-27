<div align="center">
  <h1>🎬 Native Video Toolkit</h1>
  <p>
    Cross-platform (iOS + Android) native video utilities for Expo & React Native<br/>
    Built with Swift + Kotlin + Expo Modules
  </p>
</div>

---

## 📹 Demo

### Video Demonstration

<!-- Option 1: Upload demo.mov to GitHub by dragging into an issue/PR, then use the asset URL -->
https://raw.githubusercontent.com/ersandip94/react-native-video-toolkit/demo.mov

<!-- Option 2: After committing demo.mov to the repo, use raw GitHub URL -->
<!-- Replace USERNAME, REPO-NAME, and BRANCH with your actual values -->
<!-- https://raw.githubusercontent.com/USERNAME/REPO-NAME/BRANCH/demo.mov -->

<!-- Option 3: HTML video tag (GitHub supports this in README) -->
<!-- 
<video width="100%" controls>
  <source src="demo.mov" type="video/quicktime">
  Your browser does not support the video tag.
</video>
-->

## 🚀 Features

| Feature                           | iOS |                 Android                  |
| --------------------------------- | :-: | :--------------------------------------: |
| Record video                      | ✅  |                    ✅                    |
| Trim video                        | ✅  | ⚠️ Basic segment trim (no re-encode yet) |
| Transcode video (quality presets) | ✅  | ⚠️ Basic copy/scale (full FFmpeg coming) |
| Generate single thumbnail         | ✅  |                    ✅                    |
| Generate thumbnail strip          | ✅  |              ⚠️ Coming soon              |
| Extract detailed metadata         | ✅  |      ⚠️ Partial via MediaExtractor       |

> ⚡ Goal: Full FFmpeg transcoder with progress + cancel + scrub UI.

---

## 🏗 Tech Stack

- 🛠 **Expo Modules** (Native Swift/Kotlin bindings)
- 📱 **React Native + TypeScript**
- 🎥 **AVFoundation (iOS)**
- 🎞 **MediaCodec / MediaExtractor / MediaMuxer (Android)**
- 🎬 **expo-av** for video playback in demo
- 📹 **expo-image-picker** for video recording and selection
- 🔍 **ESLint** for code linting
- 💅 **Prettier** for code formatting
- 📘 **TypeScript** for type safety

---

## 📁 Folder Structure

```
react-native-video-toolkit-sample/
├── modules/
│   └── native-video-toolkit/          # Expo native module
│       ├── android/                   # Android implementation (Kotlin)
│       ├── ios/                       # iOS implementation (Swift)
│       ├── src/                       # TypeScript bindings & types
│       └── index.ts                   # Module exports
├── src/
│   ├── App.tsx                        # Sample app demonstrating the module
│   └── utils/                         # Utility functions
├── android/                            # Android app configuration
├── ios/                                # iOS app configuration
└── package.json
```

---

## 📦 Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd react-native-video-toolkit-sample
   ```

2. **Install dependencies**

   ```bash
   yarn install
   # or
   npm install
   ```

3. **Install iOS pods** (iOS only)
   ```bash
   cd ios && pod install && cd ..
   ```

---

## 🚦 Getting Started

### Running the Sample App

**iOS:**

```bash
yarn ios
# or
npm run ios
```

**Android:**

```bash
yarn android
# or
npm run android
```

**Web:**

```bash
yarn web
# or
npm run web
```

---

## 💻 Usage

The sample app (`src/App.tsx`) demonstrates how to use the Native Video Toolkit module:

### Import the module

```typescript
import {
  trimVideoAsync,
  transcodeVideoAsync,
  generateThumbnailAsync,
  generateThumbnailStripAsync,
  type VideoInfo,
} from "@/modules/native-video-toolkit";
import * as ImagePicker from "expo-image-picker";
```

### Record Video

Record a new video using the device camera:

```typescript
// Request camera permissions
const { status } = await ImagePicker.requestCameraPermissionsAsync();
if (status !== "granted") {
  alert("Camera permission is required!");
  return;
}

// Launch camera to record video
const result = await ImagePicker.launchCameraAsync({
  mediaTypes: ImagePicker.MediaTypeOptions.Videos,
  allowsEditing: true,
  quality: 1,
  videoMaxDuration: 60, // Maximum duration in seconds
});

if (!result.canceled && result.assets[0]) {
  const videoUri = result.assets[0].uri;
  // Use the recorded video URI with the native video toolkit
}
```

### Pick Video from Library

Select an existing video from the device library:

```typescript
// Request media library permissions
const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
if (status !== "granted") {
  alert("Media library permission is required!");
  return;
}

// Launch image picker for videos
const result = await ImagePicker.launchImageLibraryAsync({
  mediaTypes: ImagePicker.MediaTypeOptions.Videos,
  allowsMultipleSelection: false,
  quality: 1,
});

if (!result.canceled && result.assets[0]) {
  const videoUri = result.assets[0].uri;
  // Use the selected video URI with the native video toolkit
}
```

### Trim Video

```typescript
const result = await trimVideoAsync({
  input: videoUri,
  startMs: 1000,
  endMs: 5000,
});
```

### Transcode Video

```typescript
const result = await transcodeVideoAsync({
  input: videoUri,
  preset: "high",
  targetWidth: 1920,
  targetHeight: 1080,
});
```

### Generate Thumbnail

```typescript
const thumbnailUri = await generateThumbnailAsync({
  input: videoUri,
  atMs: 2000,
  width: 320,
  height: 240,
});
```

### Generate Thumbnail Strip

```typescript
const thumbnails = await generateThumbnailStripAsync({
  input: videoUri,
  count: 10,
  width: 160,
  height: 120,
});
```

---

## 🔧 Module Development

This project includes a custom Expo native module (`modules/native-video-toolkit`) that demonstrates:

- **iOS Implementation**: Swift-based video processing using AVFoundation
- **Android Implementation**: Kotlin-based video processing using MediaCodec/MediaExtractor
- **TypeScript Bindings**: Type-safe API for React Native

### Module Structure

- `modules/native-video-toolkit/android/` - Android native code (Kotlin)
- `modules/native-video-toolkit/ios/` - iOS native code (Swift)
- `modules/native-video-toolkit/src/` - TypeScript definitions and bindings

---

## 📝 Permissions

The app requires the following permissions for video recording, selection, and processing:

### iOS

The following permissions are configured in `app.json`:

- `NSPhotoLibraryUsageDescription` - Access to photo library for selecting videos
- `NSCameraUsageDescription` - Access to camera for recording videos
- `NSMicrophoneUsageDescription` - Access to microphone for recording audio with videos

### Android

The app requires the following permissions:

- `READ_EXTERNAL_STORAGE` - Read videos from storage
- `WRITE_EXTERNAL_STORAGE` - Save processed videos
- `READ_MEDIA_VIDEO` - Access video files (Android 13+)
- `READ_MEDIA_IMAGES` - Access image files (Android 13+)
- `CAMERA` - Record videos (automatically requested by expo-image-picker)
- `RECORD_AUDIO` - Record audio with videos (automatically requested by expo-image-picker)

> **Note**: Permissions are automatically requested by `expo-image-picker` when you call `requestCameraPermissionsAsync()` or `requestMediaLibraryPermissionsAsync()`.

---

## 🛠 Development

### Building the Native Module

The native module is automatically linked via Expo's autolinking. To rebuild:

**iOS:**

```bash
cd ios && pod install && cd ..
yarn ios
```

**Android:**

```bash
yarn android
```

### Code Quality Tools

This project uses ESLint, Prettier, and TypeScript for code quality and consistency.

#### Linting

Check for linting errors:

```bash
yarn lint
```

Automatically fix linting errors:

```bash
yarn lint:fix
```

#### Formatting

Format all code files:

```bash
yarn format
```

Check if files are formatted correctly:

```bash
yarn format:check
```

#### Type Checking

Run TypeScript type checking:

```bash
yarn typecheck
```

Run TypeScript type checking in watch mode:

```bash
yarn typecheck:watch
```

#### Pre-commit Workflow

Before committing, it's recommended to run:

```bash
yarn lint:fix && yarn format && yarn typecheck
```

This ensures your code is properly formatted, linted, and type-checked.

---

## 📄 License

This project is private and for demonstration purposes.

---

## 👤 Author

**Sandip** (CodeWithSandip)

---

## 🙏 Acknowledgments

- Built with [Expo](https://expo.dev/)
- Uses [Expo Modules](https://docs.expo.dev/modules/overview/) for native bindings
