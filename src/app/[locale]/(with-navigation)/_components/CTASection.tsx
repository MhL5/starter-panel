"use client";

import { useTranslations } from "next-intl";

import { useWaitList } from "./layout/wait-list-dialog/WaitListContext";

export default function CTASection() {
  const t = useTranslations("app./.page.ctaSection");
  const { open } = useWaitList();

  return (
    <section className="relative overflow-hidden py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <h2 className="mb-6 font-display text-3xl font-bold tracking-tight text-foreground sm:mb-8 sm:text-5xl lg:text-6xl">
          {t(`title`)}
        </h2>
        <p className="mb-8 text-base leading-relaxed font-light text-muted-foreground sm:mb-12 sm:text-xl">
          {t(`description`)}
        </p>
        <button
          onClick={open}
          className="inline-flex items-center gap-2 rounded-2xl bg-orange-500 px-8 py-4 font-display text-lg font-bold text-white shadow-2xl shadow-orange-500/20 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-600 sm:gap-3 sm:rounded-3xl sm:px-12 sm:py-6 sm:text-2xl dark:bg-orange-600 dark:shadow-orange-500/30 dark:hover:bg-orange-500"
        >
          {t(`cta`)}
          <svg
            className="h-5 w-5 sm:h-6 sm:w-6 rtl:-scale-x-100"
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
        <p className="mt-6 text-xs font-medium tracking-widest text-slate-400 uppercase sm:mt-8 sm:text-sm dark:text-slate-500">
          {t(`note`)}
        </p>
      </div>

      {/* Background blobs */}
      <div className="gpu-blur absolute start-0 top-1/2 -z-10 h-64 w-64 -translate-y-1/2 rounded-full bg-orange-200/20 blur-[60px] dark:bg-orange-500/20" />
      <div className="gpu-blur absolute end-0 top-1/2 -z-10 h-64 w-64 -translate-y-1/2 rounded-full bg-rose-200/20 blur-[60px] dark:bg-rose-500/20" />
    </section>
  );
}
