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

## Prior Final Result

prior final result: passed

## SELECTED WORK Accordion Gallery

- QA date: 2026-08-14
- Reference URL: `https://www.reactbits.dev/components/accordion-gallery`
- Local target: `http://127.0.0.1:5174/#work`
- Capture tool: Playwright Chromium 151, explicitly approved by the user; device scale factor 1.
- CSS viewports: desktop 1440 x 1000; mobile 390 x 844.
- Source captures: `design/qa/selected-work-accordion-reference-desktop.png` (762 x 460 px) and `design/qa/selected-work-accordion-reference-mobile.png` (308 x 460 px).
- Implementation captures: `design/qa/selected-work-accordion-desktop.png` (1360 x 641 px) and `design/qa/selected-work-accordion-mobile.png` (354 x 641 px).
- Density normalization: all captures are 1x CSS-pixel screenshots. The combined comparisons scale each component independently into equal-width columns without cropping because the portfolio intentionally has three panels and a wider editorial slot while the reference demo has five panels in a documentation container.
- State: initial middle panel selected, dark theme, production project copy and imagery retained.

### Full-view comparison evidence

- `design/qa/selected-work-accordion-comparison-desktop.png` places the accepted React Bits component capture and the local component capture in one 1800 x 1200 comparison input.
- `design/qa/selected-work-accordion-comparison-mobile.png` places the accepted 390 px reference and local component captures in one 900 x 1200 comparison input.
- The local three-panel composition intentionally preserves the portfolio's square corners, acid-lime accent, editorial typography, project imagery, and denser project metadata. The reference's five panels, 16 px radii, white accent, and short labels are demo content/tokens rather than required portfolio content.

### Focused interaction evidence

- `design/qa/selected-work-accordion-desktop-hover-1.png`, `-hover-2.png`, and `-hover-3.png` record the three local hover states. Matching reference states are recorded in the corresponding `selected-work-accordion-reference-desktop-hover-*.png` files.
- `design/qa/selected-work-accordion-desktop-keyboard.png` records the third panel selected and visibly focused after Tab plus two ArrowRight presses.
- `design/qa/selected-work-accordion-mobile-selected-1.png`, `-2.png`, and `-3.png` record vertical selection of every mobile panel.
- Machine-readable pre-fix and post-fix browser measurements are stored in `design/qa/selected-work-accordion-results-pre-fix.json` and `design/qa/selected-work-accordion-results-post-fix.json`.

### Required fidelity surfaces

- **Fonts and typography:** The reference behavior is retained while the local labels use the established Barlow Condensed/Inter/system-CJK hierarchy. Active English, Chinese, and category lines remain readable without clipping at desktop and 390 px.
- **Spacing and layout rhythm:** Both implementations use an approximately 52% active share. Local desktop starts at 692.66 px active versus 333.17 px collapsed; mobile starts at 318.25 px active versus 146.88 px collapsed. The local 14 px gap and square corners intentionally follow the portfolio system.
- **Colors and visual tokens:** Collapsed panels measure `grayscale(1)` and dim `0.35`; the active panel measures `grayscale(0)` and dim `0`. The local `#c7ff00` bar and near-black overlay intentionally replace the reference's white/purple tokens.
- **Image quality and asset fidelity:** The AETHER, VOID, and NOVA raster assets remain sharp, correctly cropped, and project-bound at both viewports. No placeholder, CSS art, emoji, or handcrafted SVG substitute is present.
- **Copy and content:** All existing project names, Chinese titles, indexes, and categories are retained. The active label reveal uses the reference's configured `power3.out` ease, 0.6 second duration, and 0.06 second stagger.
- **Interaction and accessibility:** The middle project starts active. Sequential hover activates all three panels; collapsed panels use opposite 8 degree tilt and non-zero image drift while the active panel is flat. Tab reaches the gallery; ArrowRight advances focus and selection AETHER -> VOID -> NOVA. Clicking the active panel keeps the URL at `#work` and leaves the tab count at one. Focus is visible.
- **Responsiveness:** At 390 x 844, the gallery stacks vertically and each selected panel expands to 318.25 px while the others contract to 146.88 px. Text client and scroll dimensions match, and horizontal overflow is zero at desktop and mobile.
- **Console:** The local desktop and mobile runs emitted zero console errors and zero page errors. The external React Bits page emitted one unrelated 403 resource error; the component imagery and required states still loaded and captured successfully.

### Comparison history

#### Iteration 1 — blocked

- [P2] The mobile gallery used auto height with 160 px minimum-height panels, so `flex-grow` changed but every selected state still measured 160/160/160; selection did not expand vertically.
- [P2] Arrow keys changed selection but did not move focus. Repeated ArrowRight events stayed bound to the first panel and could not select every project.
- Pre-fix evidence: `design/qa/selected-work-accordion-results-pre-fix.json` and the initial mobile capture.

#### Fixes applied

- Gave the mobile gallery a responsive fixed-height range and reduced the panel minimum so flex growth produces a real 318.25/146.88/146.88 vertical expansion at 390 x 844.
- Moved DOM focus to the newly selected panel after ArrowLeft/Right/Up/Down and added regression coverage for sequential keyboard selection.

#### Iteration 2 — passed

- Post-fix evidence: `design/qa/selected-work-accordion-results-post-fix.json` plus the final desktop, mobile, hover, keyboard, and combined comparison captures listed above.
- No actionable P0/P1/P2 findings remain. No component-specific P3 polish is required.
- Final automated verification: 11/11 Vitest tests passed across 2 files; the Vite/Sites production build completed; 4/4 Sites packaging tests passed.
- Local Vite server remains live on port 5174 and the local target returns HTTP 200.

## Final Result

final result: passed

## Hero Particle Text

- QA date: 2026-08-20
- Local target: `http://127.0.0.1:5174/`
- Capture tool: Playwright 1.62 Chromium, headless, device scale factor 1; source browsing was not needed because accepted source evidence already existed locally.
- Viewports: desktop 1440 x 1000; mobile 390 x 844.
- Source formed-state evidence: `design/qa/particle-text-reference-desktop-clean.png` and `design/qa/particle-text-reference-mobile-clean.png`.
- Source pointer-state evidence: `design/qa/particle-text-reference-desktop-hover.png` and `design/qa/particle-text-reference-mobile-hover.png`.
- Local formed-state evidence: `design/qa/hero-particle-local-desktop-formed.png` and `design/qa/hero-particle-local-mobile-formed.png`.
- Local pointer-state evidence: `design/qa/hero-particle-local-desktop-repel.png` and `design/qa/hero-particle-local-mobile-repel.png`.
- Same-viewport combined evidence: `design/qa/hero-particle-comparison-desktop.png` and `design/qa/hero-particle-comparison-mobile.png`; each places source clean beside local formed and source hover beside local repel at native 1x dimensions without cropping or independent scaling.
- Machine-readable browser evidence: `design/qa/hero-particle-results.json`.

### Formed and repel review

- Desktop and mobile local captures waited for `document.fonts.ready`, the particle-ready state, and 2700 ms after navigation before recording the formed state. The local settled particles retain the source's dotted density, white-to-violet glow, readable gather, and subtle idle variation.
- The pointer then moved through the horizontal center of the first headline line over 12 steps; after 700 ms, both viewport captures show a rounded empty cavity with displaced particles around its edge, matching the source interaction behavior.
- The exact two-line DOM order is `塑造视觉，` then `也塑造感知。`; the combined rendered headline is `塑造视觉，也塑造感知。`. All Chinese glyphs remain legible and inside the particle stage.
- There is one decorative Canvas and one visible headline at each viewport. The semantic H1 remains available while its duplicate visual rendering is clipped only after Canvas readiness.
- Visual inspection found no duplicate visible title, clipped glyph, Hero layout overlap, or actionable P0/P1/P2 density, glow, gather, drift, or repel mismatch.

### Browser and mobile interaction results

- Desktop: HTTP 200; Canvas count 1; `scrollWidth === clientWidth === 1440`; no horizontal overflow; zero console errors; zero page errors.
- Mobile: HTTP 200; Canvas count 1; `scrollWidth === clientWidth === 390`; no horizontal overflow; zero console errors; zero page errors.
- Mobile computed `touch-action` is `pan-y pinch-zoom` under a coarse pointer. A synthesized vertical touch drag beginning on the Canvas changed `scrollY` from 0 to 153 px, confirming that the Hero does not block page scrolling.
- Pinch zoom was not synthesized; the computed `touch-action` token is the scoped verification for pinch-zoom allowance.

### Findings and gate

- No production-code fix or visual-only CSS adjustment was required, so there are no before/after correction measurements or new regression assertions for this pass.
- [P3] Evidence limitation: the accepted desktop source clean capture visibly records a less-settled gather moment than its mobile counterpart; the local formed capture intentionally follows the brief's 2400 ms minimum wait and is fully settled. This does not indicate a local defect.
- Automated verification: 21/21 Vitest tests passed across 3 files; the Vite/Sites production build completed; 4/4 Sites packaging tests passed.
- No P0/P1/P2 findings remain.

final result: passed
