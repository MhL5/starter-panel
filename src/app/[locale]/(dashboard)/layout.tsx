import { ThemeToggle } from "@/components/ThemeToggle";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import LocaleSwitcher from "@/features/i18n/components/LocaleSwitcher";
import { validateAndSetLocale } from "@/features/i18n/utils/validateLocale";

import { DashboardSidebar } from "./_components/dashboard-sidebar/DashboardSidebar";

export default async function Layout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  validateAndSetLocale(locale);

  return (
    <SidebarProvider>
      <DashboardSidebar />

      <SidebarInset className="overflow-clip">
        <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center gap-2 bg-background/50 backdrop-blur-2xl">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-me-1" />
            <ThemeToggle />
            <LocaleSwitcher />
          </div>
        </header>
        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-4 p-4 pt-2">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
