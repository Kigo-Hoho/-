# SELECTED WORK Accordion Gallery Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the static SELECTED WORK grid with a React Bits-style GSAP accordion that preserves all existing project content, never navigates, and exposes a future project-detail selection hook.

**Architecture:** Add a reusable `AccordionGallery` component based on the official JS-CSS registry behavior and keep portfolio-specific project mapping in `SelectedWork`. The gallery owns active state, animation, resize measurement, accessibility, and input handling; `SelectedWork` owns existing copy and the optional `onProjectSelect(project, index)` integration point.

**Tech Stack:** React 19, JavaScript, plain CSS, GSAP 3.13, Vitest, Testing Library, Vite 6.

## Global Constraints

- Preserve the existing project index, English title, Chinese title, category, display image, and alt text from `src/content.js`.
- Keep the SELECTED WORK headings and editable-content note unchanged.
- Default to the middle project; hover, focus, click, and arrow keys update the active project.
- Clicking the active project performs no navigation.
- Use only local project imagery; do not hotlink React Bits demo assets.
- Render horizontal panels on desktop and vertical panels at 520 px and below.
- Respect `prefers-reduced-motion`.
- Include the React Bits license notice in source and `dist` output.
- Do not add a visible drawer, modal, route, empty details panel, or new project copy.

---

### Task 1: Install GSAP and add the reusable gallery with interaction tests

**Files:**
- Modify: `package.json`
- Modify: `package-lock.json`
- Modify: `src/test/setup.js`
- Create: `src/components/AccordionGallery/AccordionGallery.jsx`
- Create: `src/components/AccordionGallery/AccordionGallery.css`
- Create: `src/components/AccordionGallery/AccordionGallery.test.jsx`

**Interfaces:**
- Consumes: `items: Array<{ image: string, alt: string, label: string, project?: object }>`.
- Produces: `AccordionGallery({ items, defaultIndex, onSelect, renderLabel, ...visualProps })`.
- Calls: `onSelect(item, index)` after hover, focus, click, or arrow-key selection.

- [ ] **Step 1: Write the failing interaction tests**

Create `src/components/AccordionGallery/AccordionGallery.test.jsx`:

```jsx
import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import AccordionGallery from "./AccordionGallery.jsx";

const items = [
  { image: "/a.webp", alt: "A image", label: "A" },
  { image: "/b.webp", alt: "B image", label: "B" },
  { image: "/c.webp", alt: "C image", label: "C" },
];

describe("AccordionGallery", () => {
  it("starts in the middle and changes active panel without links", () => {
    const onSelect = vi.fn();
    render(
      <AccordionGallery
        items={items}
        defaultIndex={1}
        duration={0}
        onSelect={onSelect}
      />,
    );

    const gallery = screen.getByRole("list", { name: "精选项目交互画廊" });
    const panels = within(gallery).getAllByRole("listitem");
    expect(panels).toHaveLength(3);
    expect(panels[1]).toHaveAttribute("aria-current", "true");
    expect(within(gallery).queryByRole("link")).not.toBeInTheDocument();

    fireEvent.mouseEnter(panels[0]);
    expect(panels[0]).toHaveAttribute("aria-current", "true");
    expect(onSelect).toHaveBeenLastCalledWith(items[0], 0);

    fireEvent.keyDown(panels[0], { key: "ArrowLeft" });
    expect(panels[2]).toHaveAttribute("aria-current", "true");
    expect(onSelect).toHaveBeenLastCalledWith(items[2], 2);

    fireEvent.click(panels[2]);
    expect(panels[2]).toHaveAttribute("aria-current", "true");
    expect(window.location.hash).toBe("");
  });

  it("renders an empty list safely", () => {
    render(<AccordionGallery items={[]} duration={0} />);
    expect(
      screen.getByRole("list", { name: "精选项目交互画廊" }),
    ).toBeEmptyDOMElement();
  });
});
```

- [ ] **Step 2: Run the focused test and confirm the missing component failure**

Run:

```powershell
npm test -- --run src/components/AccordionGallery/AccordionGallery.test.jsx
```

Expected: FAIL because `AccordionGallery.jsx` does not exist.

- [ ] **Step 3: Install the exact upstream dependency**

Run:

```powershell
npm install gsap@^3.13.0
```

Expected: `gsap` appears under `dependencies` and the lockfile records the resolved version.

- [ ] **Step 4: Add deterministic browser API stubs for unit tests**

Extend `src/test/setup.js` without removing the existing cleanup:

```js
class ResizeObserverMock {
  observe() {}
  disconnect() {}
}

Object.defineProperty(window, "ResizeObserver", {
  configurable: true,
  value: ResizeObserverMock,
});

Object.defineProperty(window, "matchMedia", {
  configurable: true,
  value: () => ({
    matches: false,
    addEventListener() {},
    removeEventListener() {},
  }),
});
```

- [ ] **Step 5: Add the official component behavior with the approved adaptations**

Create `AccordionGallery.jsx` from `https://reactbits.dev/r/AccordionGallery-JS-CSS.json`, preserving the official GSAP timeline, flex-grow calculation, tilt, parallax, grayscale, resize measurement, cleanup, and reduced-motion behavior. Apply these explicit interface changes:

```jsx
const AccordionGallery = ({
  items = [],
  defaultIndex = 0,
  onSelect,
  renderLabel,
  ariaLabel = "精选项目交互画廊",
  accentColor = "#ffffff",
  overlayColor = "#060010",
  textColor = "#ffffff",
  height = 460,
  gap = 10,
  radius = 16,
  expandRatio = 0.52,
  orientation = "horizontal",
  duration = 0.6,
  ease = "power3.out",
  parallax = 0.5,
  tilt = 8,
  stagger = 0.06,
  trigger = "hover",
  showLabels = true,
  grayscale = true,
  className = "",
}) => {
  const count = items.length;
  const initialIndex = count
    ? Math.min(Math.max(defaultIndex, 0), count - 1)
    : -1;
  const [active, setActive] = useState(initialIndex);

  const select = useCallback(
    index => {
      if (index < 0 || index >= count) return;
      setActive(index);
      onSelect?.(items[index], index);
    },
    [count, items, onSelect],
  );
```

Use non-navigating panels and the approved label extension:

```jsx
<div ref={rootRef} className={classes} role="list" aria-label={ariaLabel}>
  {items.map((item, index) => {
    const isActive = index === active;
    return (
      <div
        key={item.label ?? index}
        ref={element => (panelRefs.current[index] = element)}
        className={`ag-panel${isActive ? " ag-panel--active" : ""}`}
        role="listitem"
        tabIndex={0}
        aria-current={isActive ? "true" : undefined}
        aria-label={item.label}
        onMouseEnter={() => trigger === "hover" && select(index)}
        onFocus={() => select(index)}
        onClick={() => select(index)}
        onKeyDown={event => handleKeyDown(index, event)}
      >
        <span className="ag-panel__frame">
          <span
            className="ag-panel__media"
            ref={element => (mediaRefs.current[index] = element)}
          >
            <img src={item.image} alt={item.alt || item.label || ""} draggable="false" />
          </span>
          <span className="ag-panel__overlay" aria-hidden="true" />
        </span>
        {showLabels && (
          <span className="ag-panel__label" aria-hidden="true">
            <span
              className="ag-panel__bar"
              ref={element => (barRefs.current[index] = element)}
            />
            <span
              className="ag-panel__text"
              ref={element => (textRefs.current[index] = element)}
            >
              {renderLabel ? renderLabel(item, index) : item.label}
            </span>
          </span>
        )}
      </div>
    );
  })}
</div>
```

Implement arrow-key selection with `select` so wrapping and `onSelect` share one path:

```js
const handleKeyDown = (index, event) => {
  if (!count) return;
  if (event.key === "ArrowRight" || event.key === "ArrowDown") {
    event.preventDefault();
    select((index + 1) % count);
  } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
    event.preventDefault();
    select((index - 1 + count) % count);
  }
};
```

Create `AccordionGallery.css` from the same registry response without changing the upstream class behavior. Keep the official `@media (max-width: 520px)` vertical layout and reduced-motion rule.

- [ ] **Step 6: Run the focused tests**

Run:

```powershell
npm test -- --run src/components/AccordionGallery/AccordionGallery.test.jsx
```

Expected: 2 tests pass.

- [ ] **Step 7: Commit the reusable component**

```powershell
git add portfolio-site/package.json portfolio-site/package-lock.json portfolio-site/src/test/setup.js portfolio-site/src/components/AccordionGallery
git commit -m "feat: add interactive accordion gallery"
```

---

### Task 2: Integrate the gallery into SELECTED WORK without changing content

**Files:**
- Modify: `src/components/SelectedWork.jsx`
- Modify: `src/styles.css`
- Modify: `src/App.test.jsx`

**Interfaces:**
- Consumes: `projects` from `portfolioContent.projects` and optional `onProjectSelect(project, index)`.
- Produces: the existing SELECTED WORK section with one `AccordionGallery` and no project links.

- [ ] **Step 1: Replace the legacy link expectations with failing gallery expectations**

Update the project collection test in `src/App.test.jsx`:

```jsx
it("renders the projects as a non-navigating interactive gallery", () => {
  render(<App />);

  const gallery = screen.getByRole("list", { name: "精选项目交互画廊" });
  const panels = within(gallery).getAllByRole("listitem");
  expect(panels).toHaveLength(portfolioContent.projects.length);
  expect(panels[1]).toHaveAttribute("aria-current", "true");
  expect(within(gallery).queryByRole("link")).not.toBeInTheDocument();

  portfolioContent.projects.forEach(project => {
    expect(screen.getByText(project.index)).toBeInTheDocument();
    expect(screen.getByText(project.title)).toBeInTheDocument();
    expect(screen.getByText(project.chineseTitle)).toBeInTheDocument();
    expect(screen.getByText(project.category)).toBeInTheDocument();
    expect(screen.getByAltText(project.alt)).toHaveAttribute(
      "src",
      project.displayImage,
    );
  });
});
```

- [ ] **Step 2: Run the app test and confirm the legacy links fail the new contract**

Run:

```powershell
npm test -- --run src/App.test.jsx
```

Expected: FAIL because the current section renders `.work__grid` anchors and no named gallery.

- [ ] **Step 3: Map existing project data into `AccordionGallery`**

Replace `SelectedWork.jsx` with the following structure:

```jsx
import AccordionGallery from "./AccordionGallery/AccordionGallery.jsx";
import { SectionHeading } from "./SectionHeading.jsx";

export function SelectedWork({ projects, onProjectSelect }) {
  const items = projects.map(project => ({
    image: project.displayImage,
    alt: project.alt,
    label: `${project.title} / ${project.chineseTitle}`,
    project,
  }));

  return (
    <section className="work section shell" id="work" data-reveal>
      <SectionHeading
        label="精选项目"
        title="SELECTED WORK"
        action={<p className="section-note">CONCEPT PROJECTS / EDITABLE CONTENT</p>}
      />
      <AccordionGallery
        items={items}
        defaultIndex={1}
        accentColor="#c7ff00"
        overlayColor="#050505"
        textColor="#f2f2ef"
        height={640}
        gap={14}
        radius={0}
        expandRatio={0.52}
        duration={0.6}
        ease="power3.out"
        parallax={0.5}
        tilt={8}
        stagger={0.06}
        trigger="hover"
        grayscale
        className="work__accordion"
        onSelect={(item, index) => onProjectSelect?.(item.project, index)}
        renderLabel={({ project }) => (
          <span className="work-project__content">
            <span className="project-card__index">{project.index}</span>
            <span className="project-card__meta">
              <span>
                <strong>{project.title}</strong>
                <b>{project.chineseTitle}</b>
                <small>{project.category}</small>
              </span>
            </span>
          </span>
        )}
      />
    </section>
  );
}
```

- [ ] **Step 4: Replace legacy grid/card CSS with gallery integration styles**

Remove `.work__grid`, `.project-card`, legacy hover-arrow rules, and their responsive overrides. Retain the existing typography selectors by scoping them under `.work-project__content`, then add:

```css
.work__accordion {
  min-height: 640px;
}

.work__accordion .ag-panel__label {
  inset: 0;
  display: block;
}

.work__accordion .ag-panel__bar {
  position: absolute;
  right: 24px;
  bottom: 26px;
  left: auto;
}

.work__accordion .ag-panel__text,
.work-project__content {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
  white-space: normal;
}

.work-project__content .project-card__index {
  position: absolute;
  top: 22px;
  left: 22px;
}

.work-project__content .project-card__meta {
  position: absolute;
  right: 24px;
  bottom: 24px;
  left: 24px;
}

@media (max-width: 520px) {
  .work__accordion {
    min-height: 0;
  }

  .work__accordion .ag-panel {
    min-height: 160px;
  }
}
```

- [ ] **Step 5: Run component and app tests**

Run:

```powershell
npm test -- --run src/components/AccordionGallery/AccordionGallery.test.jsx src/App.test.jsx
```

Expected: all gallery and portfolio tests pass.

- [ ] **Step 6: Commit the SELECTED WORK integration**

```powershell
git add portfolio-site/src/components/SelectedWork.jsx portfolio-site/src/styles.css portfolio-site/src/App.test.jsx
git commit -m "feat: make selected work interactive"
```

---

### Task 3: Retain the React Bits license in source and build output

**Files:**
- Create: `public/THIRD_PARTY_NOTICES.md`

**Interfaces:**
- Produces: `dist/client/THIRD_PARTY_NOTICES.md` through Vite's existing static asset copy.

- [ ] **Step 1: Confirm the notice is absent before implementation**

Run:

```powershell
Test-Path -LiteralPath dist/client/THIRD_PARTY_NOTICES.md
```

Expected: `False`.

- [ ] **Step 2: Add the official notice as a Vite public asset**

Create `public/THIRD_PARTY_NOTICES.md` containing the React Bits project URL and the complete text from `https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md`.

- [ ] **Step 3: Build and verify the notice is distributed without changing protected Sites files**

Run:

```powershell
npm run build
if (-not (Test-Path -LiteralPath dist/client/THIRD_PARTY_NOTICES.md)) { exit 1 }
npm run test:sites
```

Expected: build succeeds, the notice exists under `dist/client`, all 4 Sites tests pass, and `scripts/prepare-sites-build.mjs` plus `tests/sites-worker.test.mjs` remain unchanged.

- [ ] **Step 4: Commit the license asset**

```powershell
git add portfolio-site/public/THIRD_PARTY_NOTICES.md
git commit -m "docs: retain React Bits license notice"
```

---

### Task 4: Run browser QA and final verification

**Files:**
- Modify: `design-qa.md`
- Create or update: `design/qa/selected-work-accordion-desktop.png`
- Create or update: `design/qa/selected-work-accordion-mobile.png`

**Interfaces:**
- Consumes: the completed gallery and local Vite preview.
- Produces: browser evidence and final acceptance status.

- [ ] **Step 1: Run the complete automated suite**

Run:

```powershell
npm test -- --run
npm run test:sites
npm run build
```

Expected: all Vitest tests, all 4 Sites tests, and the Vite build pass.

- [ ] **Step 2: Start the local preview and inspect the reference interaction**

Run the existing local app with `npm run dev`, open `http://127.0.0.1:5174/#work`, and compare against `https://www.reactbits.dev/components/accordion-gallery`.

At desktop width, verify the middle project starts expanded; hover all three panels in sequence; confirm contracted panels use grayscale, dimming, opposite tilt, and subtle image parallax; confirm the active label transition follows the official easing and timing.

- [ ] **Step 3: Verify input behavior and mobile layout**

At desktop width, use Tab and arrow keys to select each panel and click the active panel; confirm no URL or tab changes. At 390 × 844, verify panels stack vertically, selection expands vertically, all text remains readable, and horizontal overflow is zero.

- [ ] **Step 4: Capture evidence and update `design-qa.md`**

Save desktop and mobile screenshots under `design/qa/`. Add a new SELECTED WORK Accordion Gallery section to `design-qa.md` recording the reference URL, viewports, tested states, console status, overflow result, and any remaining P3-only polish. Set `final result: passed` only when there are no P0/P1/P2 issues.

- [ ] **Step 5: Commit the QA evidence**

```powershell
git add portfolio-site/design-qa.md portfolio-site/design/qa/selected-work-accordion-desktop.png portfolio-site/design/qa/selected-work-accordion-mobile.png
git commit -m "test: verify selected work accordion gallery"
```
