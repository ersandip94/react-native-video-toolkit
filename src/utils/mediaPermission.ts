import * as ImagePicker from "expo-image-picker";

export type MediaPermissionStatus = "granted" | "denied" | "undetermined";

export async function ensureMediaLibraryPermission(): Promise<MediaPermissionStatus> {
  const { status } = await ImagePicker.getMediaLibraryPermissionsAsync();
  if (status === "granted") return "granted";

  const { status: newStatus } =
    await ImagePicker.requestMediaLibraryPermissionsAsync();

  return newStatus as MediaPermissionStatus;
}
