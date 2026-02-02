import { AmbientBackground } from "@/components/ui/AmbientBackground";
import { validateAndSetLocale } from "@/i18n/utils/validateLocale";

import CTASection from "./_components/CTASection";
import DimensionsSection from "./_components/DimensionsSection";
import FeaturesSection from "./_components/FeaturesSection";
import HeroSection from "./_components/HeroSection";
import HowItWorksSection from "./_components/HowItWorksSection";

export default async function Page({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  validateAndSetLocale(locale);

  return (
    <>
      <AmbientBackground />
      <HeroSection />
      <DimensionsSection />
      <HowItWorksSection />
      <FeaturesSection />
      <CTASection />
    </>
  );
}
