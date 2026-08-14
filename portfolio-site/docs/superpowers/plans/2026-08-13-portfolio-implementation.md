# Obsidian Editorial Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a runnable React + Vite one-page designer portfolio that faithfully translates the selected Obsidian Editorial mockup and keeps all biography/project content easy to replace.

**Architecture:** The Vite prototype remains the runtime shell. A small content module supplies all editable copy and project metadata to focused React section components; one global stylesheet defines the editorial grid and responsive behavior. Real generated raster assets and a local looping video provide the visual layer.

**Tech Stack:** React 19, Vite 6, Vitest, Testing Library, Phosphor Icons, CSS, FFmpeg-authored MP4.

## Global Constraints

- Use `design/reference/obsidian-editorial-reference.png` as the visual source of truth.
- Keep the content width near 1700px on large desktop displays.
- Implement the five requested sections: Hero, About, Selected Work, Capabilities, and Contact.
- Use a video element for the hero background with a raster poster fallback.
- Keep copy and project metadata centralized in `src/content.js`.
- Do not display the supplied resume phone number or birth date.
- Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact.

---

### Task 1: Semantic Page Contract and Editable Content

**Files:**
- Modify: `package.json`
- Create: `vitest.config.mjs`
- Create: `src/App.test.jsx`
- Create: `src/content.js`
- Create: `src/components/SiteHeader.jsx`
- Modify: `src/App.jsx`

**Interfaces:**
- Produces: `portfolioContent` with `identity`, `navigation`, `metrics`, `projects`, and `capabilities` fields.
- Produces: `SiteHeader({ identity, navigation })` and a composed `App()` with section IDs `top`, `about`, `work`, `capabilities`, and `contact`.

- [ ] **Step 1: Install test and icon dependencies**

Run: `npm install --prefer-offline --no-audit --no-fund && npm install -D vitest jsdom @testing-library/react @testing-library/jest-dom && npm install @phosphor-icons/react`

- [ ] **Step 2: Write the failing semantic/navigation tests**

Create tests that render the real `App`, require five named page regions, assert the four navigation targets, require exactly three project links and four capability articles, and verify that the contact action is a `mailto:` URL.

- [ ] **Step 3: Run the tests and verify the expected failure**

Run: `npm test -- --run`

Expected: FAIL because the current empty `App` does not expose the required headings, regions, or links.

- [ ] **Step 4: Add centralized content and minimal semantic components**

Implement `portfolioContent` with three image-backed sample projects and four capabilities. Compose the five sections in `App.jsx`, using headings, landmark elements, image alt text, anchor destinations, and the real resume email without adding visual polish yet.

- [ ] **Step 5: Run the tests and verify they pass**

Run: `npm test -- --run`

Expected: PASS with the real `App` exercising the navigation and content contract.

### Task 2: Hero and About Translation

**Files:**
- Create: `src/components/Hero.jsx`
- Create: `src/components/About.jsx`
- Create: `public/assets/hero-background.png`
- Create: `public/assets/hero-background.mp4`
- Create: `public/assets/profile-portrait.png`
- Modify: `src/App.jsx`
- Modify: `src/styles.css`

**Interfaces:**
- Consumes: `portfolioContent.identity`, `portfolioContent.about`, and `portfolioContent.metrics`.
- Produces: `Hero({ identity })` and `About({ identity, about, metrics })`.

- [ ] **Step 1: Generate and inspect the raster sources**

Create the hero canyon/doorway scene and editorial portrait as separate project-bound assets matching the reference's black, monochrome art direction.

- [ ] **Step 2: Encode the local hero loop**

Use FFmpeg to create a short, muted H.264 MP4 from `hero-background.png` with a subtle slow push-in. Preserve `hero-background.png` as the `poster` and fallback.

- [ ] **Step 3: Implement the full-viewport hero**

Add a muted `autoPlay loop playsInline` video, sparse top navigation, oversized Chinese display headline, role line, and working Work/Contact actions. Keep text legible through asset composition and a restrained solid overlay.

- [ ] **Step 4: Implement the editorial About grid**

Create the large `ABOUT.` index, portrait column, introduction, email/availability row, and three practice indicators. Keep the layout asymmetric on desktop and linear on narrow screens.

- [ ] **Step 5: Re-run component tests**

Run: `npm test -- --run`

Expected: PASS.

### Task 3: Work, Capabilities, and Contact Translation

**Files:**
- Create: `src/components/SectionHeading.jsx`
- Create: `src/components/SelectedWork.jsx`
- Create: `src/components/Capabilities.jsx`
- Create: `src/components/Contact.jsx`
- Create: `public/assets/project-aether.png`
- Create: `public/assets/project-void.png`
- Create: `public/assets/project-nova.png`
- Modify: `src/App.jsx`
- Modify: `src/styles.css`

**Interfaces:**
- Consumes: `portfolioContent.projects`, `portfolioContent.capabilities`, and `portfolioContent.identity.email`.
- Produces: reusable `SectionHeading`, a three-card `SelectedWork`, a four-card `Capabilities`, and a viewport-scale `Contact` section.

- [ ] **Step 1: Generate and inspect project artwork**

Create one separate image per project: futuristic planetary architecture, avant-garde black fashion, and an obsidian monolith product scene. Ensure shared contrast, grain, crop density, and monochrome palette.

- [ ] **Step 2: Implement the selected-work grid**

Use three tall image cards with index labels, editable titles/categories, and Phosphor arrow icons. Add keyboard-visible focus and restrained image zoom/contrast on hover.

- [ ] **Step 3: Implement capability cards**

Render four architectural cards with deliberate asset crops, numbered metadata, concise capability descriptions, and aligned arrows.

- [ ] **Step 4: Implement the closing contact viewport**

Reuse the hero artwork with a distinct crop, large `CONTACT.` heading, working email link, collaboration statement, and back-to-top control.

- [ ] **Step 5: Re-run component tests**

Run: `npm test -- --run`

Expected: PASS.

### Task 4: Motion, Accessibility, and Responsive Polish

**Files:**
- Create: `src/hooks/useScrollReveal.js`
- Modify: `src/App.jsx`
- Modify: `src/styles.css`
- Modify: `src/App.test.jsx`

**Interfaces:**
- Produces: `useScrollReveal()` which progressively marks `[data-reveal]` elements visible and immediately reveals them when `IntersectionObserver` is unavailable.

- [ ] **Step 1: Write the failing reveal fallback test**

Render `App` without `IntersectionObserver` and assert that reveal elements receive the visible state instead of remaining hidden.

- [ ] **Step 2: Verify the fallback test fails**

Run: `npm test -- --run`

Expected: FAIL because the reveal hook and visible state do not exist.

- [ ] **Step 3: Implement the reveal hook and CSS states**

Observe elements once, disconnect on cleanup, and expose all content immediately in unsupported or reduced-motion contexts. Add a slim scroll progress rail without intercepting input.

- [ ] **Step 4: Add responsive and reduced-motion rules**

Preserve the large PC composition, collapse About/Work/Capabilities grids at 980px and 720px, maintain readable line lengths, and disable smooth scroll, video display, and non-essential transitions for reduced motion.

- [ ] **Step 5: Run all automated tests**

Run: `npm test -- --run`

Expected: PASS with no warnings or unhandled errors.

### Task 5: Production and Visual Verification

**Files:**
- Create: `design/reference/obsidian-editorial-reference.png`
- Create: `design/qa/implementation-1440.png`
- Create: `design/qa/comparison.png`
- Create: `design-qa.md`

**Interfaces:**
- Consumes: the selected source image and running Vite implementation.
- Produces: browser-rendered evidence and a blocking QA report whose final line is `final result: passed`.

- [ ] **Step 1: Run build and hosting tests**

Run: `npm run build && npm run test:sites`

Expected: exit code 0, with `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json` present.

- [ ] **Step 2: Start the local Vite preview**

Run the app on port 4173 with host `0.0.0.0`, keep the process alive, and open it in the Codex in-app browser.

- [ ] **Step 3: Test primary interactions and console state**

At 1440 × 1000, test all navigation anchors, the Work CTA, the email action target, hover/focus presentation, and back-to-top behavior. Confirm zero application console errors.

- [ ] **Step 4: Capture and compare the full page**

Capture the rendered page, normalize it against the selected source, create a side-by-side comparison image, and inspect typography, spacing, color, imagery, copy, and interaction affordances.

- [ ] **Step 5: Resolve blocking visual issues and finalize QA**

Fix all P0/P1/P2 findings, recapture at the same viewport/state, and update `design-qa.md` with comparison history and `final result: passed`. Keep any P3 polish notes as future refinements.

- [ ] **Step 6: Re-run final verification**

Run: `npm test -- --run && npm run build && npm run test:sites`

Expected: all tests pass and the production build succeeds with no errors.
