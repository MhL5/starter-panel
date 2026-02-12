import { notFound } from "next/navigation";

// Defining this page ensures that Next.js displays the locale-specific 404 page;
// without it, users would see the default (root-level) not found page instead of a localized one.
export default function CatchAllPage() {
  notFound();
}
