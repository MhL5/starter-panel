"use client";

import { Link } from "@/components/ui/link";
import { SidebarMenuButton } from "@/components/ui/sidebar";
import { Sparkle } from "lucide-react";

export default function SidebarMenuLogoButton() {
  return (
    <SidebarMenuButton size="lg" asChild>
      <Link unStyled href="/#body">
        <Sparkle className="size-4" /> {"App Name"}
      </Link>
    </SidebarMenuButton>
  );
}
