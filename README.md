# Saksham Kumar Jaiswal — Portfolio

Personal portfolio for **Saksham Kumar Jaiswal** — B.Tech CSE (Data Science) student building web applications, backend services, and applied AI/ML systems.

Live site: [saksham-portfolio-sand.vercel.app](https://saksham-portfolio-sand.vercel.app)

## Sections

1. **Hero (`#home`)** — Interactive typography (`TechText` in dark mode, `TextPressure` in light mode), role typewriter, `BlurText` tagline, floating icon arc, and scrolling skills ticker.
2. **About (`#about` — `ABOUT / 01`)** — Role-based bio switcher (`For anyone`, `Developer`, `Web Designers`, `Engineers`), theme-aware portrait, and **How I Work** principles.
3. **Experience (`#experience` — `EXPERIENCE / 02`)** — Highlights **Team Leader — Smart India Hackathon 2026 (JalDrishti)**, **Core Technical Member at Samarth TMSL**, and **B.Tech CSE (Data Science)** at Techno Main Salt Lake, Kolkata (MAKAUT).
4. **Ideas / Skills (`#ideas` — `IDEAS / 03`)** — **My Technical Arsenal**, an interactive Matter.js physics playground of draggable skill pills.
5. **Projects (`#projects` — `PROJECTS / 04`)** — Features **JalDrishti** (Geospatial Watershed Monitoring & Evidence Management System built with Python, FastAPI, YOLO11, Google Earth Engine, Sentinel-2, GIS, and JavaScript) with GSAP horizontal scroll support.
6. **Contact (`#contacts` — `CONTACT / 05`) & Footer** — Direct contact (`sakshamjais12@gmail.com`) with an animated SVG underline on *"Let's talk."*, a 2×2 social rack (`LinkedIn`, `GitHub`, `LeetCode`, `X`), SVG *"Let's Build!"* backdrop with orbiting stardust canvas particles, and full-width `SAKSHAM JAISWAL` watermark.

## Tech Stack

- **Core**: HTML5, Modular CSS (`css/`), Vanilla JavaScript (`js/`)
- **React & Motion**: React 19, `motion`, `framer-motion`, `lucide-react`, and [ReactBits](https://reactbits.dev) components (`AnimatedContent`, `BlurText`, `Shuffle`, `TechText`, `TextPressure`, `TextType`) bundled into an IIFE via Vite (`vite.config.js`)
- **Animation & Physics**: GSAP + ScrollTrigger, Lenis smooth scroll, Matter.js (`js/skills.js`), and custom HTML5 Canvas stardust/3D helix (`js/background.js`)
- **Theming & Analytics**: Persistent Dark / Light mode (`[data-theme="light"]` with `localStorage`), Vercel Web Analytics

## Project Structure

```text
├── index.html
├── package.json
├── vite.config.js
├── vercel.json
├── jsrepo.config.mts
├── React/
│   ├── react.jsx              # React entry & idempotent DOM mounts
│   └── components/            # ReactBits & custom UI components
├── css/
│   ├── style.css              # Main stylesheet importing all modules
│   ├── variables.css          # Theme palettes & scroll offsets
│   ├── background.css         # Canvas & theme transitions
│   ├── navbar.css             # Top notch bar & screen controls
│   ├── hero.css               # Hero, ticker & icon arc
│   ├── about.css              # Intro, portrait & How I Work
│   ├── experience.css         # Experience timeline entries
│   ├── skills.css             # Matter.js physics arena
│   ├── projects.css           # Projects header & horizontal track
│   ├── footer.css             # Contact section & Let's Build footer
│   └── react-bundle.css       # Vite-built React component styles
├── js/
│   ├── main.js                # Theme toggle, scroll-spy & underline reveal
│   ├── typewriter.js          # Hero roles typewriter
│   ├── about.js               # Role switcher & word-reveal observer
│   ├── background.js          # Lenis smooth scroll & stardust canvas
│   ├── skills.js              # Matter.js physics simulation
│   ├── projects.js            # GSAP horizontal scroll controller
│   └── react-bundle.js        # Vite-built React bundle
└── images/
    └── resume.pdf             # Résumé PDF
```

## Development & Build

```bash
# Install dependencies
npm install

# Start Vite dev server (hot-loads React/react.jsx)
npm run dev

# Rebuild js/react-bundle.js and css/react-bundle.css after editing React/
npm run build:react

# Preview local build
npm run preview
```

## Deployment

Configured for static deployment on Vercel via `vercel.json` (`"outputDirectory": "."`). Run `npm run build:react` before committing changes inside `React/`.

## Connect

- **Email**: [sakshamjais12@gmail.com](mailto:sakshamjais12@gmail.com)
- **GitHub**: [github.com/sxm-fr](https://github.com/sxm-fr/)
- **LinkedIn**: [linkedin.com/in/jaiswalsaksham](https://www.linkedin.com/in/jaiswalsaksham/)
- **LeetCode**: [leetcode.com/u/Sxm_Jaiswal](https://leetcode.com/u/Sxm_Jaiswal/)
- **X**: [x.com/sakshamj_aiswal](https://x.com/sakshamj_aiswal)
