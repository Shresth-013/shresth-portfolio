import { profile } from "@/data/profile";

/** Builds every outbound URL from src/data/profile.js so links live in exactly one place. */

export const mailtoLink = (email = profile.email) => `mailto:${email}`;

export const telLink = (phone = profile.phone) =>
  phone ? `tel:${phone.replace(/[^\d+]/g, "")}` : undefined;

/** "https://www.linkedin.com/in/x/" -> "linkedin.com/in/x" */
export const displayUrl = (url) =>
  url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

/**
 * Outbound profiles for the contact section. Entries whose URL is not set in profile.js
 * are skipped, so nothing dead (or "#") is ever rendered.
 *
 * @returns {{ key: "linkedin"|"github"|"resume", label: string, href: string, text: string }[]}
 */
export const getConnectLinks = () => {
  const { social, resumeUrl } = profile;
  const links = [];

  if (social.linkedin) links.push({ key: "linkedin", label: "LinkedIn", href: social.linkedin, text: displayUrl(social.linkedin) });
  if (social.github) links.push({ key: "github", label: "GitHub", href: social.github, text: displayUrl(social.github) });
  if (resumeUrl) links.push({ key: "resume", label: "Resume", href: resumeUrl, text: "View my resume" });

  return links;
};


/**
 * Resume link attributes. A hosted file ("/resume.pdf") downloads; any external URL
 * (e.g. Google Drive) opens in a new tab.
 *
 * @returns {{ href: string, hosted: boolean, props: Record<string, string | boolean> } | null}
 */
export const getResumeLink = () => {
  const href = profile.resumeUrl;
  if (!href) return null;

  const hosted = href.startsWith("/");
  return {
    href,
    hosted,
    props: hosted ? { download: true } : { target: "_blank", rel: "noopener noreferrer" },
  };
};