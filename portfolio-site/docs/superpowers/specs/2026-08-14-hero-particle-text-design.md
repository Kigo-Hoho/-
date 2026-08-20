# Hero Particle Text Design

## Goal

Apply the interaction and visual behavior of the official React Bits Particle Text demo to the Hero headline while preserving the portfolio's existing headline copy and surrounding Hero content.

The visible and accessible headline remains sourced from `portfolioContent.hero.titleLines`:

- `塑造视觉，`
- `也塑造感知。`

No navigation, eyebrow, CTA, role statement, video, or other Hero copy changes are in scope.

## Approved Interaction

The user selected the source demo's mount-triggered behavior:

1. On page load, particles begin scattered and gather into the headline.
2. Pointer proximity repels nearby particles.
3. Repelled particles return to their text targets after the pointer moves away.
4. The sequence does not require hover or click to reveal the headline.

## Source Evidence

Reference URL: <https://www.reactbits.dev/text-animations/particle-text>

Captured states:

- `design/qa/particle-text-reference-desktop-clean.png`
- `design/qa/particle-text-reference-desktop-hover.png`
- `design/qa/particle-text-reference-mobile-clean.png`
- `design/qa/particle-text-reference-mobile-hover.png`

The live JS-CSS registry item is `ParticleText-JS-CSS`. It contains one JSX file and one CSS file and currently declares no package or registry dependencies.

## Visual Configuration

Match the captured demo's behavior and tuning:

- trigger: `mount`
- particle size: `2.2`
- density: `4`
- primary color: `#f8fafc`
- highlight color: `#8b5cf6`
- scatter: `190`
- gather duration: `1600ms`
- stagger: `420ms`
- pointer repel: `42`
- repel radius: `120`
- idle drift: `0.8`
- glow: enabled
- font weight: `800`

The existing two-line Hero composition remains. A single Hero particle stage samples both lines into one canvas so the page does not run two independent perpetual animation loops.

Desktop keeps the current large editorial scale and line break. Mobile preserves the same two-line order while fitting within the existing Hero content column.

## Component Architecture

### `ParticleText`

Add a local JS-CSS canvas component based on the official React Bits registry source. Preserve the upstream public API and motion behavior, with one scoped adaptation: the text sampler accepts an array of display lines so the current two-line Hero composition can be rendered in one canvas.

The component owns:

- canvas sizing and device-pixel-ratio handling;
- font loading and glyph sampling;
- particle gather, drift, glow, and pointer repulsion;
- resize resampling;
- reduced-motion behavior;
- animation cleanup on unmount.

### `Hero`

`Hero` continues to receive `identity` and `hero`. It renders:

- one semantic `<h1 id="hero-title">` containing the unchanged two lines;
- one decorative particle stage fed from the same `hero.titleLines` data;
- the existing eyebrow, CTA, and aside content unchanged.

The semantic heading is visually hidden only when the particle stage is present. The particle stage is `aria-hidden="true"` to prevent duplicate announcements.

## Responsive And Input Behavior

- Desktop pointer movement uses the official repel interaction.
- Coarse-pointer devices retain vertical page scrolling and pinch zoom with an app-level `touch-action: pan-y pinch-zoom` override.
- Canvas sizing responds to Hero width changes without horizontal overflow.
- `prefers-reduced-motion: reduce` produces the formed headline immediately and disables disruptive scatter/repel motion, following the component's existing reduced-motion branch.

## Failure And Fallback Behavior

- The semantic `<h1>` always remains in the DOM.
- If Canvas 2D is unavailable, the component exits without throwing; the fallback heading becomes visually available through a capability class/state rather than leaving the Hero title blank.
- Font sampling waits for `document.fonts` when supported and falls back to the existing heading font stack.

## Testing

Follow TDD:

1. Add failing Hero/App assertions for the unchanged headline, particle stage configuration, one canvas stage, and no duplicate accessible headline.
2. Add failing component tests for line input, Canvas-unavailable fallback, and reduced-motion-safe initialization where practical in jsdom.
3. Implement the minimum production changes to make the tests pass.
4. Run the complete Vitest suite, production build, and Sites packaging tests.

## Visual Acceptance

Using the already approved Playwright browser workflow:

- capture source and local Hero at the same desktop and mobile viewport sizes;
- capture the local formed state and pointer-repel state;
- verify the title text and line order remain unchanged;
- verify no horizontal overflow, console errors, clipped particles, blocked mobile scrolling, or hidden fallback title;
- update `design-qa.md` and require `final result: passed` before handoff.

## Licensing

Retain the existing React Bits third-party notice in `public/THIRD_PARTY_NOTICES.md` and its production build output. Do not remove or weaken the notice.

## Out Of Scope

- Changing Hero copy or punctuation.
- Changing navigation, CTA behavior, video background, or the rest of the page.
- Adding a replay button or new control surface.
- Deploying the site.
