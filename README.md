# Portfolio website — Noman Nisar Sheikh

Minimal portfolio website with an interactive 3D hero scene, built with React, TypeScript, Vite, Tailwind CSS and Three.js (React Three Fiber).

- GitHub: https://github.com/tf-Noman
- LinkedIn: https://www.linkedin.com/in/noman-sheikh-8b6276339/

## Sections

| Section | Content |
| --- | --- |
| Home | Introduction and a 3D scene you can drag to rotate |
| Work | Four projects with tech stacks and GitHub links |
| About | Objective, education and quick facts |
| Skills | Skill groups |
| Certifications | Certificates |
| Contact | Email, phone, GitHub, LinkedIn and location |
| Résumé | Opens from the header button and can be saved as a PDF |

## Run locally

Requires Node.js 20.19 or newer.

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The output is a single self-contained file, `dist/index.html`, with scripts, styles, fonts and images inlined.

## Project structure

- `src/data/profile.ts` — all personal details: contact links, skills, projects and certifications
- `src/components/` — page sections, the 3D scene (`Scene3D.tsx`) and the résumé view
- `src/index.css` — colours, fonts and shared styles
- `src/assets/projects/` — project cover images

## Deploying

Any static host works, because the build is one HTML file.

- **Vercel / Netlify** — import the repository, build command `npm run build`, output directory `dist`
- **GitHub Pages** — publish the contents of `dist`
