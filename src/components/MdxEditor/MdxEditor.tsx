"use client";

import { adminDeleteImage } from "@/features/upload/services/adminDeleteImageDeleteImage";
import { adminUploadImage } from "@/features/upload/services/adminUploadImage";
import { absoluteUrl } from "@/utils/absoluteUrl";
import {
  BlockTypeSelect,
  BoldItalicUnderlineToggles,
  CodeToggle,
  CreateLink,
  HighlightToggle,
  InsertImage,
  InsertTable,
  InsertThematicBreak,
  ListsToggle,
  MDXEditor,
  type MDXEditorMethods,
  type MDXEditorProps,
  Separator,
  UndoRedo,
  directivesPlugin,
  headingsPlugin,
  imagePlugin,
  linkDialogPlugin,
  linkPlugin,
  listsPlugin,
  markdownShortcutPlugin,
  quotePlugin,
  tablePlugin,
  thematicBreakPlugin,
  toolbarPlugin,
} from "@mdxeditor/editor";
import "@mdxeditor/editor/style.css";
import { useTheme } from "next-themes";
import dynamic from "next/dynamic";
import { type ForwardedRef, useRef } from "react";

import { Skeleton } from "../ui/skeleton";
import {
  YoutubeButton,
  YoutubeDirectiveDescriptor,
} from "./directives/Youtube";
import "./editorTheme.css";

export const MdxEditorDynamic = dynamic(() => import("./MdxEditor"), {
  // Make sure we turn SSR off
  ssr: false,
  loading: () => <Skeleton className="h-24 w-full" />,
});

type MdxEditorProps = {
  editorRef: ForwardedRef<MDXEditorMethods> | null;
} & MDXEditorProps;

export default function MdxEditor({
  editorRef,
  onChange,
  ...props
}: MdxEditorProps) {
  const { resolvedTheme } = useTheme();
  const previousImagesRef = useRef<string[]>([]);

  async function handleChange(
    markdown: string,
    initialMarkdownNormalize: boolean,
  ) {
    const currentImages = extractImageUrls(markdown);
    const previousImages = previousImagesRef.current;

    // Find deleted images
    const deletedImages = previousImages.filter(
      (url) => !currentImages.includes(url),
    );

    if (deletedImages.length > 0)
      // Send delete request to backend
      await Promise.all(
        deletedImages.map(
          async (url) => await adminDeleteImage({ body: { url } }),
        ),
      );

    previousImagesRef.current = currentImages;
    onChange?.(markdown, initialMarkdownNormalize);
  }

  return (
    <MDXEditor
      className={`${resolvedTheme === "dark" ? "dark-theme dark-editor" : ""} rounded-sm border`}
      contentEditableClassName="prose max-w-full px-5 py-2 dark:prose-invert"
      plugins={[
        headingsPlugin(),
        listsPlugin(),
        quotePlugin(),
        thematicBreakPlugin(),
        linkPlugin(),
        linkDialogPlugin({
          linkAutocompleteSuggestions: [
            absoluteUrl("/"),
            absoluteUrl("/blogs"),
            absoluteUrl("/terms"),
            absoluteUrl("/privacy"),
          ],
        }),
        imagePlugin({
          imageUploadHandler: async (imageFile) => {
            return (await adminUploadImage({ imageFile, type: "editor" })).url;
          },
          imageAutocompleteSuggestions: [
            "https://picsum.photos/200/300",
            "https://picsum.photos/200",
          ],
        }),
        tablePlugin(),
        markdownShortcutPlugin(),
        directivesPlugin({
          directiveDescriptors: [YoutubeDirectiveDescriptor],
        }),

        toolbarPlugin({
          toolbarContents: () => (
            <>
              <UndoRedo />

              <Separator />

              <BoldItalicUnderlineToggles />
              <CodeToggle />
              <HighlightToggle />

              <Separator />

              <ListsToggle />

              <Separator />

              <BlockTypeSelect />

              <Separator />

              <CreateLink />
              <InsertImage />

              <Separator />

              <InsertTable />
              <InsertThematicBreak />

              <Separator />

              <YoutubeButton />
            </>
          ),
        }),
      ]}
      {...props}
      onChange={handleChange}
      ref={editorRef}
    />
  );
}

function extractImageUrls(markdown: string): string[] {
  const regex = /!\[.*?\]\((.*?)\)/g;
  const urls: string[] = [];
  let match;
  while ((match = regex.exec(markdown)) !== null) {
    urls.push(match[1]);
  }
  return urls;
}
