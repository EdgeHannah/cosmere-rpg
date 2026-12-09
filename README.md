# Cosmere RPG — Scadrial: The Final Empire

An unofficial, single-player, mobile-first 3D fan-game prototype. The opening campaign begins in Luthadel during *The Final Empire*, with Vin as the playable protagonist.

## Play the hosted build

Open **https://edgehannah.github.io/cosmere-rpg/** on Android, desktop or another modern browser. The site is served from GitHub Pages and updates after successful commits to the main branch.

## Run locally

Requirements: Node.js 20 or newer and npm.

```bash
git clone https://github.com/EdgeHannah/cosmere-rpg.git
cd cosmere-rpg
npm install
npm run dev
```

Vite prints a local address, normally `http://localhost:5173/cosmere-rpg/`. Open that address in your browser.

To create and preview a production build:

```bash
npm run build
npm run preview
```

For testing on a phone over the same Wi-Fi, run `npm run dev -- --host 0.0.0.0` and open the LAN address printed by Vite on the phone. The GitHub Pages URL is the easiest option when you just want to play.

## Current prototype controls

- **Desktop:** WASD or arrow keys to move; drag the world to look; mouse wheel to zoom; press the on-screen **E** action to interact.
- **Mobile:** use the left joystick to move; drag to look; pinch to zoom; use the + / − buttons to adjust camera distance.
- **View:** use the VIEW control to toggle first-person and third-person camera modes.
- **Atlas:** browse the 27 authored prototype locations, filter by district/category and set a destination.

## Current state and limitations

The hosted app is a playable technical prototype, not the finished RPG or a verified Floot-parity migration. Luthadel's current city geometry and Vin's model are procedural placeholders. The atlas contains original game locations and rumors; exact street geography is a gameplay interpretation, not a claim about canon. The opening quest is currently a prototype interaction rather than a complete story mission.

## Project principles

- Preserve established canon at a high level while writing original dialogue, quests and connective scenes.
- Do not reproduce passages from the novels.
- Do not describe greybox geometry or procedural placeholders as production-quality art.
- Keep GitHub as the source of truth. Floot remains a read-only reference until its source, assets and features have been migrated and parity has been tested.

## Long-term direction

1. Author high-detail Luthadel districts, recognizable landmarks and enterable interiors.
2. Replace the procedural Vin placeholder with a production character asset, rig, animation and cloth.
3. Complete the opening story missions, NPC interactions, enemy encounters and save state.
4. Implement Allomancy: metals, reserves, push/pull physics, detection, progression and constraints.
5. Expand to the other Cosmere worlds, with the Cognitive Realm as the connective layer for worldhopping.

This is an unofficial fan project and is not affiliated with or endorsed by Brandon Sanderson or Dragonsteel.
