# annamalai. — Developer Portfolio

Personal developer portfolio of Annamalai: a living record of projects, skills, education and experiments.

Built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4** and **Lucide** icons. It is a fully static site with no backend, ready for GitHub Pages.

> **Status:** Phase 1 (foundation). The About, Projects, Skills and Contact sections are placeholders until Phase 2.

## Getting started

Requirements: Node.js 20.19+ (or 22.12+) and npm.

```bash
npm install      # install dependencies
npm run dev      # start the dev server at http://localhost:5173
```

## Commands

| Command             | Description                                          |
| ------------------- | ---------------------------------------------------- |
| `npm run dev`       | Start the Vite dev server with hot reload            |
| `npm run build`     | Type-check, then build the production bundle to `dist/` |
| `npm run preview`   | Serve the production build locally                   |
| `npm run lint`      | Run ESLint over the project                          |
| `npm run typecheck` | Run the TypeScript compiler without building         |

## Project structure

```text
public/
  icons/favicon.svg     Brand favicon
  images/               Static images (served as-is)
src/
  assets/               Images and files imported by components
  components/           Reusable UI: Navbar, Footer, Brand, Container, SocialIcon
  sections/             Page sections: Hero, PlaceholderSection
  hooks/                useActiveSection (highlights the current nav link)
  data/profile.ts       Personal info, social links and nav items (single source of truth)
  services/             Reserved for future data fetching (e.g. GitHub API)
  types/                Shared TypeScript types
  App.tsx               Page composition
  main.tsx              Entry point
  index.css             Tailwind import and design tokens
```

## Editing your details

Everything personal is in [`src/data/profile.ts`](src/data/profile.ts). Social links left as empty strings are **hidden** everywhere, so the site never shows a broken link:

```ts
socials: {
  github: 'your-username',          // → https://github.com/your-username (navbar, hero, footer)
  linkedin: 'your-linkedin-slug',   // → https://www.linkedin.com/in/your-linkedin-slug (footer)
  email: 'you@example.com',         // → mailto: link (footer)
},
```

## Design system

Tokens are defined once in the `@theme` block of [`src/index.css`](src/index.css) and used as Tailwind utilities. Don't hardcode hex values in components.

| Token        | Value     | Utility examples             |
| ------------ | --------- | ---------------------------- |
| `bg`         | `#101318` | `bg-bg`                      |
| `surface`    | `#1B2029` | `bg-surface`                 |
| `accent`     | `#2DD4BF` | `text-accent`, `bg-accent`   |
| `fg`         | `#F1F5F9` | `text-fg`                    |
| `muted`      | `#94A3B8` | `text-muted`                 |
| `line`       | `#2D3542` | `border-line`                |

- **Fonts:** Inter (sans) and JetBrains Mono (mono), self-hosted via Fontsource, so there are no external requests.
- **Layout:** content max width 1200px (`max-w-content`), radius 8px or 12px (`rounded-md`, `rounded-lg`).
- **Accessibility:** skip link, visible focus rings, `aria-current` on the active nav link, an accessible mobile menu (Escape closes it), and `prefers-reduced-motion` support.

The default Tailwind colour palette is disabled (`--color-*: initial`), so only the tokens above exist.

## Deployment notes

`vite.config.ts` sets `base: './'`, so the build uses relative asset paths and works on a GitHub Pages user site (`username.github.io`) or a project site (`username.github.io/repo/`). Deployment is planned for a later phase.

## Roadmap

- **Phase 1:** Foundation: tooling, design tokens, navbar, hero, footer, section shells ✅
- **Phase 2:** Real content: About, Projects, Skills, Contact
- **Later:** GitHub API integration, project detail pages, developer journal, deployment
