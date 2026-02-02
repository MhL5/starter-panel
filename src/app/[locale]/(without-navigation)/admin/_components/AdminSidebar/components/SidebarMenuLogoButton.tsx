"use client";

import { Logo } from "@/components/ui/Logo";
import { Link } from "@/components/ui/link";
import { SidebarMenuButton } from "@/components/ui/sidebar";

export default function SidebarMenuLogoButton() {
  return (
    <SidebarMenuButton size="lg" asChild>
      <Link unStyled href="/#body">
        <Logo className="size-4" />
      </Link>
    </SidebarMenuButton>
  );
}
