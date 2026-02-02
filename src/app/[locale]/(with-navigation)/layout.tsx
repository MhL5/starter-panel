import { validateAndSetLocale } from "@/i18n/utils/validateLocale";

import SiteFooter from "./_components/SiteFooter";
import SiteHeader from "./_components/SiteHeader";
import { WaitListProvider } from "./_components/layout/wait-list-dialog/WaitListContext";

export default async function layout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  validateAndSetLocale(locale);

  return (
    <>
      <WaitListProvider>
        <SiteHeader />
        <main className="min-h-[calc(100svh-10rem)]">{children}</main>
        <SiteFooter />
      </WaitListProvider>
    </>
  );
}
