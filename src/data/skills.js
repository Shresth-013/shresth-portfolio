import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiNextdotjs,
  SiNodedotjs,
  SiFigma,
  SiGithub,
} from "react-icons/si";
import { AiOutlineRobot } from "react-icons/ai";

/**
 * Skills shown in the Skills section. To add one, append an object (only skills you have really used).
 *
 * @typedef {Object} SkillIcon
 * @property {import("react").ComponentType<any>} Icon
 * @property {string} className
 * @property {Record<string,string>} [style]
 *
 * @typedef {Object} Skill
 * @property {string} name
 * @property {"languages"|"frontend"|"backend"|"databases"|"ai"|"tools"|"concepts"} group
 *           Target taxonomy for the Phase 5 redesign.
 * @property {string} category   Filter value the CURRENT UI uses ("Development" | "tools"); removed in Phase 5.
 * @property {SkillIcon[]} icons
 *
 * @type {Skill[]}
 */
export const skills = [
  {
    name: "HTML/CSS",
    group: "frontend",
    category: "Development",
    icons: [
      { Icon: SiHtml5, className: "text-orange-500 w-5 h-5" },
      { Icon: SiCss3, className: "text-blue-500 w-5 h-5" },
    ],
  },
  { name: "JavaScript", group: "languages", category: "Development", icons: [{ Icon: SiJavascript, className: "text-yellow-400 w-5 h-5" }] },
  { name: "React", group: "frontend", category: "Development", icons: [{ Icon: SiReact, className: "text-blue-400 w-5 h-5" }] },
  { name: "Generative AI", group: "ai", category: "Development", icons: [{ Icon: AiOutlineRobot, className: "text-purple-400 w-5 h-5" }] },
  { name: "TypeScript", group: "languages", category: "Development", icons: [{ Icon: SiTypescript, className: "text-blue-500 w-5 h-5" }] },
  { name: "Tailwind CSS", group: "frontend", category: "Development", icons: [{ Icon: SiTailwindcss, className: "text-cyan-400 w-5 h-5" }] },
  {
    name: "Next.js",
    group: "frontend",
    category: "Development",
    icons: [{ Icon: SiNextdotjs, className: "dark:fill-white w-5 h-5", style: { fill: "grey" } }],
  },
  { name: "Node.js", group: "backend", category: "Development", icons: [{ Icon: SiNodedotjs, className: "text-green-500 w-5 h-5" }] },
  { name: "Git/GitHub", group: "tools", category: "tools", icons: [{ Icon: SiGithub, className: "text-gray-300 w-5 h-5" }] },
  { name: "Figma", group: "tools", category: "tools", icons: [{ Icon: SiFigma, className: "text-pink-400 w-5 h-5" }] },
];