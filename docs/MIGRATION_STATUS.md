# Migration status

- Private repository created and verified: `EdgeHannah/cosmere-rpg`.
- First commit bootstraps a React + TypeScript + Vite + Three.js app.
- The current app is a new rough scaffold, not an export of the Floot app.
- Floot project ID: `e294ec28-3153-4830-bc03-9d6d0ffc9d55`.
- Floot currently reports its daily build-action limit reached until 2026-12-10 05:00 UTC. Reads count against this limit, so the existing source files and generated image assets have not yet been copied.
- Next: after the limit resets, read the original game files and asset references, merge the existing implementation into this repository, validate the build, then enable GitHub Pages.
- GitHub Pages workflow is included. In repository Settings → Pages, set the source to GitHub Actions. The first successful workflow run will publish the static site.
