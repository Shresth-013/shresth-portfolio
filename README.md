# Shresth Raj — Personal Portfolio

A full-stack developer portfolio built to showcase technical projects, GenAI integrations, and professional experience. Designed for both placement recruiters and freelance clients.

🌐 **Live Site:** [your-deployment-url.com](#) <!-- Replace with actual URL -->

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
├── pages/
│   ├── Home.jsx
│   └── NotFound.jsx
├── App.jsx
├── index.css
└── main.jsx
```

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
