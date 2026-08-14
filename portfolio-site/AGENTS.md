# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

## Selected Visual Direction

- Source of truth: `design/reference/obsidian-editorial-reference.png`.
- Direction: option 1, an obsidian editorial portfolio with oversized condensed typography, near-black image-led sections, thin dividers, minimal radii, and restrained acid-lime accents.
- This first version intentionally uses editable sample design content because the supplied resume describes AI engineering rather than design work.
- Keep portfolio copy and project metadata centralized in `src/content.js` so later resume and project updates do not require layout changes.
- Do not publish the birth date or phone number found in the supplied resume.
- Rebuild `SELECTED WORK` with the React Bits Accordion Gallery interaction: preserve all current project copy and imagery, keep the selected panel expanded without navigation, and expose a future project-detail content entry point without rendering an empty detail surface yet.
