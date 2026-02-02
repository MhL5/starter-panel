import { useTranslations } from "next-intl";

const featureIcons = {
  // Scorecard - checklist/clipboard icon
  scorecard:
    "M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25ZM6.75 12h.008v.008H6.75V12Zm0 3h.008v.008H6.75V15Zm0 3h.008v.008H6.75V18Z",
  // Pulse - activity/chart icon
  pulse:
    "M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0 .5 1.5m-.5-1.5h-9.5m0 0-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6.75",
  // Streaks - flame icon
  streaks:
    "M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.047 8.287 8.287 0 0 0 9 9.601a8.983 8.983 0 0 1 3.361-6.867 8.21 8.21 0 0 0 3 2.48Z M12 18a3.75 3.75 0 0 0 .495-7.468 5.99 5.99 0 0 0-1.925 3.547 5.975 5.975 0 0 1-2.133-1.001A3.75 3.75 0 0 0 12 18Z",
  // AI Coaching - sparkles/brain icon
  aiCoaching:
    "M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z",
  // Crews - users icon
  crews:
    "M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z",
  // Leaderboard - trophy icon
  leaderboard:
    "M16.5 18.75h-9m9 0a3 3 0 0 1 3 3h-15a3 3 0 0 1 3-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 0 1-.982-3.172M9.497 14.25a7.454 7.454 0 0 0 .981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 0 0 7.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 0 0 2.748 1.35m3.044-1.35a6.726 6.726 0 0 1-2.748 1.35m0 0a6.772 6.772 0 0 1-3.044 0",
};

const featureColors = {
  scorecard: "bg-primary/10 text-primary",
  pulse: "bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400",
  streaks:
    "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400",
  aiCoaching:
    "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400",
  crews: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
  leaderboard:
    "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400",
};

function FeatureCard({
  icon,
  color,
  title,
  description,
}: {
  icon: string;
  color: string;
  title: string;
  description: string;
}) {
  return (
    <div className="group rounded-2xl border border-border bg-card p-6 text-start shadow-sm transition-all hover:shadow-xl sm:rounded-[2rem] sm:p-8 lg:rounded-[2.5rem] lg:p-10 dark:hover:shadow-primary/10">
      <div
        className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl transition-transform group-hover:scale-110 sm:mb-6 sm:h-14 sm:w-14 sm:rounded-2xl lg:mb-8 ${color}`}
      >
        <svg
          className="h-6 w-6 sm:h-7 sm:w-7"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
        </svg>
      </div>
      <h3 className="mb-2 font-display text-xl font-bold sm:mb-3 sm:text-2xl lg:mb-4 dark:text-foreground">
        {title}
      </h3>
      <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
        {description}
      </p>
    </div>
  );
}

export default function FeaturesSection() {
  const t = useTranslations("app./.page.featuresSection");

  return (
    <section id="features" className="bg-muted py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
        <h2 className="mb-10 font-display text-3xl font-bold tracking-tight text-foreground sm:mb-16 sm:text-4xl lg:mb-20 lg:text-5xl">
          {t(`title`)}
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          <FeatureCard
            icon={featureIcons.scorecard}
            color={featureColors.scorecard}
            title={t(`scorecard.title`)}
            description={t(`scorecard.description`)}
          />
          <FeatureCard
            icon={featureIcons.pulse}
            color={featureColors.pulse}
            title={t(`pulse.title`)}
            description={t(`pulse.description`)}
          />
          <FeatureCard
            icon={featureIcons.streaks}
            color={featureColors.streaks}
            title={t(`streaks.title`)}
            description={t(`streaks.description`)}
          />
          <FeatureCard
            icon={featureIcons.aiCoaching}
            color={featureColors.aiCoaching}
            title={t(`aiCoaching.title`)}
            description={t(`aiCoaching.description`)}
          />
          <FeatureCard
            icon={featureIcons.crews}
            color={featureColors.crews}
            title={t(`crews.title`)}
            description={t(`crews.description`)}
          />
          <FeatureCard
            icon={featureIcons.leaderboard}
            color={featureColors.leaderboard}
            title={t(`leaderboard.title`)}
            description={t(`leaderboard.description`)}
          />
        </div>
      </div>
    </section>
  );
}
