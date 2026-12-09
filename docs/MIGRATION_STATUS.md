# Migration Status — Floot to GitHub

## Source of truth
GitHub repository `EdgeHannah/cosmere-rpg` is the destination and will become the sole maintained codebase. Floot remains the reference implementation until feature and asset parity is verified. Do not delete, overwrite, or deprecate the Floot project before sign-off.

## Hosting
- GitHub Pages deployment workflow: `.github/workflows/pages.yml`
- Build command: `npm run build`
- Vite base path: `/cosmere-rpg/`
- Initial deployment: successful on 2026-12-09 after adding `src/vite-env.d.ts`.
- Hosted app is currently a scaffold, not yet feature parity.

## Destination scaffold currently present
- React + TypeScript + Vite + Three.js
- Procedural Luthadel city blockout, River Channerel, Kredik Shaw silhouette, Great House keep placeholders, market stalls and lanterns
- Vin silhouette placeholder with dark hair and segmented mistcloak ribbons
- Ashfall particles, fog and lighting
- Third-person orbit camera, keyboard and touch movement, zoom controls
- HUD, quest stub and chapter menu
- Project bible, roadmap and content/canon policy

## Floot reference features/assets to migrate and verify
- Detailed Vin character work: face, hair strands/ponytail, layered clothing, leather, boots, articulated mistcloak strips and gait animation
- Camera modes, drag-look, wheel zoom, pinch zoom and explicit zoom buttons
- Mobile joystick and corrected movement/strafe mapping
- Expanded Luthadel geography: city walls, eight metal-named gates, ten keeps, River Channerel, central Kredik Shaw, dense streets and alleys
- Street dressing: market stalls, barrels, handcarts, hanging signs, windows, balconies, chimneys, lanterns and ash
- Generated assets: basalt PBR texture, ash-covered cobblestone texture, panoramic Luthadel concept art, Vin portrait and other usable skyline/environment art
- Places Worth Knowing city atlas with 27 original establishments and category filters
- The Final Empire campaign material and first chapters, starting with A Crew of Thieves / finding Camon's crew
- Existing design principles, world atlas and campaign bible
- Verify responsive mobile layout, pointer handling, interaction, camera controls and runtime performance

## Migration sequence
1. **Inventory and export:** retrieve all Floot source files, generated assets, project docs, dependencies and configuration. Preserve original paths and create a migration inventory.
2. **Port:** adapt the actual implementation into this Vite/React/Three.js app. Replace Floot-only APIs with local equivalents; do not replace detailed systems with placeholders.
3. **Parity checklist:** compare each feature and asset against Floot, test desktop and mobile, and mark each item verified only after it works in GitHub.
4. **Production pass:** fix control bugs, optimize textures/geometry/loading, add robust error handling and validate save behavior.
5. **Retirement:** only after parity sign-off and a verified hosted release, freeze Floot as an archived reference. Keep it available read-only for a rollback window before considering deletion.

## Current blocker
Floot's daily build-action allowance was exhausted during the prior session. Its read operations were also metered. Resume source/asset extraction after the allowance resets; do not waste actions on repeated reads or cosmetic edits. In the meantime, GitHub is the only place to make destination-side changes.

## Acceptance criteria for deprecating Floot
- All required source files and usable generated assets are in GitHub.
- No runtime dependency on Floot services or asset URLs remains.
- The deployed GitHub Pages build passes.
- Core exploration, camera, mobile controls, Vin model, city atlas and opening campaign work.
- The user has tested the hosted build and explicitly approves parity.
