import { fetcher } from "@/lib/ky";
import type { LaravelPaginatedResource } from "@/types/LaravelPaginatedResourceType";
import type { Locale } from "next-intl";

import type { PostType } from "../types/postTypes";

type GetPostsResponse = LaravelPaginatedResource<{
  id: number;
  title: string;
  slug: string;
  blogkey: string;
  type: PostType;
  excerpt: string;
  content: string;
  lang: string;
  tags: string[];
  preview_image: string;
  is_featured: boolean;
  views: number;
  helpful: number;
  nothelpful: number;
  author_id: number;
  published_at: string;
  created_at: string;
  updated_at: string;
  markdown_path: string;
  related_posts: string[];
  related_posts_by_lang: string[];
  has_related_posts: boolean;
}>;

type GetPostsParams = {
  searchParams?: {
    // Post type: blog or tips
    type: PostType;
    // Filter by Locale
    lang: Locale;
    // Filter by blog key
    blogkey?: string;
    // Number of posts per page
    per_page?: number;
    // Sort order: asc or desc
    order?: "desc" | "asc";
    // Include both blog and tip types
    both: boolean;
    // Return all posts (no pagination)
    all: boolean;
  };
};

export async function getPosts({ searchParams }: GetPostsParams) {
  return fetcher
    .get<GetPostsResponse>("v1/blog/posts", {
      searchParams,
    })
    .json();
}
