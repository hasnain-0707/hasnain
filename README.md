# Hasnain Tahir — Portfolio

**Live website:** [hasnain-nine.vercel.app](https://hasnain-nine.vercel.app/)

Personal portfolio of Hasnain Tahir, MERN Stack Developer — built with **React + Vite**. It includes an animated splash screen, hero background animation, project cards, services, skills, a contact form, and a dark/light theme toggle (choice saved in the browser).

## Run locally

Requirements: Node.js 18 or newer.

```bash
npm install
npm run dev
```

Then open the local address Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

The production build is created in `dist/` and is deployed on Vercel.

## Project structure

```text
.
├── index.html            # Vite entry page + SEO metadata
├── vite.config.js
├── vercel.json           # Vercel build settings (Vite, dist output)
├── public/               # Static files served as-is
│   ├── images/           # Portrait and project cover artwork
│   ├── robots.txt
│   ├── sitemap.xml
│   └── google29933593d55f1aa1.html   # Google Search Console verification
└── src/
    ├── main.jsx          # React entry point
    ├── App.jsx           # Page layout + reveal-on-scroll
    ├── index.css         # All styling (dark navy + cyan, light theme)
    └── components/
        ├── Splash.jsx
        ├── Header.jsx    # Nav + dark/light toggle
        ├── Hero.jsx
        ├── About.jsx
        ├── Projects.jsx
        ├── Services.jsx
        ├── Skills.jsx
        ├── Contact.jsx   # Form opens the visitor's email app
        └── Footer.jsx
```

## Features

- Responsive layout for mobile, tablet, and desktop
- Animated splash screen (~1.6 seconds, skipped for reduced-motion)
- Dark and light themes, with the selected theme saved in the browser
- SEO metadata, Open Graph/Twitter tags, JSON-LD Person schema, sitemap and robots.txt
- Google Search Console verified and indexing requested

## Technologies

- React 19
- Vite 7
- CSS (custom properties, no framework)
