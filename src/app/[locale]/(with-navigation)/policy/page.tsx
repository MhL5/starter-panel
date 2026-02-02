import { LegalDocument } from "@/components/legal/LegalDocument";
import { validateAndSetLocale } from "@/i18n/utils/validateLocale";
import type { Messages } from "next-intl";

export default async function Page({ params }: PageProps<"/[locale]/policy">) {
  const { locale } = await params;
  const validatedLocale = validateAndSetLocale(locale);

  const message = (await import(`~/messages/${validatedLocale}.json`))
    .default as Messages;

  return <LegalDocument content={message.app.policy.content} />;
}
