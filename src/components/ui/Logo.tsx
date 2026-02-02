import { cn } from "@/lib/utils";
import type { ComponentProps } from "react";

import Img from "./Img";

type LogoProps = {
  showText?: boolean;
  size?: "sm" | "md" | "lg";
} & ComponentProps<"div">;

const sizes = {
  sm: {
    icon: "w-8 h-8",
    text: "text-lg",
  },
  md: {
    icon: "w-10 h-10",
    text: "text-xl",
  },
  lg: {
    icon: "w-12 h-12",
    text: "text-2xl",
  },
};

export function Logo({
  showText = true,
  size = "md",
  className,
  ...props
}: LogoProps) {
  const sizeStyles = sizes[size];

  return (
    <div
      className={cn("group flex items-center gap-2.5", className)}
      {...props}
    >
      <Img
        src="/AnnualPlanner.svg"
        alt="AnnualPlan.Ai"
        width={40}
        height={40}
        className={cn(
          "transition-transform duration-300 group-hover:scale-105",
          sizeStyles.icon,
        )}
        style={{
          filter:
            "brightness(0) saturate(100%) invert(52%) sepia(78%) saturate(2476%) hue-rotate(360deg) brightness(99%) contrast(97%)",
        }}
      />
      {showText && (
        <span
          className={cn(
            "font-display font-bold tracking-tight text-foreground",
            sizeStyles.text,
          )}
        >
          {"Annualplan"}
          <span className="text-primary">{".ai"}</span>
        </span>
      )}
    </div>
  );
}
