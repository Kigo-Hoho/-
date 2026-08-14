# Design QA — Obsidian Editorial Portfolio

## Comparison Target

- Source visual truth: `design/reference/obsidian-editorial-reference.png`
- Initial implementation screenshot: `design/qa/implementation-1440.png`
- Final implementation screenshot: `design/qa/implementation-1440-v2.png`
- Final reviewed desktop screenshot: `design/qa/desktop-final-v3.png`
- Final reviewed tablet screenshot: `design/qa/tablet-final-v3.png`
- Final reviewed mobile screenshot: `design/qa/mobile-final-v3.png`
- Final combined comparison: `design/qa/comparison-v2.png`
- Primary viewport: 1440 × 1000 CSS px, device scale factor 1
- Source pixels: 864 × 1821
- Final implementation pixels: 1440 × 4561
- Normalization: each full-page image was resized independently to a 760 px comparison column without cropping; browser chrome was excluded.
- State: initial page load, dark theme, reduced motion enabled for deterministic full-page capture.

## Full-view Comparison Evidence

The source and final implementation are shown together in `design/qa/comparison-v2.png`. Both retain the same five-stage rhythm: monumental image-backed hero, editorial portrait/about block, three equal image-led work cards, four capability cards, and a cinematic image-backed contact close. The final implementation intentionally has more vertical breathing room because it is a live desktop page rather than a compressed presentation board.

## Focused Region Evidence

Focused inspection used the full-resolution screenshots and individual raster assets because text and image crop fidelity are legible at 1440 px. The hero, About block, Selected Work row, Capabilities row, and Contact close were individually inspected in `implementation-1440-v2.png`; no separate crops were needed.

## Required Fidelity Surfaces

- **Fonts and typography:** The implementation uses self-hosted Barlow Condensed for large English display headings, self-hosted Inter for UI/meta text, and a Chinese system sans fallback. The hierarchy, uppercase condensed treatment, large Chinese hero weight, line height, and acid-lime punctuation follow the source. Chinese body copy remains readable at desktop and mobile sizes.
- **Spacing and layout rhythm:** The 1700 px maximum shell, thin dividers, near-zero radii, asymmetric About grid, three-column work row, and four-column capability row match the source system. Desktop, 980 px, and 390 px captures have no horizontal overflow. The final page heights are 4561, 5323, and 7102 px respectively.
- **Colors and visual tokens:** Near-black `#050505`, off-white type, graphite dividers, muted gray metadata, and a single `#c7ff00` accent consistently map to the selected reference. Image overlays are restricted to legibility and do not introduce rainbow/neon drift.
- **Image quality and asset fidelity:** All visible imagery is project-bound raster content generated for the selected art direction. Hero/video, portrait, AETHER sphere/architecture, VOID fashion portrait, and NOVA monolith match the source subjects and remain sharp at their consuming dimensions. No placeholder boxes, handcrafted SVG art, CSS illustrations, or emoji substitute visible assets.
- **Copy and content:** The real name and email are used; phone and birth date are excluded. Design biography, metrics, and cases are clearly centralized as editable sample content. Section labels and primary actions correspond to the requested site structure.
- **Icons and affordances:** Phosphor arrows provide one consistent icon family. Hover, focus, email, project-image, navigation, and back-to-top affordances are visible and functional.
- **Accessibility and responsiveness:** Semantic header/main/footer landmarks, one H1, labeled navigation, image alt text, visible focus states, keyboard links, reduced-motion video fallback, and responsive grid collapse are present. Captures at 1440, 980, and 390 px show zero horizontal overflow.

## Comparison History

### Iteration 1 — blocked

- [P2] About hierarchy used a full-width heading row instead of the reference's title/portrait/content alignment.
- [P2] Capability cards were too tall, increasing page length and weakening the compact closing rhythm.
- [P2] Project cards pointed to non-existent fragment IDs, so the primary work interactions had no meaningful destination.
- [P3] Google-hosted display fonts made the visual dependent on network availability.

### Fixes Applied

- Rebuilt the desktop About section as a three-column title/portrait/content grid and retained the stacked responsive form below 980 px.
- Reduced capability-card height from 520 px to 460 px.
- Changed project cards to open the corresponding full-resolution project image in a new tab.
- Self-hosted Barlow Condensed and Inter through project dependencies.
- Added a local favicon to eliminate the final browser resource error.

### Iteration 2 — post-fix evidence

- Final browser screenshot: `design/qa/implementation-1440-v2.png`.
- Final combined source comparison: `design/qa/comparison-v2.png`.
- Browser results: all four section anchors and back-to-top work; email and all project targets resolve; hero video is muted, looping, autoplaying, and reaches a playable ready state; application console has zero errors.
- Responsive results: `design/qa/responsive-results.json`; 1440, 980, and 390 px widths each report `scrollWidth === clientWidth`.
- No actionable P0/P1/P2 findings remain.

### Iteration 3 — independent review and browser pass

- Kept the complete section navigation visible in a sticky header at desktop, tablet, and 390 px mobile widths; the narrow layout uses two clear header rows.
- Added an opaque black glass surface to the sticky header so scrolled page content cannot interfere with navigation legibility.
- Centralized routine Hero, About, Contact, email, metric, project, and capability copy in `src/content.js`; the primary email action now has one data source.
- Converted below-fold display imagery to WebP and added native lazy loading plus asynchronous decoding. Full-resolution project PNGs remain the project targets.
- Removed the non-interactive capability-card hover and arrow affordances.
- Final runtime evidence: `design/qa/final-browser-results.json`. At 1440, 980, and 390 px, every page returned HTTP 200, emitted zero console/page errors, reported `scrollWidth === clientWidth`, kept all four navigation links visible, loaded every image successfully, and played the muted looping Hero video to ready state 4.
- Final automated evidence: 7/7 Vitest component tests pass, the Vite production build succeeds, and 4/4 Sites packaging tests pass.

## Follow-up Polish

- [P3] Replace the fictional portrait and sample projects when real portfolio assets arrive.
- [P3] Add project-detail routes once real case-study narratives exist.

## Asset Update — About Portrait

- Replaced the generated About portrait with the user-supplied `2.png` source (1100 × 1430) without changing its crop or aspect ratio.
- Preserved the supplied PNG as `public/assets/profile-portrait-2.png`; the live page loads a 25,790-byte WebP derivative for performance.
- Moved the portrait source, alt text, and caption into `src/content.js` and verified the component uses that configured source.
- Visual source/derivative comparison: `design/qa/about-portrait-reference-comparison.png`. Subject placement, tonal range, embedded image typography, and aspect ratio remain faithful; no visible crop mismatch.
- Verification: 7/7 component tests passed, the production build passed, and the live WebP returned HTTP 200 with `image/webp` content type.

## Final Result

final result: passed
