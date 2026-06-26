# Ania Players Showcase

A single, static showcase/demo site for the **Ania avatar player ecosystem** — one
framework-agnostic engine (`ania-avatar-core`) and six packages that wrap it for
every major frontend.

> **Live URL (once Pages is enabled):**
> **https://rob-d3v.github.io/ania-players-showcase/**

## What's inside

| Page | File | What it shows |
| --- | --- | --- |
| Landing | `docs/index.html` | Hero, the "one engine → all frameworks" story, and a grid of all six packages (badge, one-liner, `npm i …`, the jsDelivr CDN snippet, GitHub link). |
| Live demos hub | `docs/demos/index.html` | Links to every demo with its live/snippet status. |
| Web Component demo | `docs/demos/web-component.html` | **LIVE** — `<ania-avatar>` from `ania-avatar-wc` via jsDelivr. |
| Svelte custom element | `docs/demos/svelte.html` | **LIVE** — the `ania-avatar-element.js` self-contained bundle. |
| Vue 3 demo | `docs/demos/vue.html` | **LIVE** — Vue 3 UMD + `AniaAvatarVue` UMD, mounted with `app.use(AniaAvatarPlugin)`. |
| Core engine demo | `docs/demos/core.html` | **LIVE** — raw `AniaAvatarCore.createAniaPlayer()` on a bare canvas. |
| React demo | `docs/demos/react.html` | Snippet + best-effort live attempt (lib's CDN publish pending). |
| Angular guide | `docs/demos/angular.html` | Snippet + StackBlitz link (APF library; no static mount). |
| Commands & props | `docs/docs.html` | The shared command verbs and common props every wrapper understands. |

## The ecosystem

All packages are public on `github.com/rob-d3v`, commit their built `dist/`, and
are served by **jsDelivr** straight from GitHub.

| Package | npm | Repo | jsDelivr entry |
| --- | --- | --- | --- |
| Core engine | `ania-avatar-core` | `rob-d3v/ania-avatar-core` | `dist/index.global.js` (UMD `AniaAvatarCore`) |
| React | `ania-avatar-react` | `rob-d3v/web-player` | `dist/index.js` *(publish pending)* |
| Vue 3 | `ania-avatar-vue` | `rob-d3v/ania-avatar-vue` | `dist/index.umd.cjs` (UMD `AniaAvatarVue`) |
| Svelte 5 | `ania-avatar-svelte` | `rob-d3v/ania-avatar-svelte` | `dist/ania-avatar-element.js` (`<ania-avatar>`) |
| Angular | `ania-avatar-angular` | `rob-d3v/ania-avatar-angular` | APF library — npm only |
| Web Component | `ania-avatar-wc` | `rob-d3v/ania-avatar-wc` | `dist/ania-avatar.js` (`<ania-avatar>`) |

### Avatar source for the demos

The Ania marketplace serves avatars per-licence (authenticated), so there is no
public, unencrypted sample `.ania` to bundle. Each live demo therefore exposes an
**avatar-URL input** (plus an optional password for personal/encrypted files):
paste any reachable `.ania`/`.json` avatar and it loads live. The wrappers
themselves (element registration, props, events, `runCommand`) run from the CDN
regardless of whether an avatar is loaded.

## Build / serve

This is **plain static HTML/CSS/JS** — there is no build step and no
server-side anything. The deployable output is the `docs/` folder.

```bash
# serve locally to preview
cd docs && python -m http.server 8080
# → http://localhost:8080/
```

## Deploy (GitHub Pages)

In the repo settings → Pages, set **Source: Deploy from a branch**, branch
**`main`**, folder **`/docs`**. A `.nojekyll` file is included so Pages serves
the folder as-is. No Actions/workflow needed.

## License

MIT — same as the underlying packages.
