/**
 * Top-level page sections, in on-page order.
 * `id` must match the section's id attribute; `href` is derived from it.
 *
 * @typedef {{ id: string, name: string, href: string }} NavItem
 * @type {NavItem[]}
 */
const section = (id, name) => ({ id, name, href: `#${id}` });

export const navItems = [
  section("hero", "Home"),
  section("about", "About"),
  section("skills", "Skills"),
  section("projects", "Projects"),
  section("contact", "Contact"),
];