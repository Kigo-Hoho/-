# Obsidian Editorial Portfolio Design

## Objective

Build a runnable, PC-first one-page portfolio for 李留豪, positioned as a visual designer, AI designer, and brand designer. The first version prioritizes a polished browsing experience and intentionally uses centralized sample content that can be replaced when the correct design resume and project materials arrive.

## Visual Source

The selected source of truth is `design/reference/obsidian-editorial-reference.png`, corresponding to visual option 1.

The page uses an obsidian-black editorial system: monumental condensed headings, high-contrast monochrome imagery, near-zero corner radii, thin graphite dividers, generous negative space, and a single acid-lime accent (`#c7ff00`). The result should feel like an independent design studio rather than a software template. Texture comes from real raster/video assets, not decorative interface clutter.

## Information Architecture

1. **Hero** — full viewport, fixed-height cinematic video background with a poster fallback; sparse navigation; a large Chinese statement; role line; project and contact calls to action.
2. **About** — oversized `ABOUT.` label, editorial portrait, short introduction, safe email contact, availability line, and three non-fabricated practice indicators.
3. **Selected Work** — three large image-first project cards for editable sample concepts: AETHER, VOID, and NOVA.
4. **Capabilities** — four restrained cards covering brand systems, AI visual creation, digital fashion/art, and visual storytelling/motion.
5. **Contact** — a viewport-scale closing section with a cinematic background, large `CONTACT.` heading, email link, and back-to-top action.

## Content Policy

- Use the real name 李留豪 and the resume email `2920177737@qq.com`.
- Do not expose the resume phone number or birth date.
- Treat design biography, project names, metrics, and services as editable sample content rather than verified resume claims.
- Store all frequently changed copy, links, project metadata, and capability metadata in `src/content.js`.

## Interaction Model

- Sticky navigation anchors scroll to About, Work, Capabilities, and Contact.
- Hero and project calls to action move to the relevant section.
- Email actions use a working `mailto:` link.
- Project cards have deliberate hover/focus image motion and visible keyboard focus.
- Content reveals gently on scroll when motion is permitted; reduced-motion users see content immediately.
- A compact scroll-progress indicator communicates page position without competing with the work.

## Layout and Responsiveness

- Content wrapper: `min(1700px, calc(100vw - 80px))` on desktop.
- Primary reference viewport: 1440 × 1000 for QA; layout remains expansive up to 1920px.
- Hero is at least one viewport tall.
- Desktop work grid: three equal cards; capability grid: four equal cards.
- Below 980px, two-column structures collapse; below 720px, navigation simplifies and all grids become single column. PC fidelity remains the priority.

## Assets

- `hero-background.png` plus a subtle locally encoded looping `hero-background.mp4`.
- `profile-portrait.png`.
- `project-aether.png`, `project-void.png`, and `project-nova.png`.
- Capability cards reuse deliberate crops from the same cohesive project asset set.
- The contact section may reuse the hero asset with a different crop to keep art direction coherent.
- UI arrows use Phosphor Icons; no handcrafted SVG or text-glyph icons.

## Architecture

- React 19 and Vite 6 using the Product Design prototype runtime.
- `src/content.js` owns replaceable content.
- Focused presentational components live in `src/components/`.
- `src/App.jsx` composes the page and owns only global scroll/reveal behavior.
- `src/styles.css` owns the design system, responsive grid, interaction states, and motion fallbacks.
- Vitest and Testing Library cover semantic structure and the navigation/contact contract.

## Accessibility and Quality

- Semantic landmarks and one primary page heading.
- Every meaningful image has concise alt text; decorative video is muted and ignored by assistive technology.
- Navigation and cards are fully keyboard reachable with visible focus.
- Text maintains readable contrast against image surfaces.
- `prefers-reduced-motion` disables smooth scrolling, video motion where practical, and transitions.
- Production build, site-worker test, browser interaction test, console inspection, and visual comparison against the selected source must pass before handoff.

## Scope Boundary

The first version is a single-page portfolio with local static content. It does not include project-detail routes, a CMS, backend forms, analytics, deployment, or verified design case-study claims. Those can be added after real project material is supplied.
