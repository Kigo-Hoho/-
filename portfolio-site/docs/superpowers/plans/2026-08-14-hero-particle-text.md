# Hero Particle Text Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Recreate the official React Bits Particle Text mount, gather, drift, glow, and pointer-repel effect on the unchanged two-line Hero headline `塑造视觉，` / `也塑造感知。`.

**Architecture:** Vendor the official JS-CSS Particle Text registry source locally, then add a narrowly tested multiline sampler and one-shot readiness callback so one canvas can render both existing Hero lines and preserve a real fallback heading. `Hero` remains the owner of content and accessibility; the canvas is decorative, while the existing `<h1>` remains the only accessible headline and stays visible whenever Canvas 2D is unavailable.

**Tech Stack:** React 19, Vite 6, JavaScript, plain CSS, Canvas 2D, Vitest, Testing Library, Playwright CLI.

## Global Constraints

- Preserve `portfolioContent.hero.titleLines` exactly: `塑造视觉，` and `也塑造感知。`.
- Use one canvas and one animation loop for both headline lines.
- Use the approved `mount` trigger with `particleSize={2.2}`, `density={4}`, `color="#f8fafc"`, `highlightColor="#8b5cf6"`, `scatter={190}`, `gatherDuration={1600}`, `stagger={420}`, `pointerRepel={42}`, `repelRadius={120}`, `idleDrift={0.8}`, `fontWeight={800}`, and `glow`.
- Do not change the Hero eyebrow, CTA, video, aside copy, navigation, or any section outside the Hero.
- Keep one semantic `<h1 id="hero-title">`; the particle stage must be `aria-hidden="true"`.
- Keep vertical scrolling and pinch zoom available on coarse pointers with `touch-action: pan-y pinch-zoom`.
- Canvas failure must leave the original headline visibly rendered and must not throw.
- Preserve `public/THIRD_PARTY_NOTICES.md` and confirm it remains in `dist/client`.
- Do not modify protected Sites files: `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, or `tests/sites-worker.test.mjs`.
- Source evidence and expected states are defined in `docs/superpowers/specs/2026-08-14-hero-particle-text-design.md`.

---

### Task 1: Vendor And Adapt The ParticleText Renderer

**Files:**
- Create: `src/components/ParticleText/ParticleText.jsx`
- Create: `src/components/ParticleText/ParticleText.css`
- Create: `src/components/ParticleText/ParticleText.test.jsx`
- Modify: `src/test/setup.js`

**Interfaces:**
- Consumes: `text: string | string[]` plus the official Particle Text numeric, color, font, trigger, `glow`, `className`, and `style` props.
- Produces: default export `ParticleText`; optional `onReady: () => void` fires once after Canvas 2D is acquired and both lines have been sampled; DOM classes `.particle-text`, `.particle-text__canvas`, and `.particle-text__sr` remain available to `Hero` and CSS.

- [ ] **Step 1: Fetch and record the live registry baseline**

Run from `portfolio-site`:

```powershell
$response = Invoke-WebRequest -Uri 'https://reactbits.dev/r/ParticleText-JS-CSS.json' -Proxy 'http://127.0.0.1:7897' -UseBasicParsing -TimeoutSec 60
$json = $response.Content | ConvertFrom-Json
$json.dependencies
$json.registryDependencies
$json.files | Select-Object path
```

Expected: two files (`ParticleText/ParticleText.jsx`, `ParticleText/ParticleText.css`) and no package or registry dependencies.

- [ ] **Step 2: Add the unmodified official JS-CSS files**

Copy the two registry `content` values to the corresponding local files. Before adaptation, compare the local UTF-8 bytes against the registry values and record both SHA-256 hashes in the task report.

- [ ] **Step 3: Write failing multiline and readiness tests**

In `src/components/ParticleText/ParticleText.test.jsx`, install a real Canvas 2D seam by replacing only the browser boundary:

```jsx
import { act, render, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import ParticleText from "./ParticleText.jsx";

const makeContext = () => ({
  setTransform: vi.fn(),
  clearRect: vi.fn(),
  fillRect: vi.fn(),
  fillText: vi.fn(),
  getImageData: vi.fn(() => ({ data: new Uint8ClampedArray(400 * 200 * 4) })),
  measureText: vi.fn(value => ({ width: value.length * 80 })),
  save: vi.fn(),
  restore: vi.fn(),
  beginPath: vi.fn(),
  arc: vi.fn(),
  fill: vi.fn(),
});

describe("ParticleText", () => {
  beforeEach(() => {
    vi.spyOn(HTMLCanvasElement.prototype, "getBoundingClientRect").mockReturnValue({
      width: 800,
      height: 360,
      top: 0,
      left: 0,
      right: 800,
      bottom: 360,
      x: 0,
      y: 0,
      toJSON() {},
    });
  });

  it("samples every supplied display line into one canvas", async () => {
    const context = makeContext();
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(context);

    const { container } = render(
      <ParticleText text={["塑造视觉，", "也塑造感知。"]} />,
    );

    await waitFor(() => {
      expect(context.fillText).toHaveBeenCalledWith("塑造视觉，", expect.any(Number), expect.any(Number));
      expect(context.fillText).toHaveBeenCalledWith("也塑造感知。", expect.any(Number), expect.any(Number));
    });
    expect(container.querySelectorAll("canvas")).toHaveLength(1);
  });

  it("announces readiness once after a usable canvas is sampled", async () => {
    const context = makeContext();
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(context);
    const onReady = vi.fn();

    render(<ParticleText text={["A", "B"]} onReady={onReady} />);

    await waitFor(() => expect(onReady).toHaveBeenCalledTimes(1));
    await act(async () => window.dispatchEvent(new Event("resize")));
    expect(onReady).toHaveBeenCalledTimes(1);
  });

  it("does not report readiness when Canvas 2D is unavailable", async () => {
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
    const onReady = vi.fn();

    render(<ParticleText text={["A", "B"]} onReady={onReady} />);

    await act(async () => Promise.resolve());
    expect(onReady).not.toHaveBeenCalled();
  });
});
```

Extend `src/test/setup.js` with deterministic `requestAnimationFrame`, `cancelAnimationFrame`, and `document.fonts` shims only when jsdom does not provide them. Define the default `HTMLCanvasElement.prototype.getContext` test implementation as `() => null` to suppress jsdom's not-implemented error while preserving the real fallback path; each renderer test replaces that boundary with its own working context.

- [ ] **Step 4: Run the renderer tests and verify the intended RED state**

Run:

```powershell
npm test -- --run src/components/ParticleText/ParticleText.test.jsx
```

Expected: FAIL because upstream treats the array as one value and has no `onReady` contract. The failure must be an assertion failure, not a syntax or module-resolution error.

- [ ] **Step 5: Add the minimal multiline sampler**

Inside `ParticleText.jsx`, normalize once per render:

```jsx
const textLines = Array.isArray(text) ? text : [text];
const accessibleText = textLines.join("");
```

Replace the single-line measurement and `fillText` operation with a centered multiline layout. Use the existing resolved font size as the maximum, shrink until the widest line fits the available width, then use `lineHeight = resolvedSize * 0.92` and center the block vertically:

```jsx
const widestLine = Math.max(...textLines.map(line => measureContext.measureText(line).width));
const blockHeight = resolvedSize * 0.92 * textLines.length;
const firstBaseline = (height - blockHeight) / 2 + resolvedSize * 0.8;

textLines.forEach((line, index) => {
  measureContext.fillText(
    line,
    width / 2,
    firstBaseline + index * resolvedSize * 0.92,
  );
});
```

Keep the upstream particle sampling, gather, repel, reduced-motion, resize, and cleanup logic unchanged around this layout.

- [ ] **Step 6: Add one-shot readiness without changing motion behavior**

Add `onReady` to the props and use a ref to call it once after text sampling completes with a usable context:

```jsx
const readyRef = useRef(false);

if (!readyRef.current) {
  readyRef.current = true;
  onReady?.();
}
```

Use `accessibleText` for the existing `aria-label` and screen-reader span so string callers behave exactly as upstream while array callers receive coherent text.

- [ ] **Step 7: Run the renderer tests and full suite**

Run:

```powershell
npm test -- --run src/components/ParticleText/ParticleText.test.jsx
npm test -- --run
```

Expected: renderer tests PASS and the existing 14 tests remain green with no unhandled animation or Canvas errors.

- [ ] **Step 8: Commit Task 1**

```powershell
git add -- src/components/ParticleText/ParticleText.jsx src/components/ParticleText/ParticleText.css src/components/ParticleText/ParticleText.test.jsx src/test/setup.js
git -c user.name='李留豪' -c user.email='2920177737@qq.com' commit -m 'feat: add multiline particle text renderer'
```

---

### Task 2: Integrate ParticleText Into The Hero

**Files:**
- Modify: `src/components/Hero.jsx`
- Modify: `src/styles.css`
- Modify: `src/App.test.jsx`

**Interfaces:**
- Consumes: `ParticleText({ text: string[], onReady?: () => void, ...officialProps })` from Task 1 and `hero.titleLines` from `content.js`.
- Produces: `.hero__headline`, `.hero__headline--particle-ready`, `.hero__particle-stage`, and the unchanged accessible `#hero-title` heading.

- [ ] **Step 1: Write failing Hero integration tests**

Add focused tests to `src/App.test.jsx`:

```jsx
it("keeps one accessible headline while rendering one decorative particle stage", () => {
  const { container } = render(<App />);
  const heading = screen.getByRole("heading", {
    level: 1,
    name: portfolioContent.hero.titleLines.join(""),
  });
  const stage = container.querySelector(".hero__particle-stage");

  expect(heading).toHaveTextContent(portfolioContent.hero.titleLines.join(""));
  expect(stage).toHaveAttribute("aria-hidden", "true");
  expect(stage.querySelectorAll("canvas")).toHaveLength(1);
  expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
});

it("uses the approved mount-triggered Particle Text configuration", () => {
  const { container } = render(<App />);
  const particleText = container.querySelector(".hero__particle-stage .particle-text");

  expect(particleText).toHaveAttribute(
    "aria-label",
    portfolioContent.hero.titleLines.join(""),
  );
  expect(container.querySelector(".hero__particle-stage")).toHaveAttribute(
    "data-trigger",
    "mount",
  );
});
```

Add a Canvas-unavailable case which temporarily stubs `getContext` to `null` and asserts `.hero__headline` does not receive `.hero__headline--particle-ready`.

- [ ] **Step 2: Run the Hero tests and verify RED**

Run:

```powershell
npm test -- --run src/App.test.jsx
```

Expected: FAIL because `.hero__particle-stage` and the particle-ready class do not exist.

- [ ] **Step 3: Integrate the renderer without changing copy**

Update `Hero.jsx` to keep the existing heading and add the decorative stage:

```jsx
import { useState } from "react";
import { ArrowRight } from "@phosphor-icons/react";
import ParticleText from "./ParticleText/ParticleText.jsx";

export function Hero({ identity, hero }) {
  const [particleReady, setParticleReady] = useState(false);

  return (
    // existing section/video/veil
    <div className={`hero__headline${particleReady ? " hero__headline--particle-ready" : ""}`}>
      <h1 id="hero-title">
        {hero.titleLines.map(line => <span key={line}>{line}</span>)}
      </h1>
      <div className="hero__particle-stage" data-trigger="mount" aria-hidden="true">
        <ParticleText
          text={hero.titleLines}
          particleSize={2.2}
          density={4}
          color="#f8fafc"
          highlightColor="#8b5cf6"
          scatter={190}
          gatherDuration={1600}
          stagger={420}
          pointerRepel={42}
          repelRadius={120}
          idleDrift={0.8}
          trigger="mount"
          fontSize="var(--hero-particle-font-size)"
          fontWeight={800}
          fontFamily="Noto Sans SC, sans-serif"
          onReady={() => setParticleReady(true)}
          glow
        />
      </div>
    </div>
    // existing CTA and aside
  );
}
```

Do not duplicate the headline in any other accessible node.

- [ ] **Step 4: Add scoped Hero layout and fallback CSS**

Import `ParticleText.css` from the component. In `styles.css`, replace direct layout ownership on `.hero h1` with a fixed headline stage that preserves the original width and margin:

```css
.hero__headline {
  --hero-particle-font-size: clamp(4.75rem, 9.2vw, 10.5rem);
  position: relative;
  width: min(860px, 100%);
  height: clamp(250px, 28vw, 350px);
  margin: 0 0 clamp(42px, 8vh, 82px);
}

.hero__headline h1 {
  position: relative;
  z-index: 1;
  margin: 0;
}

.hero__headline--particle-ready h1 {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.hero__particle-stage {
  position: absolute;
  inset: 0;
}

.hero__particle-stage .particle-text {
  min-height: 0;
}

@media (pointer: coarse) {
  .hero__particle-stage .particle-text {
    touch-action: pan-y pinch-zoom;
  }
}
```

At `max-width: 720px`, set `.hero__headline` to `height: clamp(190px, 62vw, 260px)` and set `--hero-particle-font-size: clamp(3.5rem, 18vw, 5.75rem)`. The existing `fontSize="var(--hero-particle-font-size)"` prop consumes that responsive value; do not create a second renderer.

- [ ] **Step 5: Run Hero and full regression tests**

Run:

```powershell
npm test -- --run src/App.test.jsx
npm test -- --run
```

Expected: all tests PASS; the existing title, CTA, project gallery, contact, and reveal tests remain unchanged and green.

- [ ] **Step 6: Commit Task 2**

```powershell
git add -- src/components/Hero.jsx src/styles.css src/App.test.jsx
git -c user.name='李留豪' -c user.email='2920177737@qq.com' commit -m 'feat: animate the hero headline with particles'
```

---

### Task 3: Run Visual Fidelity And Interaction QA

**Files:**
- Modify: `design-qa.md`
- Create: `design/qa/hero-particle-local-desktop-formed.png`
- Create: `design/qa/hero-particle-local-desktop-repel.png`
- Create: `design/qa/hero-particle-local-mobile-formed.png`
- Create: `design/qa/hero-particle-local-mobile-repel.png`
- Create: `design/qa/hero-particle-comparison-desktop.png`
- Create: `design/qa/hero-particle-comparison-mobile.png`
- Create: `design/qa/hero-particle-results.json`

**Interfaces:**
- Consumes: reference captures from the design spec and the running local site at `http://127.0.0.1:5174/`.
- Produces: visual comparison evidence plus a blocking `design-qa.md` result.

- [ ] **Step 1: Start or confirm the local server**

Run:

```powershell
npm run dev
```

Expected: Vite serves `http://127.0.0.1:5174/` with HTTP 200. Reuse the current server if it already owns the port.

- [ ] **Step 2: Capture desktop formed and repel states**

Using the already approved Playwright CLI, open the local page at `1440 x 1000`, wait for fonts and at least `2400ms` after Hero mount, and save the formed screenshot. Move the pointer through the center of the first headline line, wait `500-900ms`, and save the repel screenshot.

Record in JSON:

```json
{
  "viewport": "1440x1000",
  "headline": "塑造视觉，也塑造感知。",
  "canvasCount": 1,
  "horizontalOverflow": false,
  "consoleErrors": [],
  "pageErrors": []
}
```

- [ ] **Step 3: Capture mobile formed and repel states**

Repeat at `390 x 844`. In addition to screenshots, drag vertically starting on the particle canvas and verify the page scroll position changes. Pinch zoom cannot be fully synthesized reliably; verify computed `touch-action` contains both `pan-y` and `pinch-zoom`.

- [ ] **Step 4: Create same-viewport comparison images**

Place the existing source clean/hover capture beside the matching local formed/repel capture at each viewport. Inspect the combined images, not the screenshots independently.

Acceptance:

- source-like particle density, glow, gather, drift, and pointer hole;
- exact existing Chinese copy and two-line order;
- no clipped glyphs, horizontal overflow, blocked mobile scroll, duplicate visible title, or layout overlap;
- no local console or page errors.

- [ ] **Step 5: Fix P0/P1/P2 mismatches with a regression-first loop**

For each behavioral issue, add a failing Vitest assertion before changing production code. For purely visual spacing or sizing mismatches, record the measured before/after values in `design-qa.md`, make one scoped CSS change, then recapture both affected local and comparison states. Stop polishing at P3.

- [ ] **Step 6: Update the blocking QA report**

Append a dedicated `Hero Particle Text` section to `design-qa.md` with:

- source and local evidence paths;
- desktop/mobile viewport sizes;
- formed and repel state results;
- overflow, console, page-error, Canvas count, and touch-action results;
- any P3 follow-up notes;
- the exact line `final result: passed` only after all P0/P1/P2 findings are resolved.

- [ ] **Step 7: Commit Task 3**

```powershell
git add -- design-qa.md design/qa/hero-particle-*.png design/qa/hero-particle-results.json
git -c user.name='李留豪' -c user.email='2920177737@qq.com' commit -m 'test: verify hero particle text fidelity'
```

---

### Task 4: Verify, Review, And Update The Existing Draft PR

**Files:**
- Verify only: `public/THIRD_PARTY_NOTICES.md`
- Verify only: `dist/client/THIRD_PARTY_NOTICES.md`
- Verify only: protected Sites files listed in Global Constraints

**Interfaces:**
- Consumes: Tasks 1-3 committed on `codex/selected-work-accordion`.
- Produces: a reviewed, pushed branch updating <https://github.com/Kigo-Hoho/-/pull/1>.

- [ ] **Step 1: Run the complete verification suite**

Run:

```powershell
npm test -- --run
npm run build
npm run test:sites
```

Expected: all Vitest tests pass, Vite/Sites build exits 0, and all 4 Sites packaging tests pass.

- [ ] **Step 2: Verify license retention and protected-file scope**

Run:

```powershell
Test-Path public/THIRD_PARTY_NOTICES.md
Test-Path dist/client/THIRD_PARTY_NOTICES.md
git diff --name-only eeac776..HEAD -- .openai/hosting.json worker/index.js scripts/prepare-sites-build.mjs tests/sites-worker.test.mjs
```

Expected: both notice checks are `True`; the protected-file diff is empty.

- [ ] **Step 3: Request whole-feature code review**

Generate a review package for the range `bd5f1b6..HEAD` and request a fresh read-only reviewer. Fix every Critical and Important issue, rerun the affected tests, and obtain a final `Ready to merge? Yes` verdict.

- [ ] **Step 4: Verify the live local preview one final time**

Run:

```powershell
(Invoke-WebRequest -Uri 'http://127.0.0.1:5174/' -UseBasicParsing -TimeoutSec 10).StatusCode
```

Expected: `200`. Keep the preview open at `http://127.0.0.1:5174/` for handoff.

- [ ] **Step 5: Push the verified commits to the existing Draft PR branch**

Use the working GitHub proxy for this environment:

```powershell
git -c http.proxy=http://127.0.0.1:7897 push origin codex/selected-work-accordion
```

Expected: the push succeeds and Draft PR #1 updates without creating a second PR.

- [ ] **Step 6: Confirm the remote PR state**

```powershell
$env:HTTPS_PROXY='http://127.0.0.1:7897'
& 'C:\Program Files\GitHub CLI\gh.exe' pr view 1 --repo 'Kigo-Hoho/-' --json url,state,isDraft,baseRefName,headRefName
```

Expected: `state` is `OPEN`, `isDraft` is `true`, base is `codex/obsidian-portfolio`, and head is `codex/selected-work-accordion`.
