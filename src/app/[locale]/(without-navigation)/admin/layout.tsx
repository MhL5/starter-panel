import { ThemeToggle } from "@/components/ThemeToggle";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import LocaleSwitcher from "@/i18n/components/LocaleSwitcher";
import { redirect } from "@/i18n/navigation";
import { validateAndSetLocale } from "@/i18n/utils/validateLocale";
import { auth } from "@/lib/auth";

import { AdminSidebar } from "./_components/AdminSidebar/AdminSidebar";

export default async function Layout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const [currentUser, { locale }] = await Promise.all([auth(), params]);

  const validatedLocale = validateAndSetLocale(locale);

  if (!currentUser)
    return redirect({ href: "/login", locale: validatedLocale });

  return (
    <SidebarProvider>
      <AdminSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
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
