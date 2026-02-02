import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { auth } from "@/lib/auth";
import { getLocale } from "next-intl/server";
import type { ComponentProps } from "react";

import { NavMain } from "./components/NavMain";
import { NavSecondary } from "./components/NavSecondary";
import NavUser from "./components/NavUser";
import SidebarMenuLogoButton from "./components/SidebarMenuLogoButton";

export async function AdminSidebar({
  ...props
}: ComponentProps<typeof Sidebar>) {
  const locale = await getLocale();
  return (
    <Sidebar
      variant="inset"
      side={locale === "ar" ? "right" : "left"}
      {...props}
    >
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuLogoButton />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain />
        <NavSecondary className="mt-auto" />
      </SidebarContent>

      <SidebarFooter>
        <AdminSidebarUser />
      </SidebarFooter>
    </Sidebar>
  );
}

async function AdminSidebarUser() {
  const session = await auth();

  if (!session?.user) return null;

  return (
    <NavUser
      user={{
        name: session.user.name || "",
        email: session.user.email || "",
        avatar: session.user.image || "",
      }}
    />
  );
}
