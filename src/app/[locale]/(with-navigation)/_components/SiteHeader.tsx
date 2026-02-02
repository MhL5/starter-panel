"use client";

import { ThemeToggle } from "@/components/ThemeToggle";
import { Logo } from "@/components/ui/Logo";
import { Link } from "@/components/ui/link";
import LocaleSwitcher from "@/i18n/components/LocaleSwitcher";
import { useAuth } from "@/providers/AuthProvider";
import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { useWaitList } from "./layout/wait-list-dialog/WaitListContext";

export default function SiteHeader() {
  const { isAuthenticated, isLoading } = useAuth();
  const { open: openWaitList } = useWaitList();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const t = useTranslations("components.header");

  const navLinks = [
    { href: "#dimensions", label: t(`dimensions`) },
    { href: "#how-it-works", label: t(`howItWorks`) },
    { href: "#features", label: t(`features`) },
    { href: "/blogs", label: t(`blog`), isLink: true },
  ];

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const handleMobileNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header className="fixed top-0 z-50 w-full border-b border-border bg-background/70 px-4 py-3 backdrop-blur-xl md:px-6 md:py-4">
        <nav className="mx-auto w-full max-w-7xl">
          <div className="mx-auto flex items-center justify-between">
            <Link href="/" variant="ghost" className="h-11">
              <Logo size="sm" className="h-full" />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden items-center gap-6 lg:flex xl:gap-8">
              {navLinks.map((link) =>
                link.isLink ? (
                  <Link
                    key={link.href}
                    href={link.href}
                    variant="ghost"
                    className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                ) : (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                ),
              )}
            </div>

            {/* Desktop Settings & Auth Section */}
            <div className="hidden items-center gap-3 lg:flex">
              {/* Theme Toggle */}
              <ThemeToggle />

              {/* Locale Switcher */}
              <LocaleSwitcher />

              {!isLoading && isAuthenticated ? (
                /* Authenticated Dashboard Link */
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 font-medium text-white shadow-sm transition-all duration-200 hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200"
                >
                  {t(`dashboard`)}
                </Link>
              ) : (
                /* Guest Actions */
                <>
                  <a
                    href="https://app.AnnualPlan.Ai"
                    className="group inline-flex items-center gap-2 rounded-2xl border border-border bg-card/50 px-6 py-3 font-bold text-foreground shadow-sm backdrop-blur-md transition-all duration-300 hover:border-primary/50 hover:bg-card hover:text-primary"
                  >
                    <svg
                      className="h-5 w-5 transition-transform group-hover:scale-110"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
                      />
                    </svg>
                    {t(`signIn`)}
                  </a>
                  <button
                    onClick={openWaitList}
                    className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-2.5 font-bold text-white shadow-lg shadow-orange-500/25 transition-all duration-200 hover:bg-orange-600 dark:bg-orange-600 dark:hover:bg-orange-500"
                  >
                    {t(`joinWaitlist`)}
                  </button>
                </>
              )}
            </div>

            {/* Mobile Right Section */}
            <div className="flex items-center gap-2 lg:hidden">
              <ThemeToggle />
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card/50 text-foreground transition-all hover:bg-muted"
                aria-label="Toggle mobile menu"
              >
                {isMobileMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>
        </nav>

        {/* Mobile Menu Overlay */}
        <div
          className={`fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
            isMobileMenuOpen ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
          onClick={() => setIsMobileMenuOpen(false)}
        />

        {/* Mobile Menu Drawer */}
        <div
          className={`fixed inset-0 z-50 h-full w-full transform bg-background shadow-2xl transition-transform duration-300 ease-out lg:hidden ${
            isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Mobile Menu Header */}
          <div className="flex items-center justify-between border-b border-border p-4">
            <Link href="/" variant="ghost">
              <Logo size="sm" />
            </Link>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Mobile Menu Content */}
          <div className="flex h-[calc(100%-65px)] flex-col overflow-y-auto">
            {/* Navigation Links */}
            <div className="flex-1 space-y-1 p-4">
              {navLinks.map((link) =>
                link.isLink ? (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={handleMobileNavClick}
                    className="flex items-center rounded-xl px-4 py-3 text-base font-medium text-foreground transition-colors hover:bg-muted"
                  >
                    {link.label}
                  </Link>
                ) : (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={handleMobileNavClick}
                    className="flex items-center rounded-xl px-4 py-3 text-base font-medium text-foreground transition-colors hover:bg-muted"
                  >
                    {link.label}
                  </a>
                ),
              )}
            </div>

            {/* Mobile Menu Footer */}
            <div className="border-t border-border p-4">
              {/* Locale Switcher */}
              <div className="mb-4">
                <LocaleSwitcher />
              </div>

              {/* Auth Buttons */}
              {!isLoading && isAuthenticated ? (
                <Link
                  href="/dashboard"
                  onClick={handleMobileNavClick}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 font-medium text-white shadow-sm transition-all duration-200 hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200"
                >
                  {t(`dashboard`)}
                </Link>
              ) : (
                <div className="space-y-3">
                  <a
                    href="https://app.AnnualPlan.Ai"
                    onClick={handleMobileNavClick}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-card px-5 py-3 font-bold text-foreground transition-all hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
                  >
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
                      />
                    </svg>
                    {t(`signIn`)}
                  </a>
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      // Use setTimeout to ensure modal opens after menu close is processed
                      setTimeout(() => {
                        openWaitList();
                      }, 50);
                    }}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-3 font-bold text-white shadow-lg shadow-orange-500/25 transition-all duration-200 hover:bg-orange-600 dark:bg-orange-600 dark:hover:bg-orange-500"
                  >
                    {t(`joinWaitlist`)}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>
      {/* Takes the height of the header */}
      <div aria-hidden className="h-17.25 md:h-19.25 lg:h-20.75" />
    </>
  );
}
