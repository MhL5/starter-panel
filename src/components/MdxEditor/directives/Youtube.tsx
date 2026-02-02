import { DialogDescription, DialogTitle } from "@/components/ui/dialog";
import {
  DialogButton,
  type DirectiveDescriptor,
  insertDirective$,
  usePublisher,
} from "@mdxeditor/editor";
import { Video } from "lucide-react";
import type { LeafDirective } from "mdast-util-directive";

// Directive descriptor for rendering YouTube embeds in the editor
export const YoutubeDirectiveDescriptor: DirectiveDescriptor = {
  name: "youtube",
  testNode(node) {
    return node.name === "youtube";
  },
  attributes: ["id"],
  hasChildren: false,
  Editor: ({ mdastNode }) => {
    const videoId = (mdastNode as LeafDirective).attributes?.id;
    return (
      <div className="my-4 flex justify-center">
        <iframe
          width="100%"
          height="315"
          loading="lazy"
          src={`https://www.youtube.com/embed/${videoId}`}
          title="YouTube video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="rounded-lg"
        />
      </div>
    );
  },
};

// Toolbar button to insert YouTube videos
export function YoutubeButton() {
  const insertDirective = usePublisher(insertDirective$);

  return (
    <DialogButton
      tooltipTitle="Insert Youtube video"
      submitButtonTitle="Insert video"
      dialogInputPlaceholder="Paste the youtube video URL"
      buttonContent={
        <>
          <Video />
          <DialogTitle className="sr-only">
            {"Insert YouTube Video"}
          </DialogTitle>
          <DialogDescription className="sr-only">
            {" Paste a YouTube video URL to embed it into your document."}
          </DialogDescription>
        </>
      }
      onSubmit={(url) => {
        const videoId = new URL(url).searchParams.get("v");
        if (videoId) {
          insertDirective({
            name: "youtube",
            type: "leafDirective",
            attributes: { id: videoId },
            children: [],
          } as LeafDirective);
        } else {
          alert("Invalid YouTube URL");
        }
      }}
    />
  );
}
