import { LazyLottiePlayer } from "@/components/lottie";
import { useTranslations } from "next-intl";

export default function HowItWorksSection() {
  const t = useTranslations("app./.page.howItWorksSection");

  const steps = [
    {
      number: 1,
      title: t(`step1Title`),
      description: t(`step1Description`),
    },
    {
      number: 2,
      title: t(`step2Title`),
      description: t(`step2Description`),
    },
    {
      number: 3,
      title: t(`step3Title`),
      description: t(`step3Description`),
    },
  ];

  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-slate-900 py-16 text-white sm:py-24 lg:py-32"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(249,115,22,0.05),transparent)]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-center gap-10 sm:gap-16 lg:flex-row lg:gap-20">
          <div className="w-full lg:w-1/2">
            <h2 className="mb-6 font-display text-3xl leading-tight font-bold sm:mb-8 sm:text-4xl lg:text-5xl">
              {/* From vision to in 3 steps.action in 3 steps. */}
              {t(`title`)} {t(`inXSteps`, { value: "3" })}
              {"."}
              <span className="text-primary">{t(`highlight`)}</span>{" "}
              {t("inXSteps", { value: "3" })}
            </h2>

            <div className="space-y-8 sm:space-y-12">
              {steps.map((step) => (
                <div key={step.number} className="group flex gap-4 sm:gap-6">
                  <div className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-white/10 font-display text-lg font-bold text-primary transition-all group-hover:bg-orange-500 group-hover:text-white sm:h-12 sm:w-12 sm:rounded-2xl sm:text-xl">
                    {step.number}
                  </div>
                  <div>
                    <h4 className="mb-1 text-lg font-bold sm:mb-2 sm:text-xl">
                      {step.title}
                    </h4>
                    <p className="text-sm leading-relaxed text-slate-400 sm:text-base">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative w-full lg:w-1/2">
            <div className="relative overflow-hidden rounded-2xl border border-slate-700 bg-slate-800 p-5 shadow-2xl sm:rounded-[2rem] sm:p-6 lg:rounded-[2.5rem] lg:p-8">
              {/* Fake App UI */}
              <div className="mb-4 flex items-center gap-2 sm:mb-6 lg:mb-8">
                <div className="h-2.5 w-2.5 rounded-full bg-slate-700 sm:h-3 sm:w-3" />
                <div className="h-2.5 w-2.5 rounded-full bg-slate-700 sm:h-3 sm:w-3" />
                <div className="h-2.5 w-2.5 rounded-full bg-slate-700 sm:h-3 sm:w-3" />
              </div>

              <div className="space-y-4 text-start sm:space-y-6">
                <div className="rounded-xl border border-slate-600/50 bg-slate-700/50 p-4 sm:rounded-2xl sm:p-6">
                  <div className="mb-1.5 text-[9px] font-bold tracking-widest text-primary uppercase sm:mb-2 sm:text-[10px]">
                    {t(`howItWorksMockup.objective`)}
                  </div>
                  <q className="text-sm leading-relaxed text-slate-200 italic sm:text-base lg:text-lg">
                    {t(`howItWorksMockup.objectiveText`)}
                  </q>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  <div className="rounded-xl border border-slate-600/30 bg-slate-700/30 p-3 sm:rounded-2xl sm:p-4">
                    <div className="mb-1.5 text-[9px] font-bold tracking-widest text-slate-500 uppercase sm:mb-2 sm:text-[10px]">
                      {t(`howItWorksMockup.keyResult`)}
                    </div>
                    <div className="text-xs text-slate-300 sm:text-sm">
                      {t(`howItWorksMockup.keyResultText`)}
                    </div>
                  </div>
                  <div className="rounded-xl border border-slate-600/30 bg-slate-700/30 p-3 sm:rounded-2xl sm:p-4">
                    <div className="mb-1.5 text-[9px] font-bold tracking-widest text-slate-500 uppercase sm:mb-2 sm:text-[10px]">
                      {t(`howItWorksMockup.action`)}
                    </div>
                    <div className="text-xs text-slate-300 sm:text-sm">
                      {t(`howItWorksMockup.actionText`)}
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Animation */}
              <div className="pointer-events-none absolute -end-10 -bottom-10 h-48 w-48 opacity-20">
                <LazyLottiePlayer
                  src="/lottie/12.json"
                  className="h-full w-full"
                />
              </div>
            </div>

            {/* Glow behind the mockup */}
            <div className="gpu-blur absolute -inset-10 -z-10 rounded-[4rem] bg-orange-500/10 blur-[60px]" />
          </div>
        </div>
      </div>
    </section>
  );
}
