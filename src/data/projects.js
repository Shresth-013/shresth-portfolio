/**
 * All portfolio projects. To add one, append an object here - nothing else to edit.
 * See "How to add a project" in README.md.
 *
 * @typedef {Object} Project
 * @property {string} slug                  Unique, URL-safe id (used for keys now, /projects/:slug later)
 * @property {string} title
 * @property {string} shortDescription
 * @property {"fullstack"|"ai"|"devtools"|"backend"} category
 * @property {boolean} featured             Used by the Phase 6 featured/more split
 * @property {"live"|"in-progress"} [status] Leave out if neither is accurate
 * @property {string} image                 Path under /public
 * @property {string} imageAlt
 * @property {string[]} tags
 * @property {{ demo?: string, github?: string }} links   Omit a key to hide its icon (never use "#")
 * @property {string} [role]                Your honest contribution - leave out until you write it
 * @property {Object} [caseStudy]           Phase 6: problem, role, features[], architecture,
 *                                          decisions[], challenges[], results[] (verified only),
 *                                          learnings[], screenshots[]
 *
 * @type {Project[]}
 */
export const projects = [
  {
    slug: "insight-daily",
    title: "Insight Daily",
    shortDescription: "Your very own personalized AI newsletter.",
    category: "ai",
    featured: true,
    status: "live",
    image: "/projects/project1.png",
    imageAlt: "Screenshot of the Insight Daily project",
    tags: ["Next.js", "Tailwind CSS", "Supabase", "Inngest", "AI APIs"],
    links: {
      demo: "https://ai-news-letter-insight-daily.vercel.app/signin",
      github: "https://github.com/Shresth-013/AI-NewsLetter-InsightDaily",
    },
  },
  {
    slug: "agriscan-ai",
    title: "AgriScan AI",
    shortDescription:
      "An AI-powered plant disease detection system that analyzes crop images using a CNN model to deliver real-time predictions.",
    category: "ai",
    featured: true,
    // No `status`, no `role` and no `links.demo` yet: nothing verified to claim. Add when true.
    image: "/projects/project2.png",
    imageAlt: "Screenshot of the AgriScan AI project",
    tags: ["React", "Tailwind CSS", "FastAPI", "MongoDB", "CNN", "Machine Learning"],
    links: {
      github: "https://github.com/Amankumar259/AGRI-SCAN",
    },
  },
  {
    slug: "geo-trails",
    title: "GEO Trails",
    shortDescription: "A country exploration app showcasing modern routing with React Router v7.",
    category: "fullstack",
    featured: true,
    status: "live",
    image: "/projects/project3.png",
    imageAlt: "Screenshot of the GEO Trails project",
    tags: ["React", "React Router v7", "Tailwind CSS", "APIs"],
    links: {
      demo: "https://geo-trails-app.vercel.app/",
      github: "https://github.com/Shresth-013/React-router-V7",
    },
  },
];