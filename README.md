# Vaibhav Sharma — Portfolio

A premium, animation-driven developer portfolio built with React 19, Vite,
Tailwind CSS, Framer Motion, GSAP, Lenis and react-icons.

## Getting started

```bash
npm install
npm run dev       # local dev server
npm run build     # production build → dist/
npm run preview   # preview the production build locally
```

> **Note on this build:** this project was generated in an environment with
> no internet access, so `npm install` / `npm run build` could not be run or
> verified here. Every file was written and hand-reviewed carefully, but
> please run `npm install && npm run build` yourself as the final check
> before deploying, and open an issue-style note to yourself for anything
> that needs a tweak.

## Design decisions worth knowing about

- **No Three.js.** The brief allowed Three.js "only if it improves the
  experience." Given this environment couldn't compile/test a WebGL scene,
  a hand-built canvas + CSS aurora system replaces it in the hero and
  background — same premium atmosphere, far less risk of a silent runtime
  break. If you want a real Three.js centerpiece (e.g. a rotating 3D avatar
  or wireframe object) later, `AuroraBackground.jsx` is the place to extend
  or replace.
- **GSAP** powers the numeric stat counters in the About section
  (`components/Counter.jsx`) — a small, deliberate use rather than
  duplicating what Framer Motion already does well for scroll reveals.
- **Lenis** drives smooth scrolling app-wide (`hooks/useLenis.js`) and
  automatically disables itself when the visitor has `prefers-reduced-motion`
  set.
- **Contact form** submits via a `mailto:` link (no backend). If you want
  real form submissions, wire `sections/Contact.jsx`'s `handleSubmit` to a
  service like Formspree, Resend, or your own API route.

## Replacing placeholder content

- `src/constants/data.js` — every piece of copy, contact info, skills,
  projects, experience and certifications lives here. Update project
  `links.live` / `links.github` with real URLs once deployed.
- `sections/Projects.jsx` — project cards currently render a gradient
  placeholder (`ProjectMock`) instead of real screenshots. Swap in actual
  project images under `src/assets/` and replace `<ProjectMock />` with an
  `<img>`.
- `PROFILE.resumeUrl` in `data.js` — point this at your hosted resume PDF.

## Folder structure

```
src/
  components/   shared UI (navbar, cards, cursor, loader, command palette…)
  sections/     one file per page section
  hooks/        useLenis, useMousePosition, useScrollProgress, useActiveSection
  constants/    all site content/data
  utils/        shared Framer Motion variants
```

## Performance & accessibility notes

- All decorative motion respects `prefers-reduced-motion`.
- Custom cursor only activates on fine-pointer/hover-capable devices —
  touch devices keep the native cursor and never see `cursor: none`.
- Visible focus rings are preserved (`:focus-visible`) for keyboard users.
- Fonts are loaded via `<link>` with `preconnect` for faster first paint.
- Images are not yet added — when you do, use modern formats (WebP/AVIF),
  explicit width/height, and `loading="lazy"` for anything below the fold to
  keep Lighthouse performance scores high.
