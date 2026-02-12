import { Toaster } from "@/components/ui/sonner";
import { isDev } from "@/utils/checks";
import { NextIntlClientProvider } from "next-intl";
import type { PropsWithChildren } from "react";

import { DirectionProvider } from "./DirectionProvider";
import { TanstackFormDevtoolDynamic } from "./TanstackDevtool";
import { TanstackQueryProvider } from "./TanstackQueryProvider";
import { ThemeProvider } from "./ThemeProvider";

export default function Providers({ children }: PropsWithChildren) {
  return (
    <DirectionProvider>
      <ThemeProvider>
        {isDev() && <TanstackFormDevtoolDynamic />}
        <TanstackQueryProvider>
          <NextIntlClientProvider>{children}</NextIntlClientProvider>
        </TanstackQueryProvider>
        <Toaster richColors closeButton />
      </ThemeProvider>
    </DirectionProvider>
  );
}
