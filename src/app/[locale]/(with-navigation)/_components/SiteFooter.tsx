import BlueskySvg from "@/components/icons/BlueskySvg";
import FacebookSvg from "@/components/icons/FacebookSvg";
import InstagramSvg from "@/components/icons/InstagramSvg";
import LinkedinSvg from "@/components/icons/LinkedinSvg";
import ThreadsSvg from "@/components/icons/ThreadsSvg";
import XSvg from "@/components/icons/XSvg";
import { Logo } from "@/components/ui/Logo";
import { Link } from "@/components/ui/link";
import { CONTACT_INFO } from "@/constants";
import { getTranslations } from "next-intl/server";

const socialLinks = [
  {
    label: "Instagram",
    href: CONTACT_INFO.instagram,
    icon: InstagramSvg,
  },
  {
    label: "Facebook",
    href: CONTACT_INFO.facebook,
    icon: FacebookSvg,
  },
  {
    label: "Bluesky",
    href: CONTACT_INFO.bluesky,
    icon: BlueskySvg,
  },
  {
    label: "X",
    href: CONTACT_INFO.x,
    icon: XSvg,
  },
  {
    label: "LinkedIn",
    href: CONTACT_INFO.linkedin,
    icon: LinkedinSvg,
  },
  {
    label: "Threads",
    href: CONTACT_INFO.threads,
    icon: ThreadsSvg,
  },
];

export default async function SiteFooter() {
  const currentYear = new Date().getFullYear();
  const t = await getTranslations("components.footer");

  return (
    <footer className="relative z-10 border-t border-t-border/50 bg-muted py-8 sm:py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:gap-8 sm:px-6 lg:flex-row">
        <Link href="/" variant="ghost">
          <Logo size="sm" />
        </Link>

        <div className="order-last flex flex-col items-center gap-2 md:order-0">
          <p className="text-center text-sm">
            {t(`copyright`, { year: String(currentYear) })}
          </p>

          <div className="flex items-center gap-4 text-xs">
            <Link variant="defaultGhost" href="/terms">
              {t(`terms`)}
            </Link>
            <span>{"·"}</span>
            <Link variant="defaultGhost" href="/policy">
              {t(`policy`)}
            </Link>
          </div>
        </div>

        <nav className="flex items-center gap-4">
          {socialLinks.map(({ href, label, icon: Icon }) => (
            <Link
              href={href}
              key={href}
              target="_blank"
              variant="defaultGhost"
              className="mx-0 px-0"
            >
              <span className="sr-only">{label}</span>
              <Icon className="size-6" />
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
