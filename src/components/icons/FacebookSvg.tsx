import type { ComponentProps } from "react";

export default function FacebookSvg(props: ComponentProps<"svg">) {
  return (
    <svg
      fill="currentColor"
      width="32"
      height="32"
      viewBox="0 0 32 32"
      aria-hidden="true"
      {...props}
    >
      <path d="M31.33 16.755C31.33 8.605 24.765 2 16.666 2 8.565 2 2 8.606 2 16.755c0 7.364 5.363 13.468 12.374 14.575V21.02H10.65v-4.265h3.724v-3.25c0-3.699 2.19-5.741 5.54-5.741 1.604 0 3.282.288 3.282.288v3.63h-1.85c-1.821 0-2.39 1.138-2.39 2.305v2.768h4.068l-.65 4.265h-3.417v10.31c7.01-1.107 12.373-7.21 12.373-14.575Z" />
    </svg>
  );
}
