"use client";

import { Badge } from "@/components/ui/Badge";
import {
  Activity,
  BrainCircuit,
  CheckCircle2,
  Flame,
  Layout,
  Sparkles,
  Target,
  TrendingUp,
  Zap,
} from "lucide-react";
import { useTranslations } from "next-intl";

import { useWaitList } from "./layout/wait-list-dialog/WaitListContext";

export default function HeroSection() {
  const t = useTranslations("app./.page.heroSection");
  const { open } = useWaitList();

  return (
    <section className="relative z-10 overflow-hidden px-6 pt-6 pb-12 sm:pt-24 sm:pb-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-6 text-center lg:grid-cols-2 lg:gap-12 lg:text-start">
          <div className="mx-auto max-w-2xl lg:mx-0">
            {/* Badge */}
            <Badge variant="orange" pulse className="mb-4 lg:mb-8">
              {t(`badge`)}
            </Badge>

            <h1 className="mb-4 font-display text-4xl leading-[1.05] font-bold tracking-tight text-foreground sm:text-6xl lg:mb-8 xl:text-7xl">
              {t(`h1Part1`)}{" "}
              <span className="bg-linear-to-r from-orange-600 to-rose-500 bg-clip-text text-transparent dark:from-orange-400 dark:to-rose-400">
                {t(`highlight`)}
              </span>{" "}
              {t(`h1Part2`)}
            </h1>

            <p className="mb-6 text-base leading-relaxed font-light text-muted-foreground sm:text-xl lg:mb-10">
              {t(`description`)}
            </p>

            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <button
                onClick={open}
                className="inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-slate-900 px-8 py-4 font-display text-lg font-bold text-white shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-slate-800 sm:w-auto dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200"
              >
                {t(`cta`)}
                <svg
                  className="h-5 w-5 rtl:-scale-x-100"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2.5"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                  />
                </svg>
              </button>
              <a
                href="#how-it-works"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-border bg-card px-8 py-4 font-bold text-foreground transition-all duration-300 hover:bg-muted sm:w-auto"
              >
                {t(`ctaSecondary`)}
              </a>
            </div>

            {t(`microcopy`) && (
              <p className="mt-4 text-center text-sm text-muted-foreground lg:text-start">
                {t(`microcopy`)}
              </p>
            )}

            <div className="mt-6 hidden items-center justify-center gap-6 opacity-50 grayscale transition-all duration-500 hover:grayscale-0 sm:flex lg:mt-10 lg:justify-start lg:gap-8">
              <div className="text-xs font-bold tracking-widest text-muted-foreground uppercase">
                {t(`trustedFor`)}
              </div>
              <div className="flex gap-6">
                <span className="text-sm font-bold">
                  {"🎯"} {t(`okrs`)}
                </span>
                <span className="text-sm font-bold">
                  {"🚀"} {t(`execution`)}
                </span>
                <span className="text-sm font-bold">
                  {"📈"} {t(`growth`)}
                </span>
              </div>
            </div>
          </div>

          <div className="relative flex justify-center">
            {/* Decorative elements around the panel */}
            <div
              className="absolute -end-12 -top-12 animate-float opacity-20 dark:opacity-40"
              style={{ animationDelay: "1s" }}
            >
              <Sparkles className="h-12 w-12 text-orange-500" />
            </div>
            <div
              className="absolute -start-8 -bottom-8 animate-float opacity-20 dark:opacity-40"
              style={{ animationDelay: "2s" }}
            >
              <Zap className="h-10 w-10 text-rose-500" />
            </div>

            {/* Mock Dashboard Preview */}
            <div className="relative z-10 grid w-full max-w-sm grid-cols-4 grid-rows-5 gap-2 rounded-[1.5rem] border border-border bg-card/40 p-3 shadow-2xl backdrop-blur-md transition-all duration-500 hover:scale-[1.02] hover:rotate-1 sm:max-w-md sm:gap-3 sm:rounded-[2rem] sm:p-4 md:max-w-lg md:gap-4 md:rounded-[2.5rem] md:p-5 lg:max-w-none">
              {/* Pulse - Large block */}
              <div className="group col-span-2 row-span-2 rounded-2xl border border-border bg-card p-3 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
                <div className="flex items-center justify-between">
                  <p className="flex items-center gap-1.5 text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
                    <Activity className="h-3 w-3 text-rose-500" />
                    {t(`heroMockup.pulse`)}
                  </p>
                  <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-rose-500" />
                </div>
                <div className="mt-4 flex h-20 items-end gap-1 overflow-hidden rounded-xl bg-muted/50 p-2 sm:h-24">
                  {[40, 70, 45, 90, 65, 80, 55, 75, 50, 85].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t-sm bg-linear-to-t from-rose-500 to-orange-400 opacity-60 transition-all duration-500 group-hover:opacity-100"
                      style={{
                        height: `${h}%`,
                        transitionDelay: `${i * 50}ms`,
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Target */}
              <div className="rounded-2xl border border-emerald-100 bg-emerald-50/50 p-3 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md dark:border-emerald-900/30 dark:bg-emerald-950/20">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-bold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
                    {t(`heroMockup.target`)}
                  </p>
                  <Target className="h-3 w-3 text-emerald-500" />
                </div>
                <p className="mt-3 text-sm font-bold text-emerald-700 dark:text-emerald-300">
                  {"64d "}
                  <span className="text-[10px] font-medium text-muted-foreground italic opacity-70">
                    {t(`heroMockup.left`)}
                  </span>
                </p>
              </div>

              {/* Streak */}
              <div className="rounded-2xl border border-orange-100 bg-orange-50/50 p-3 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md dark:border-orange-900/30 dark:bg-orange-950/20">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-bold tracking-wider text-orange-600 uppercase dark:text-orange-400">
                    {t(`heroMockup.streak`)}
                  </p>
                  <Flame className="h-3 w-3 animate-gentle-pulse text-orange-500" />
                </div>
                <p className="mt-3 text-sm font-bold text-orange-700 dark:text-orange-300">
                  {"4 "}
                  <span className="text-[10px] font-medium text-muted-foreground uppercase opacity-70">
                    {t(`heroMockup.weeks`)}
                  </span>
                </p>
              </div>

              {/* Weekly Theme */}
              <div className="col-span-2 rounded-2xl border border-border bg-card p-3 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
                <p className="flex items-center gap-1.5 text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
                  <Layout className="h-3 w-3 text-blue-500" />
                  {t(`heroMockup.focus`)}
                </p>
                <div className="mt-2.5 flex items-center gap-2">
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                    <div className="h-full w-3/4 rounded-full bg-linear-to-r from-blue-500 to-indigo-500" />
                  </div>
                  <span className="text-[10px] font-bold text-muted-foreground">
                    {"75%"}
                  </span>
                </div>
                <p className="mt-2 truncate text-[10px] font-semibold text-muted-foreground sm:text-xs">
                  {t(`heroMockup.operationCashflow`)}
                </p>
              </div>

              {/* Scorecard */}
              <div className="col-span-4 row-span-2 rounded-2xl border border-border bg-card p-4 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
                <div className="mb-4 flex items-center justify-between">
                  <p className="flex items-center gap-1.5 text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
                    <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                    {t(`heroMockup.scorecard`)}
                  </p>
                  <div className="flex gap-1">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="h-1 w-3 rounded-full bg-muted" />
                    ))}
                  </div>
                </div>
                <div className="space-y-3">
                  {[
                    {
                      label: t(`heroMockup.deepWork`),
                      val: "85%",
                      color: "bg-orange-500",
                    },
                    {
                      label: t(`heroMockup.marketOutreach`),
                      val: "62%",
                      color: "bg-rose-500",
                    },
                    {
                      label: t(`heroMockup.fitness`),
                      val: "100%",
                      color: "bg-emerald-500",
                    },
                  ].map((item, i) => (
                    <div key={i} className="space-y-1.5">
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="font-medium text-muted-foreground">
                          {item.label}
                        </span>
                        <span className="font-bold text-foreground">
                          {item.val}
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                        <div
                          className={`h-full ${item.color} rounded-full transition-all duration-1000`}
                          style={{ width: item.val }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reflection */}
              <div className="col-span-2 rounded-2xl border border-border bg-card p-3 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
                <p className="flex items-center gap-1.5 text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
                  <BrainCircuit className="h-3 w-3 text-purple-500" />
                  {t(`heroMockup.insight`)}
                </p>
                <div className="mt-2 space-y-1.5">
                  <div className="h-2 w-full rounded-full bg-muted" />
                  <div className="h-2 w-2/3 rounded-full bg-muted" />
                </div>
              </div>

              {/* Growth */}
              <div className="col-span-2 rounded-2xl border border-border bg-card p-3 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
                <p className="flex items-center gap-1.5 text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
                  <TrendingUp className="h-3 w-3 text-orange-500" />
                  {t(`heroMockup.growth`)}
                </p>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="text-sm font-bold text-foreground">
                    {"+12.4%"}
                  </span>
                  <span className="text-[8px] font-bold text-emerald-500">
                    {"↑"}
                  </span>
                </div>
              </div>
            </div>

            {/* Decorative glow behind the dashboard */}
            <div className="absolute -inset-8 -z-10 animate-pulse-slow rounded-[3rem] bg-orange-500/15 blur-[80px]" />
            <div
              className="absolute -inset-12 -z-20 animate-pulse-slow rounded-[4rem] bg-rose-500/10 blur-[100px]"
              style={{ animationDelay: "2s" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
