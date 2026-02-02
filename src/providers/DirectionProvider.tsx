import { DirectionProvider as DirectionProviderShadcn } from "@/components/ui/direction";
import { useLocale } from "next-intl";
import type { PropsWithChildren } from "react";

export default function DirectionProvider({ children }: PropsWithChildren) {
  const locale = useLocale();
  return (
    <DirectionProviderShadcn dir={locale === "ar" ? "rtl" : "ltr"}>
      {children}
    </DirectionProviderShadcn>
  );
}
