export const CONTACT_INFO = {
  email: `support@annualplan.ai`,
  instagram: "https://www.instagram.com/annualplanai",
  facebook: "https://www.facebook.com/annualplanai",
  bluesky: "https://bsky.app/profile/annualplanai.bsky.social",
  x: "https://x.com/annualplanai",
  linkedin: "https://www.linkedin.com/company/annualplanai",
  threads: "https://www.threads.net/@annualplanai",
} as const;

export const APP_NAME = "annualplan.ai";

export function CONTACT_SUPPORT_LINK(text?: string) {
  const mailtoUrl = `mailto:${CONTACT_INFO.email}${text ? `?body=${encodeURIComponent(text)}` : ""}`;
  return mailtoUrl;
}
