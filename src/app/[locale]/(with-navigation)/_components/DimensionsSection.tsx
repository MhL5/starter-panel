import { LazyLottiePlayer } from "@/components/lottie";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";

type LifeDimensionData = {
  id: string;
  label: string;
  description: string;
  icon: string;
  lottie: string;
  placeholder: string;
  color: {
    bg: string;
    bg_light: string;
    text: string;
    border: string;
    hex: string;
    name: string;
  };
};

const LIFE_DIMENSIONS = [
  {
    id: "physical_health",
    label: "Physical Health",
    description: "Your body, fitness, nutrition, sleep, and vitality",
    icon: "M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z",
    lottie: "/lottie/dimensions/PhysicalHealth.json",
    placeholder: "e.g., Run a half marathon and feel energetic every day",
    color: {
      bg: "bg-rose-500",
      bg_light: "bg-rose-100",
      text: "text-rose-600",
      border: "border-rose-200",
      hex: "#e11d48",
      name: "rose",
    },
  },
  {
    id: "mental_wellbeing",
    label: "Mental & Emotional Wellbeing",
    description: "Emotional balance, mindfulness, and mental clarity",
    icon: "M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z",
    lottie: "/lottie/dimensions/mental_emotional_wellbeing.json",
    placeholder: "e.g., Develop a daily meditation practice and reduce anxiety",
    color: {
      bg: "bg-violet-500",
      bg_light: "bg-violet-100",
      text: "text-violet-600",
      border: "border-violet-200",
      hex: "#7c3aed",
      name: "violet",
    },
  },
  {
    id: "career_craft",
    label: "Career & Craft",
    description: "Your profession, skills, and professional growth",
    icon: "M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 0 0 .75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 0 0-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0 1 12 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 0 1-.673-.38m0 0A2.18 2.18 0 0 1 3 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 0 1 3.413-.387m7.5 0V5.25A2.25 2.25 0 0 0 13.5 3h-3a2.25 2.25 0 0 0-2.25 2.25v.894m7.5 0a48.667 48.667 0 0 0-7.5 0",
    lottie: "/lottie/dimensions/Career&Craft.json",
    placeholder: "e.g., Get promoted to senior level and master new skills",
    color: {
      bg: "bg-blue-500",
      bg_light: "bg-blue-100",
      text: "text-blue-600",
      border: "border-blue-200",
      hex: "#2563eb",
      name: "blue",
    },
  },
  {
    id: "business_ventures",
    label: "Business & Ventures",
    description: "Entrepreneurship, side projects, and ventures",
    icon: "M15.59 14.37a6 6 0 0 1-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 0 0 6.16-12.12A14.98 14.98 0 0 0 9.631 8.41m5.96 5.96a14.926 14.926 0 0 1-5.841 2.58m-.119-8.54a6 6 0 0 0-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 0 0-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 0 1-2.448-2.448 14.9 14.9 0 0 1 .06-.312m-2.24 2.39a4.493 4.493 0 0 0-1.757 4.306 4.493 4.493 0 0 0 4.306-1.758M16.5 9a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z",
    lottie: "/lottie/dimensions/Business&Ventures.json",
    placeholder: "e.g., Launch my SaaS and get 100 paying customers",
    color: {
      bg: "bg-orange-500",
      bg_light: "bg-orange-100",
      text: "text-orange-600",
      border: "border-orange-200",
      hex: "#ea580c",
      name: "orange",
    },
  },
  {
    id: "money_wealth",
    label: "Money & Wealth",
    description: "Financial security, investments, and abundance",
    icon: "M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5Z",
    lottie: "/lottie/dimensions/Money&Wealth.json",
    placeholder: "e.g., Save $50K and start investing in index funds",
    color: {
      bg: "bg-emerald-500",
      bg_light: "bg-emerald-100",
      text: "text-emerald-600",
      border: "border-emerald-200",
      hex: "#059669",
      name: "emerald",
    },
  },
  {
    id: "love_partnership",
    label: "Love & Partnership",
    description: "Romantic relationships and intimate connections",
    icon: "M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z",
    lottie: "/lottie/dimensions/Love&Partnership.json",
    placeholder: "e.g., Deepen connection with my partner through weekly dates",
    color: {
      bg: "bg-pink-500",
      bg_light: "bg-pink-100",
      text: "text-pink-600",
      border: "border-pink-200",
      hex: "#db2777",
      name: "pink",
    },
  },
  {
    id: "family_home",
    label: "Family & Home",
    description: "Family bonds and creating a nurturing home",
    icon: "m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25",
    lottie: "/lottie/dimensions/Family&Home.json",
    placeholder: "e.g., Spend quality time with family every weekend",
    color: {
      bg: "bg-amber-500",
      bg_light: "bg-amber-100",
      text: "text-amber-600",
      border: "border-amber-200",
      hex: "#d97706",
      name: "amber",
    },
  },
  {
    id: "friends_community",
    label: "Friends & Community",
    description: "Friendships, social life, and belonging",
    icon: "M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z",
    lottie: "/lottie/dimensions/Friends&Community.json",
    placeholder: "e.g., Build a circle of 5 close friends I see regularly",
    color: {
      bg: "bg-cyan-500",
      bg_light: "bg-cyan-100",
      text: "text-cyan-600",
      border: "border-cyan-200",
      hex: "#0891b2",
      name: "cyan",
    },
  },
  {
    id: "learning_intellect",
    label: "Learning & Intellect",
    description: "Education, curiosity, and intellectual growth",
    icon: "M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5",
    lottie: "/lottie/dimensions/Learning&Intellect.json",
    placeholder: "e.g., Read 24 books and learn conversational Spanish",
    color: {
      bg: "bg-indigo-500",
      bg_light: "bg-indigo-100",
      text: "text-indigo-600",
      border: "border-indigo-200",
      hex: "#4f46e5",
      name: "indigo",
    },
  },
  {
    id: "spirituality_purpose",
    label: "Spirituality & Purpose",
    description: "Meaning, faith, and connection to something greater",
    icon: "M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z",
    lottie: "/lottie/dimensions/Spirituality&Purpose.json",
    placeholder: "e.g., Find clarity on my life purpose through journaling",
    color: {
      bg: "bg-purple-500",
      bg_light: "bg-purple-100",
      text: "text-purple-600",
      border: "border-purple-200",
      hex: "#9333ea",
      name: "purple",
    },
  },
  {
    id: "service_contribution",
    label: "Service & Contribution",
    description: "Giving back, volunteering, and making impact",
    icon: "M10.05 4.575a1.575 1.575 0 1 0-3.15 0v3m3.15-3v-1.5a1.575 1.575 0 0 1 3.15 0v1.5m-3.15 0 .075 5.925m3.075.75V4.575m0 0a1.575 1.575 0 0 1 3.15 0V15M6.9 7.575a1.575 1.575 0 1 0-3.15 0v8.175a6.75 6.75 0 0 0 6.75 6.75h2.018a5.25 5.25 0 0 0 3.712-1.538l1.732-1.732a5.25 5.25 0 0 0 1.538-3.712l.003-2.024a.668.668 0 0 1 .198-.471 1.575 1.575 0 1 0-2.228-2.228 3.818 3.818 0 0 0-1.12 2.687M6.9 7.575V12m6.27 4.318A4.49 4.49 0 0 1 16.35 15m.002 0h-.002",
    lottie: "/lottie/dimensions/Service&Contribution.json",
    placeholder: "e.g., Volunteer 100 hours and mentor someone",
    color: {
      bg: "bg-teal-500",
      bg_light: "bg-teal-100",
      text: "text-teal-600",
      border: "border-teal-200",
      hex: "#0d9488",
      name: "teal",
    },
  },
  {
    id: "play_recreation",
    label: "Play & Recreation",
    description: "Fun, hobbies, creativity, and leisure",
    icon: "M14.25 6.087c0-.355.186-.676.401-.959.221-.29.349-.634.349-1.003 0-1.036-1.007-1.875-2.25-1.875s-2.25.84-2.25 1.875c0 .369.128.713.349 1.003.215.283.401.604.401.959v0a.64.64 0 0 1-.657.643 48.39 48.39 0 0 1-4.163-.3c.186 1.613.293 3.25.315 4.907a.656.656 0 0 1-.658.663v0c-.355 0-.676-.186-.959-.401a1.647 1.647 0 0 0-1.003-.349c-1.036 0-1.875 1.007-1.875 2.25s.84 2.25 1.875 2.25c.369 0 .713-.128 1.003-.349.283-.215.604-.401.959-.401v0c.31 0 .555.26.532.57a48.039 48.039 0 0 1-.642 5.056c1.518.19 3.058.309 4.616.354a.64.64 0 0 0 .657-.643v0c0-.355-.186-.676-.401-.959a1.647 1.647 0 0 1-.349-1.003c0-1.035 1.008-1.875 2.25-1.875 1.243 0 2.25.84 2.25 1.875 0 .369-.128.713-.349 1.003-.215.283-.4.604-.4.959v0c0 .333.277.599.61.58a48.1 48.1 0 0 0 5.427-.63 48.05 48.05 0 0 0 .582-4.717.532.532 0 0 0-.533-.57v0c-.355 0-.676.186-.959.401-.29.221-.634.349-1.003.349-1.035 0-1.875-1.007-1.875-2.25s.84-2.25 1.875-2.25c.37 0 .713.128 1.003.349.283.215.604.401.96.401v0a.656.656 0 0 0 .658-.663 48.422 48.422 0 0 0-.37-5.36c-1.886.342-3.81.574-5.766.689a.578.578 0 0 1-.61-.58v0Z",
    lottie: "/lottie/dimensions/Play&Recreation.json",
    placeholder: "e.g., Travel to 3 new countries and pick up a creative hobby",
    color: {
      bg: "bg-lime-500",
      bg_light: "bg-lime-100",
      text: "text-lime-600",
      border: "border-lime-200",
      hex: "#65a30d",
      name: "lime",
    },
  },
] as const satisfies LifeDimensionData[];

export default function DimensionsSection() {
  const t = useTranslations("app./.page.dimensionsSection");

  return (
    <section
      id="dimensions"
      className="relative overflow-hidden bg-card py-16 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-12 text-center sm:mb-16 lg:mb-20">
          <h2 className="font-display mb-4 text-3xl font-bold tracking-tight text-foreground sm:mb-6 sm:text-4xl lg:text-5xl">
            {t(`titlePart1`)}{" "}
            {t(`emphasis`) && (
              <span className="font-light italic">{t(`emphasis`)}</span>
            )}{" "}
            <span className="block sm:inline">{t(`titlePart2`)}</span>
          </h2>
          <p className="mx-auto max-w-2xl text-base text-muted-foreground sm:text-lg">
            {t(`description`)}
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {LIFE_DIMENSIONS.map((dimension) => (
            <li
              key={dimension.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-muted p-4 transition-transform duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/10 sm:rounded-3xl sm:p-6 dark:hover:shadow-primary/20"
            >
              <div className="relative z-10">
                <div
                  className={cn(
                    "mb-4 flex h-10 w-10 items-center justify-center rounded-xl transition-transform duration-500 group-hover:scale-110 sm:mb-6 sm:h-12 sm:w-12 sm:rounded-2xl",
                    dimension.color.bg_light,
                    dimension.color.text,
                  )}
                >
                  <svg
                    className="h-5 w-5 sm:h-6 sm:w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d={dimension.icon}
                    />
                  </svg>
                </div>
                <h3 className="mb-1 text-sm font-bold text-foreground transition-colors sm:mb-2 sm:text-base">
                  {t(`items.${dimension.id}.label`)}
                </h3>
                <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {t(`items.${dimension.id}.description`)}
                </p>
              </div>

              {/* Animation Backdrop - Lazy loaded when visible */}
              <div className="pointer-events-none absolute -end-4 -bottom-4 h-20 w-20 opacity-10 grayscale transition-all duration-700 group-hover:scale-125 group-hover:opacity-100 group-hover:grayscale-0 sm:h-24 sm:w-24">
                <LazyLottiePlayer
                  src={dimension.lottie}
                  className="h-full w-full"
                  loadOnVisible={true}
                  loadOnHover={false}
                />
              </div>
            </li>
          ))}
        </ul>

        {t(`closing`) && (
          <p className="mt-12 text-center text-base font-medium text-muted-foreground sm:mt-16 sm:text-lg lg:mt-20">
            {t(`closing`)}
          </p>
        )}
      </div>
    </section>
  );
}
