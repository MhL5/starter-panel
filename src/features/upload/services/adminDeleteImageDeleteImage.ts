import { adminFetcher } from "@/features/admin/utils/adminFetcher";
import "@/lib/ky";

type DeleteImageResponse = {
  success: boolean;
  message: string;
  file_existed: boolean;
  deleted: boolean;
  path: string;
};

type DeleteImageParams = {
  body: {
    url: string;
  };
};

export function adminDeleteImage({ body }: DeleteImageParams) {
  return adminFetcher.delete<DeleteImageResponse>("v1/upload/delete", {
    json: body,
  });
}
