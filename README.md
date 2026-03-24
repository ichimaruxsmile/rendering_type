# Web Rendering Patterns

An interactive demo and reference implementation of four major web rendering strategies using Node.js, Express, and TypeScript — no UI frameworks required.

## Rendering Strategies

| Strategy | Route | Description |
|----------|-------|-------------|
| **SSR** (Server-Side Rendering) | `/` | HTML generated on every request; client-side hydration adds interactivity |
| **SSG** (Static Site Generation) | `/ssg.html` | HTML pre-built at build time and served as a static file |
| **ISR** (Incremental Static Regeneration) | `/isr` | Cached HTML served stale while background regeneration runs on a 10-second TTL |
| **CSR** (Client-Side Rendering) | `/csr` | Minimal shell HTML delivered; browser renders all content via JavaScript |

## Tech Stack

- **Runtime**: Node.js with ES modules
- **Server**: Express 5
- **Language**: TypeScript (strict mode)
- **Bundler**: esbuild (client scripts)
- **Executor**: tsx (TypeScript on Node.js without pre-compilation)

## Project Structure

```
src/
├── server.ts              # Express server and route definitions
└── templates/
    ├── ssr/
    │   ├── html.ts        # SSR HTML template (accepts current server time)
    │   └── client.ts      # Browser hydration script (counter interactivity)
    ├── ssg/
    │   └── html.ts        # SSG template (accepts build time, frozen at build)
    ├── isr/
    │   └── html.ts        # ISR template (accepts generated time + TTL info)
    └── csr/
        ├── html.ts        # CSR shell template (empty app div + bundle ref)
        └── client.ts      # Browser rendering script (full page via JS)
public/
├── styles.css             # Global stylesheet (dark theme)
├── bundle.js              # Compiled SSR client script (esbuild output)
├── csr-bundle.js          # Compiled CSR client script (esbuild output)
└── ssg.html               # Pre-generated SSG page (written at build time)
build.mjs                  # esbuild bundling and SSG generation script
```

## Getting Started

```bash
npm install
npm run dev
```

Server runs at `http://localhost:3000`. Visit each route to see the rendering strategy in action.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Build client bundles, then watch-run the server |
| `npm run build:client` | Bundle client scripts and generate `ssg.html` |
| `npm run build` | Bundle clients + run TypeScript type checking |
| `npm start` | Run the server with tsx (production-like, no watch) |

## How Each Strategy Works

### SSR
The `/` route calls the SSR template on every request, injecting the current server timestamp. The browser receives complete HTML immediately (good for SEO and first paint), then `bundle.js` runs to attach event listeners — this is hydration.

### SSG
`build.mjs` imports the SSG template, calls it with the build timestamp, and writes the output to `public/ssg.html`. Express serves this as a static file. The timestamp never changes until the next build.

### ISR
The `/isr` route maintains an in-memory cache. The first request generates HTML and stores it with a timestamp. Subsequent requests within the 10-second TTL receive the cached response immediately. After the TTL expires, the next request still gets the stale cache while a background regeneration runs — then future requests get fresh content.

### CSR
The `/csr` route returns a nearly empty HTML shell with a `<div id="app">` and a `<script>` tag. `csr-bundle.js` runs in the browser and writes the entire page content via `innerHTML`. Nothing meaningful is visible until JavaScript executes.

## Key Design Decisions

- **No UI framework** — templates are plain TypeScript functions returning HTML strings. This keeps the rendering logic transparent and the bundle minimal.
- **Client scripts excluded from tsc** — `src/**/client.ts` files are bundled by esbuild directly (targeting browsers), not compiled by the TypeScript compiler (targeting Node.js).
- **ISR via in-memory cache** — simplified implementation using a module-level variable; in production this would typically be Redis or a CDN edge cache.
