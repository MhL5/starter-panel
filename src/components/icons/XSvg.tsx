import type { ComponentProps } from "react";

export default function XSvg(props: ComponentProps<"svg">) {
  return (
    <svg
      fill="currentColor"
      width="32"
      height="32"
      viewBox="0 0 32 32"
      aria-hidden="true"
      {...props}
    >
      <path d="M23.573 5.075h3.912l-8.546 9.768 10.054 13.291H21.12l-6.165-8.06-7.055 8.06H3.987l9.14-10.447L3.483 5.075h8.072l5.573 7.369 6.445-7.369Zm-1.372 20.718h2.167l-13.991-18.5H8.05l14.15 18.5Z" />
    </svg>
  );
}
