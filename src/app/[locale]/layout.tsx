import { validateAndSetLocale } from "@/features/i18n/utils/validateLocale";
import Providers from "@/providers/Providers";
import type { Metadata } from "next";
import localFont from "next/font/local";

const notoSans = localFont({
  src: "../../assets/fonts/Noto_Sans/NotoSans-VariableFont_wdth,wght.ttf",
  variable: "--font-sans",
});

const geistSans = localFont({
  src: "../../assets/fonts/Geist/Geist-VariableFont_wght.ttf",
  variable: "--font-geist-sans",
});

const geistMono = localFont({
  src: "../../assets/fonts/Geist_Mono/GeistMono-VariableFont_wght.ttf",
  variable: "--font-geist-mono",
});

const notoSansArabic = localFont({
  src: "../../assets/fonts/Noto_Sans_Arabic/NotoSansArabic-VariableFont_wdth,wght.ttf",
  variable: "--font-arabic",
});

export const metadata: Metadata = {
  title: "AnnualPlan.Ai - Turn Your Goals Into Measurable Plans",
  description:
    "Build a credible execution system in 60 seconds. One sentence to quarterly OKRs, weekly actions, and leading indicators.",
};

export default async function Layout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  const validatedLocale = validateAndSetLocale(locale);

  const isArabic = validatedLocale === "ar";

  const htmlFontVariable = isArabic
    ? notoSansArabic.variable
    : notoSans.variable;
  const bodyFontVariable = isArabic
    ? notoSansArabic.variable
    : `${geistSans.variable} ${geistMono.variable} `;

  return (
    <html
      dir={isArabic ? "rtl" : "ltr"}
      lang={validatedLocale}
      className={htmlFontVariable}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className={`${bodyFontVariable} min-w-87.5 antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
