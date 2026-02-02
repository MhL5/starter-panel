"use client";

import { clientEnv } from "@/env/clientEnv";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useState } from "react";

type WaitListDialogProps = {
  isOpen: boolean;
  onClose: () => void;
};

type Step = "form" | "success";

// Todo: this component should be refactored using shadcn ui dialog and field components, api should be abstracted ....
export function WaitListDialog({ isOpen, onClose }: WaitListDialogProps) {
  const t = useTranslations("components.waitList");

  const [step, setStep] = useState<Step>("form");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Reset state when modal closes
  useEffect(() => {
    if (!isOpen) {
      setStep("form");
      setEmail("");
      setName("");
      setError(null);
    }
  }, [isOpen]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      return () => document.removeEventListener("keydown", handleEscape);
    }
  }, [isOpen, onClose]);

  const handleSubmit = useCallback(async () => {
    if (!email) {
      setError(t(`enterEmailError`));
      return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError(t(`invalidEmailError`));
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `${clientEnv.NEXT_PUBLIC_BACKEND_DOMAIN}/v1/waitlist`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          credentials: "include",
          body: JSON.stringify({ email, name: name || null }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        // Handle validation errors (Laravel format)
        if (data.errors?.email) {
          throw new Error(data.errors.email[0]);
        }
        throw new Error(data.message || t(`submitError`));
      }

      setStep("success");
    } catch (err) {
      if (err instanceof TypeError && err.message === "Failed to fetch") {
        setError(t(`connectionError`));
      } else {
        setError(err instanceof Error ? err.message : t(`submitError`));
      }
    } finally {
      setIsLoading(false);
    }
  }, [email, name, t]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-9999 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-1 bg-background/60 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="pointer-events-none fixed inset-0 z-2 flex items-center justify-center p-4 sm:p-6">
        <div className="pointer-events-auto relative w-full max-w-md overflow-hidden rounded-[2.5rem] bg-card shadow-2xl">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute end-6 top-6 z-20 rounded-full p-2 text-slate-400 transition-all hover:bg-slate-50 hover:text-slate-900 dark:hover:bg-slate-700 dark:hover:text-white"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2.5"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          {step === "form" ? (
            /* Step 1: Form Entry */
            <div className="space-y-6 p-10 sm:p-12">
              <div className="text-center">
                <div className="relative mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-orange-50 dark:bg-orange-900/30">
                  <svg
                    className="relative z-10 h-10 w-10 text-primary"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z"
                    />
                  </svg>
                </div>
                <h2 className="mb-3 font-display text-3xl font-bold tracking-tight text-foreground">
                  {t(`title`)}
                </h2>
                <p className="font-light text-muted-foreground">
                  {t(`description`)}
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="mb-2 block px-1 text-[10px] font-bold tracking-[0.15em] text-muted-foreground uppercase">
                    {t(`nameLabel`)}
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="input-field px-5! py-4! text-base!"
                    placeholder={t(`namePlaceholder`)}
                    autoFocus
                    disabled={isLoading}
                  />
                </div>

                <div>
                  <label className="mb-2 block px-1 text-[10px] font-bold tracking-[0.15em] text-muted-foreground uppercase">
                    {t(`emailLabel`)}
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                    className={cn(
                      "input-field px-5! py-4! text-base!",
                      error && "border-rose-500!",
                    )}
                    placeholder={t(`emailPlaceholder`)}
                    disabled={isLoading}
                  />
                  {error && (
                    <p className="mt-2 px-1 text-xs font-medium text-rose-500">
                      {error}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={isLoading}
                  className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-orange-500 py-4 font-display text-lg font-bold text-white shadow-lg shadow-orange-500/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-2xl active:scale-[0.98] disabled:opacity-50"
                >
                  {isLoading ? t(`submitting`) : t(`submit`)}
                  <svg
                    className="h-5 w-5 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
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
              </div>

              <p className="text-center text-xs font-medium text-slate-400 dark:text-slate-500">
                {t(`privacyNote`)}
              </p>
            </div>
          ) : (
            /* Step 2: Success */
            <div className="space-y-8 p-10 sm:p-12">
              <div className="text-center">
                <div className="relative mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 dark:bg-emerald-900/30">
                  <div className="absolute inset-0 animate-ping rounded-full bg-emerald-500 opacity-10" />
                  <svg
                    className="relative z-10 h-10 w-10 text-emerald-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                    />
                  </svg>
                </div>
                <h2 className="mb-2 font-display text-3xl font-bold tracking-tight text-foreground">
                  {t(`successTitle`)}
                </h2>
                <p className="font-light text-muted-foreground">
                  {t(`successDescription`)}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-full rounded-2xl bg-slate-900 py-4 font-display text-lg font-bold text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-2xl active:scale-[0.98] dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
              >
                {t(`done`)}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
