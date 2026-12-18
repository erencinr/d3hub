# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

## d3hub

- The brand is lowercase d3hub. The Turkish landing page introduces training for teachers.
- The supplied image guides the layout. Keep the centered brand, large left headline and call to action, and a cube grid on the right. Use a distinct palette and education, teaching and technology icons.
- Keep exactly three rows and three columns even on phones. The squares should turn like cubes.
- Keep the grid compact and visually secondary to the title. Use understated line icons and a restrained palette. Avoid oversized tiles, rainbow fills, AI-style sparkle accents and cartoon robots.
- Keep the cubes moving at a brisk cadence. Start within the first second and turn one tile roughly every 1.5 seconds.
- The header uses the full d3hub logo, while the center tile and favicon use the standalone symbol. Match the soft curves of the supplied d3hub lettering where possible.
- The user wants the d and 3 to form the volume of the cube themselves, as in the isometric approach in [Alex Tass’s Behance example](https://www.behance.net/gallery/54592853/10-years-100-logo-design-projects/modules/322012985). Avoid letters printed on solid cube faces. The previous `brand/d3hub-kup` variants were declined.
- The user liked the shape of B (Kesit) and chose navy and blue in place of the original multicolor palette. Preserve its SVG geometry and black wordmark in `brand/d3-form/b`.
- D (Çizgi) is a trial based on the user's Academy reference. The d turns into the roof and the 3 shares the cube's right edge. The navy files are in `brand/d3hub-cizgi`.
- E (Ayraç) and F (Mavi) share the folded cube, lower bookmark cut and navy lettering. E uses turquoise, red and orange. F uses blues. Keep the options selectable in `.qa/kup.html?form` while the user compares them.
- G (Palet) preserves the Ayraç geometry and uses the six swatches and navy background from the conference poster. The sampled colors are in `brand/tasarim.md`.
- The user selected the original line drawing in `brand/originals/d3-cizgi-taslak.png`. For H, keep its heavier outline and original gaps. The user wants only the cube in dark blue, with a subtle gradient based on the d3hub navy background (#010834). Keep the wordmark solid navy. The current files are in `brand/d3hub-koyu-mavi`. The previous light blue files remain in `brand/d3hub-mavi`.

## Yayın

- d3hub.com.tr is served from Natro hosting (IP 94.73.147.77). Deploy by running `npx vite build`, zipping the contents of `dist/client` and extracting them into the hosting root through Natro's file manager. Asset paths are relative (`base: "./"`).
- The repo `erencinr/d3hub` still deploys to GitHub Pages at https://www.erencinar.com/d3hub/ on every push to `main`, without a custom domain.
- On 2026-12-18 the .tr registry still delegated d3hub.com.tr to the unresolvable ns1/ns2.egitimdeteknoloji.com. The nameservers were resubmitted as ns1/ns2.natrohost.com in Natro, which must propagate before the domain works.
- `brand/` and `.qa/` are local drafts and stay out of the repo. `public/brand/` is the site's logo files and must stay in it.
