# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

## d3hub

- d3hub provides teacher training. The homepage should speak to individual teachers, principals and school owners. TeacherX is a business reference only.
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

- Current live look (2026-12-18, the "EDK renkleri" version first made directly on egitimdedegisim.com/d3hub): navy #0c2567 background, white text, white explore button with a yellow #ffd400 hover, and a distinct bright color on each tile (cyan, blue, purple, pink, orange, yellow, green, blue). The header and the center tile use only the d3hub wordmark (`d3hub-wordmark.svg`) with no cube; the header copy is turned white with a CSS filter and the center tile is white. This replaces the earlier restrained/white palette and the cube symbol in the header and center tile. The favicon still uses the cube.

## Yayın

- d3hub.com.tr is served by GitHub Pages from the public repo `erencinr/d3hub`, which gives it free HTTPS. A push to `main` builds `dist/client` with `.github/workflows/pages.yml`. `public/CNAME` holds the domain. Asset paths are relative (`base: "./"`).
- The domain is registered at Natro, with DNS on ns1/ns2.natrohost.com and Natro's paid Pro DNS (renews 2027-12-16). The apex has four A records (185.199.108-111.153) and `www` is a CNAME to `erencinr.github.io` so the GitHub certificate covers it. Natro's "Güncelle" button deletes a record instead of updating it: delete and re-add with "Ekle". The MX, autodiscover, DKIM, DMARC and SPF records belong to Natro mail and must stay.
- Natro hosting (94.73.147.77) also holds a copy of the site, uploaded on 2026-12-18. Its free SSL could not be activated without buying a certificate, which is why the domain points to GitHub.
- `brand/` and `.qa/` are local drafts and stay out of the repo. `public/brand/` is the site's logo files and must stay in it.

## Açılış için tasarım geri bildirimi

- The user declined the teacher portrait with the yellow disc and school doodles. Use Awwwards as the visual reference for the next direction, with distinctive typography and interaction. TeacherX is a business reference only.
- The user rejected the pastel 3D pattern cube layout as AI-looking. Avoid generic AI aesthetics, synthetic portraits, and decorative 3D motifs. Aim for a distinctive, human editorial voice.
- The new reference is a floating island in the sky. Turn it into a campus where teachers take courses, with cleaner light and more vivid colors than the reference. Keep the buildings functional as entrances to training topics.
- Keep the campus in gentle motion. Water should flow continuously from under the bridge down the waterfall. The island should barely bob and the clouds should drift slowly. Birds should glide gently with subtle, staggered wingbeats. Keep all motion pausable.
- Use “Öğretmenler için eğitim platformu” above the main heading “Bugün öğren, yarın sınıfta uygula.” in place of “Öğretmen Kampüsü”.
- Keep the wind turbine rotating steadily and the red clock tower flag waving gently in sync with the shared pause control.
- Give the campus a lived-in feel with small walking teachers on the paths and bridge, moving at different speeds with short stops.
- Use Türkiye time for the tower clock and automatic day/night lighting. Keep mouse-driven depth subtle and respect paused and reduced motion settings.
- Keep the original outdoor campus tour and topic panel. The separate academy room and intermediate map were declined.
