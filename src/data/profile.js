/**
 * Single source of truth for personal details.
 * Edit here; components and src/lib/links.js read from it.
 *
 * @typedef {Object} Profile
 * @property {string} name                 Full display name
 * @property {string} role                 Short job title (hero role line)
 * @property {string} tagline              Positioning line shown under the role
 * @property {string} headline             "role | tagline" - reused for SEO in Phase 11
 * @property {string} valueStatement       One-sentence hero pitch (max ~28 words, real work only)
 * @property {string[]} focus              Tech focus shown in the hero proof strip
 * @property {string} [availability]       Full wording (Contact section, Phase 9). Hero hides the eyebrow if unset
 * @property {string} [availabilityShort]  Compact wording for the hero eyebrow pill
 * @property {string} email
 * @property {string} [phone]              Display format, e.g. "+91 98765 43210"
 * @property {string} [resumeUrl]          "/resume.pdf" (hosted: shows "Download Resume") or any URL ("View Resume")
 * @property {{ github?: string, linkedin?: string }} social   Only add URLs you actually use
 *
 * Not set yet: location.
 *
 * @type {Profile}
 */
const role = "Full-Stack Developer";
const tagline = "Building Scalable Applications with AI & Modern Technologies";

export const profile = {
  name: "Shresth Raj",
  role,
  tagline,
  headline: `${role} | ${tagline}`,
  valueStatement:
    "I turn AI APIs into products people can actually use — Next.js and React on the front, Node.js on the back, databases and background jobs in between.",
  focus: ["Next.js", "React", "Node.js", "GenAI"],
  availability:
    "Open to Full-Time Opportunities, Internships, Freelance Projects & Collaborations.",
  availabilityShort: "Open to full-time roles, internships & freelance",
  email: "shresthraj12004@gmail.com",
  phone: "+91 8340784264",
  resumeUrl: "https://drive.google.com/file/d/17jpdXP8AZShISvkbgd6WG0yxehbZzQtX/view",
  social: {
    github: "https://github.com/Shresth-013",
    linkedin: "https://www.linkedin.com/in/shresthraj13/",
  },
};