import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { getDirection } from "@/features/i18n/utils/getDirection";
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
  const direction = getDirection(locale);

  return (
    <Sidebar
      variant="inset"
      dir={direction}
      side={direction === "rtl" ? "right" : "left"}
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
  return (
    <NavUser
      user={{
        name: "John Doe",
        email: "john.doe@example.com",
        avatar: "https://github.com/shadcn.png",
      }}
    />
  );
}
