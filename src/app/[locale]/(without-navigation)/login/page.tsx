import LoginForm from "@/app/[locale]/(without-navigation)/login/_components/LoginForm";
import { Link } from "@/components/ui/link";
import { CONTACT_SUPPORT_LINK } from "@/constants";
import { redirect } from "@/i18n/navigation";
import { validateAndSetLocale } from "@/i18n/utils/validateLocale";
import { auth } from "@/lib/auth";
import { getTranslations } from "next-intl/server";

import type { Metadata } from "next";

export const metadata: Metadata = {
  robots: {
    follow: false,
    index: false,
  },
};

export default async function Page({
  searchParams,
  params,
}: PageProps<"/[locale]/login">) {
  const { locale } = await params;
  const validatedLocale = validateAndSetLocale(locale);

  const t = await getTranslations("app.login");
  const session = await auth();

  const { callbackUrl = "/", error } = (await searchParams) || {};

  if (session && typeof callbackUrl === "string")
    redirect({ href: callbackUrl, locale: validatedLocale });

  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-muted p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        {error && (
          <div className="flex flex-col gap-2 text-center">
            <p className="font-bold text-destructive">{error}</p>
            <p className="text-sm text-muted-foreground">
              <Link
                href={CONTACT_SUPPORT_LINK("")}
                variant="link"
                target="_blank"
              >
                {t("loginFailedDescription")}
              </Link>
            </p>
          </div>
        )}
        <LoginForm />
      </div>
    </div>
  );
}
