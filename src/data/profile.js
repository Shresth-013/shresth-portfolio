/**
 * Single source of truth for personal details.
 * Edit here; components and src/lib/links.js read from it.
 *
 * @typedef {Object} Profile
 * @property {string} name                 Full display name
 * @property {string} email
 * @property {string} [phone]              Display format, e.g. "+91 98765 43210"
 * @property {string} [resumeUrl]          Public link to the resume (Drive link or "/resume.pdf")
 * @property {{ github?: string, linkedin?: string }} social   Only add URLs you actually use
 *
 * Fields intentionally NOT here yet (added in later phases once confirmed):
 * headline, subheadline, location, availability.
 *
 * @type {Profile}
 */
export const profile = {
  name: "Shresth Raj",
  email: "shresthraj12004@gmail.com",
  phone: "+91 8340784264",
  resumeUrl: "https://drive.google.com/file/d/17jpdXP8AZShISvkbgd6WG0yxehbZzQtX/view",
  social: {
    github: "https://github.com/Shresth-013",
    linkedin: "https://www.linkedin.com/in/shresthraj13/",
  },
};