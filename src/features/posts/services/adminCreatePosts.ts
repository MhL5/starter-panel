import { adminFetcher } from "@/features/admin/utils/adminFetcher";
import type { Locale } from "next-intl";

import type { PostType } from "../types/postTypes";

type AdminCreatePostsResponse = {
  message: string;
  id: number;
};

type AdminCreatePostsParams = {
  body: {
    // api secret
    rq: string;
    title: string;
    type: PostType;
    slug: string;
    author_id: number;
    excerpt: string;
    content: string;
    // Encoded tags: WyJ0ZXN0IiwiYXBpIiwiYmxvZyJd => ["test","api","blog"]
    tags: string;
    blogkey: string;
    preview_image: string;
    lang: Locale;
  };
};

export function adminCreatePosts({ body }: AdminCreatePostsParams) {
  return adminFetcher
    .post<AdminCreatePostsResponse>("v1/dashboard/posts/add", { json: body })
    .json();
}
