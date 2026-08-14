# SELECTED WORK Accordion Gallery Design

## Goal

Replace the current static `SELECTED WORK` card grid with an interactive gallery that reproduces the behavior of the React Bits Accordion Gallery while preserving the portfolio's existing project images and copy.

The initial version is an interaction shell. It will not navigate away from the page or display an empty project-detail panel. A later iteration can attach case-study content to the selected project without replacing the gallery.

## Reference and licensing

- Behavioral reference: `https://www.reactbits.dev/components/accordion-gallery`
- Source reference: `https://reactbits.dev/r/AccordionGallery-JS-CSS.json`
- Variant: JavaScript and plain CSS
- Upstream runtime dependency: `gsap@^3.13.0`
- React Bits' copyright and permission notice must remain in the repository and be included in distributable build output.
- The component is used as part of this portfolio website and must not be redistributed or sold as a standalone component.

## Preserved content

The integration must continue to render every existing project field from `src/content.js`:

- project index
- English title
- Chinese title
- category
- display image
- accessible image alternative text

The `SELECTED WORK` section heading, Chinese section label, and editable-content note remain unchanged.

## Interaction design

- The three project panels appear in one horizontal accordion on desktop.
- The middle project is active on initial render.
- The active panel expands while the other panels contract.
- Inactive panels use the upstream grayscale, dimming, parallax, and opposing 3D tilt treatment.
- Moving the pointer onto a panel activates it on hover-capable devices.
- Focusing a panel activates it for keyboard users.
- Clicking an inactive panel activates it.
- Clicking the active panel keeps it active and performs no navigation.
- Arrow Right and Arrow Down select the next project; Arrow Left and Arrow Up select the previous project, wrapping at either end.
- Project metadata appears only on the active panel and uses the current portfolio typography and information hierarchy.
- Motion respects `prefers-reduced-motion`; state changes remain functional with animation duration reduced to zero.

## Responsive behavior

- Desktop and tablet use the horizontal gallery and the React Bits perspective treatment.
- At narrow mobile widths, panels stack vertically, perspective is removed, and each panel retains a usable minimum hit area.
- The active mobile panel expands vertically rather than becoming a narrow horizontal strip.
- Images remain locally hosted and use cover cropping; there are no hotlinked reference assets.

## Component architecture

### `AccordionGallery`

A reusable local component based on the official JS-CSS registry source. It owns active-index state, GSAP timelines, resize measurement, pointer/focus/keyboard activation, reduced-motion behavior, and panel layout.

Its public interface accepts:

- `items`: normalized project data
- visual and motion settings matching the upstream component
- `defaultIndex`
- `onSelect`: reserved callback for future detail content
- `renderLabel`: renders the portfolio's existing multi-line metadata without coupling the component to `portfolioContent`

No item is rendered as an anchor in this version.

### `SelectedWork`

Maps existing project objects to gallery items, provides the project-specific label renderer, and receives the selected project through `onSelect`. It does not render a detail panel yet. This boundary allows a future drawer, modal, or inline case-study area to consume the selected project without changing gallery internals.

### Styling

The upstream layout and animation CSS remain isolated with the component. Small portfolio-specific label styles live with the existing site styles or under a dedicated integration class so the reference behavior is not accidentally changed.

## Accessibility

- The gallery exposes a named list of project panels.
- Each panel is keyboard focusable and has an accessible name derived from the project title.
- Active state is exposed with `aria-current`.
- Images preserve their existing alternative text.
- Visible metadata is not duplicated unnecessarily for assistive technology.
- Focus-visible styling uses the portfolio accent color.
- The section keeps its existing semantic heading structure.

## Data flow and future content entry

`portfolioContent.projects` remains the single source of project text and images. `SelectedWork` normalizes the entries and passes them to `AccordionGallery`. When selection changes, `onSelect(project, index)` is called. The initial site stores or ignores that selection without rendering an empty area; later project detail fields can be added to `portfolioContent.projects` and consumed by a new detail view.

## Failure handling

- An empty `items` array renders no panels and must not create an invalid active index.
- The default index is clamped to the available item range.
- Resize observation and GSAP timelines are cleaned up on unmount.
- Missing optional detail data does not affect the gallery.
- Existing local images remain the fallback content source; the implementation introduces no remote media dependency.

## Testing and acceptance criteria

Automated tests must verify:

- all existing project text and images still render
- the middle project is active initially
- hover, focus, click, and arrow-key input update the active project
- clicking the active project does not navigate
- no project card is rendered with an external target or image-file link
- the future `onSelect` entry point receives the selected project
- the production build succeeds

Manual browser QA must verify:

- the expansion ratio, easing, tilt, parallax, grayscale, dimming, and label transition match the official reference closely
- desktop layout works at the site's approximately 1700 px content width
- mobile layout works at 390 × 844
- there are no console errors and the rest of the section layout remains unchanged

## Non-goals

- No project drawer, modal, case-study page, or inline details in this iteration.
- No changes to project copy, images, section headings, navigation, About, Capabilities, or Contact.
- No new visual assets beyond the existing local project images.
- No deployment or publication changes.
