# Shresth Raj — Personal Portfolio

A full-stack developer portfolio built to showcase technical projects, GenAI integrations, and professional experience. Designed for both placement recruiters and freelance clients.

🌐 **Live Site:** https://shresth-portfolio.vercel.app/

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 + Vite 6 |
| Styling | Tailwind CSS v4 |
| UI Components | Radix UI (Toast) |
| Icons | Lucide React, React Icons |
| Routing | React Router DOM v7 |
| Email | EmailJS Browser |
| Utilities | clsx, tailwind-merge, CVA |

---

## Features

- Shooting star animated background (NovaBackground)
- Smooth scroll navigation with active section highlighting
- Dark / Light theme toggle
- Skills section with category filter (All / Development / Tools)
- Featured projects showcase with tech stack tags
- Fully functional contact form via EmailJS (no backend required)
- Toast notifications for form feedback
- Responsive across all screen sizes

---

## Project Structure

```
src/
├── components/
│   ├── ui/
│   │   ├── toast.jsx
│   │   └── toaster.jsx
│   ├── AboutSection.jsx
│   ├── ContactSection.jsx
│   ├── Footer.jsx
│   ├── Navbar.jsx
│   ├── NovaBackground.jsx
│   ├── PrimeDisplay.jsx
│   ├── ProjectSection.jsx
│   ├── SkillSection.jsx
│   └── ThemeToggle.jsx
├── hooks/
│   └── use-toast.js
├── lib/
│   └── utils.js
|   └── links.js
├── pages/
│   ├── Home.jsx
│   └── NotFound.jsx
|──data/
|   ├── navigation.js
│   └── profile.js
|   ├── projects.js
│   └── skills.js
├── App.jsx
├── index.css
└── main.jsx
```

---

## Content & Data

All site content lives in `src/data/`. Components only render it, so updating the site is a data edit, not a component edit.

| File | What it controls |
|---|---|
| `src/data/profile.js` | Name, email, phone, resume link, GitHub/LinkedIn |
| `src/data/projects.js` | Project cards |
| `src/data/skills.js` | Skills section |
| `src/data/navigation.js` | Navbar sections |
| `src/lib/links.js` | Builds mailto/tel/profile links from `profile.js` |

### How to add a project

1. Put a screenshot in `public/projects/` (WebP or PNG, ideally under 200 KB).
2. Append an object to the array in `src/data/projects.js`:

```js
{
  slug: "my-new-project",            // unique, URL-safe
  title: "My New Project",
  shortDescription: "One or two sentences on what it does.",
  category: "fullstack",             // "fullstack" | "ai" | "devtools" | "backend"
  featured: true,
  status: "live",                    // "live" | "in-progress" (omit if neither is accurate)
  image: "/projects/my-new-project.png",
  imageAlt: "Screenshot of My New Project",
  tags: ["React", "Node.js"],
  links: {
    demo: "https://...",             // omit the key to hide the demo icon
    github: "https://github.com/...",
  },
  // role: "What I personally built",   // only add once you have verified wording
},
```

3. Save. The card appears; links you leave out never render (no dead `#` links).

### Adding a skill / changing links

- Skill: append to `src/data/skills.js` (pick an icon from `react-icons`). Only list skills you have actually used.
- Resume, GitHub, LinkedIn, email: edit `src/data/profile.js`. A social entry you remove disappears from the site.

---


## Getting Started

### Prerequisites
- Node.js v18+
- npm v9+

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/shresth-portfolio.git

# Navigate into the project
cd shresth-portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

### Available Scripts

```bash
npm run dev       # Start local dev server (http://localhost:5173)
npm run build     # Build for production
npm run preview   # Preview production build locally
npm run lint      # Run ESLint
```

---

## Environment Setup

This project uses **EmailJS** for the contact form. No backend required.

1. Create a free account at [emailjs.com](https://emailjs.com)
2. Set up an Email Service and Email Template
3. In `ContactSection.jsx`, replace the placeholders:

```js
emailjs.sendForm(
  "YOUR_SERVICE_ID",
  "YOUR_TEMPLATE_ID",
  formRef.current,
  "YOUR_PUBLIC_KEY"
);
```

> ⚠️ Do not commit real EmailJS keys to a public repository. Consider moving them to a `.env` file.

---

## Deployment

This site can be deployed on any static hosting platform:

- **Vercel** — `vercel deploy`
- **Netlify** — drag and drop the `dist/` folder
- **GitHub Pages** — via `gh-pages` package

Build the project first:

```bash
npm run build
# Output is in the /dist folder
```

---

## Author

**Shresth Raj**
Full-Stack Developer · GenAI Enthusiast · Incoming Cognizant Intern

- 📧 [shresthraj12004@gmail.com](mailto:shresthraj12004@gmail.com)
- 💼 [LinkedIn](https://www.linkedin.com/in/shresthraj13/)
- 🐙 [GitHub](https://github.com/your-username) <!-- Replace -->

---

## License

This project is open source and available under the [MIT License](LICENSE).
