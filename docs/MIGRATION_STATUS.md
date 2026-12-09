# Migration Status — Floot to GitHub

## Source of truth
GitHub repository `EdgeHannah/cosmere-rpg` is the destination and will become the sole maintained codebase. Floot remains the reference implementation until feature and asset parity is verified. Do not delete, overwrite, or deprecate the Floot project before sign-off.

## Hosting
- Live site: https://edgehannah.github.io/cosmere-rpg/
- Canonical GitHub Pages workflow: `.github/workflows/deploy.yml`
- Duplicate `pages.yml` workflow removed to avoid duplicate builds.
- Build command: `npm run build`
- Vite base path: `/cosmere-rpg/`
- The latest verified deployment completed successfully; the user confirmed the URL opens on mobile.
- The hosted app is still a scaffold, not feature parity.

## Destination scaffold currently present
- React + TypeScript + Vite + Three.js
- Procedural Luthadel city blockout, River Channerel, Kredik Shaw silhouette, Great House keep placeholders, market stalls and lanterns
- Vin silhouette placeholder with dark hair and segmented mistcloak ribbons
- Ashfall particles, fog and lighting
- Third-person camera, keyboard and touch movement, zoom controls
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
Floot's daily build-action allowance is exhausted. Floot confirmed that even read operations count toward the 100-action daily cap, and the next reset is **2026-12-10 05:00 UTC**. Source and asset extraction cannot resume before the cap resets unless the account limit changes. Do not spend actions on repeated reads or cosmetic edits. Until extraction resumes, destination-side GitHub work can continue, but this is not a completed migration.

## Acceptance criteria for deprecating Floot
- All required source files and usable generated assets are in GitHub.
- No runtime dependency on Floot services or asset URLs remains.
- The deployed GitHub Pages build passes.
- Core exploration, camera, mobile controls, Vin model, city atlas and opening campaign work.
- The user has tested the hosted build and explicitly approves parity.
