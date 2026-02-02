"use client";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Link } from "@/components/ui/link";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import { BookMarkedIcon, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";

const links = [
  {
    titleTKey: "posts",
    url: "/admin/posts",
    icon: BookMarkedIcon,
    items: [
      {
        titleTKey: "newPost",
        url: "/admin/posts/create",
      },
    ],
  },
] as const;

export function NavMain() {
  const t = useTranslations("app.admin.NavMain");

  return (
    <SidebarGroup>
      <SidebarGroupLabel>{t("groupLabel")}</SidebarGroupLabel>
      <SidebarMenu>
        {links.map(({ icon: Icon, items, titleTKey, url }) => {
          const title = t(`links.${titleTKey}`);

          return (
            <Collapsible key={url + titleTKey} asChild>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip={title}>
                  <Link unStyled href={url}>
                    <Icon />
                    <span>{title}</span>
                  </Link>
                </SidebarMenuButton>

                {items?.length ? (
                  <>
                    <CollapsibleTrigger asChild>
                      <SidebarMenuAction className="data-[state=open]:rotate-90">
                        <ChevronRight />
                        <span className="sr-only">{t("toggle")}</span>
                      </SidebarMenuAction>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <SidebarMenuSub>
                        {items?.map(({ titleTKey, url }) => {
                          const title = t(`links.${titleTKey}`);

                          return (
                            <SidebarMenuSubItem key={title}>
                              <SidebarMenuSubButton asChild>
                                <Link unStyled href={url}>
                                  <span>{title}</span>
                                </Link>
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          );
                        })}
                      </SidebarMenuSub>
                    </CollapsibleContent>
                  </>
                ) : null}
              </SidebarMenuItem>
            </Collapsible>
          );
        })}
      </SidebarMenu>
    </SidebarGroup>
  );
}
