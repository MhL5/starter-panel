import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { CONTACT_SUPPORT_LINK } from "@/constants";
import { LifeBuoy, Send } from "lucide-react";
import { getTranslations } from "next-intl/server";
import type { ComponentProps } from "react";

const links = [
  {
    titleTKey: "support",
    url: CONTACT_SUPPORT_LINK("Support \n"),
    icon: LifeBuoy,
  },
  {
    titleTKey: "feedback",
    url: CONTACT_SUPPORT_LINK("Feedback \n"),
    icon: Send,
  },
] as const;

export async function NavSecondary(props: ComponentProps<typeof SidebarGroup>) {
  const t = await getTranslations("app./.components.NavSecondary");

  return (
    <SidebarGroup {...props}>
      <SidebarGroupContent>
        <SidebarMenu>
          {links.map(({ icon: Icon, titleTKey, url }) => (
            <SidebarMenuItem key={titleTKey + url}>
              <SidebarMenuButton asChild size="sm">
                <a href={url} target="_blank">
                  <Icon />
                  <span>{t(titleTKey)}</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
