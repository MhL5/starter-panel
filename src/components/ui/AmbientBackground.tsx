"use client";

import { useIsMounted } from "@/hooks/useIsMounted";
import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";

type AmbientBackgroundProps = {
  className?: string;
  variant?: "default" | "dark" | "subtle";
};

// Todo: use css and data-variant attribute to achieve the same effect without javascript
export function AmbientBackground({
  className,
  variant = "default",
}: AmbientBackgroundProps) {
  const { resolvedTheme } = useTheme();
  const isMounted = useIsMounted();

  // Use dark variant when theme is dark, otherwise use the provided variant
  const effectiveVariant =
    isMounted && resolvedTheme === "dark" ? "dark" : variant;

  return (
    <div
      className={cn(
        "gpu-blur pointer-events-none fixed inset-0 overflow-hidden",
        className,
      )}
      aria-hidden="true"
    >
      {effectiveVariant === "default" && (
        <>
          <div className="absolute top-[-10%] left-[-10%] h-[40%] w-[40%] rounded-full bg-orange-200/20 blur-[80px]" />
          <div className="absolute right-[-10%] bottom-[-10%] h-[40%] w-[40%] rounded-full bg-rose-200/20 blur-[80px]" />
        </>
      )}
      {effectiveVariant === "dark" && (
        <>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(249,115,22,0.08),transparent)]" />
          <div className="absolute top-[-10%] left-[-10%] h-[40%] w-[40%] rounded-full bg-orange-500/10 blur-[100px]" />
          <div className="absolute right-[-10%] bottom-[-10%] h-[40%] w-[40%] rounded-full bg-rose-500/10 blur-[100px]" />
        </>
      )}
      {effectiveVariant === "subtle" && (
        <>
          <div className="absolute top-[-10%] left-[-10%] h-[40%] w-[40%] rounded-full bg-orange-200/10 blur-[120px]" />
          <div className="absolute right-[-10%] bottom-[-10%] h-[40%] w-[40%] rounded-full bg-rose-200/10 blur-[120px]" />
        </>
      )}
    </div>
  );
}
