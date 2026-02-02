import { adminFetcher } from "@/features/admin/utils/adminFetcher";
import type { Progress } from "ky";

type UploadImageResponse = {
  url: string;
};

type UploadImageParams = {
  imageFile: File;
  type: "preview" | "editor";
  signal?: AbortSignal;
  onUploadProgress?: (progress: Progress, chunk: Uint8Array) => void;
};

export function adminUploadImage({
  imageFile,
  type,
  signal,
  onUploadProgress,
}: UploadImageParams) {
  const formData = new FormData();
  formData.append("file", imageFile);
  formData.append("type", type);

  return adminFetcher
    .post<UploadImageResponse>("v1/upload", {
      body: formData,
      timeout: 3 * 60_000,
      signal,
      onUploadProgress,
    })
    .json();
}
