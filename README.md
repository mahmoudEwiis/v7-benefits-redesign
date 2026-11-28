# V7 Benefits — Redesign

إعادة تصميم موقع **V7** (مشروب فوار بالفيتامينات، من مصر إلى العالم) باستخدام Angular، مع الحفاظ على هوية الشركة: اللوجو الرسمي، اللون الأخضر `#0a7f40`، والمحتوى العربي (RTL).
أهم حاجة في التصميم: علبة V7 بتلف وتتحرك وتغيّر نكهتها مع كل scroll، بأداء عالي.

A modern, RTL-first redesign of [v7-benefits.com](https://v7-benefits.com/ar/) built with **Angular 22** (standalone components, signals, zoneless-friendly).

## Highlights

- **Scroll-driven can**: the official V7 can (brand product photography, no video, no WebGL) that
  - turns as you scroll (rotateY swing + a specular highlight masked to the can),
  - travels between sections along a path declared in markup (`data-can-*` stops),
  - squashes and stretches like jelly based on scroll velocity,
  - flips around its axis to switch flavor (and the page accent color) per section.
- **Pinned flavor showcase** with one viewport per flavor.
- **Arabic / English**: `/ar` (RTL, default) and `/en` (LTR) routes with an in-app switcher; copy lives in `site-content.ts` and `ui-strings.ts` as `{ ar, en }` pairs, and the can choreography mirrors automatically for LTR.
- Product lines (V7, Flavored Malt, Super Soda), benefits, video, testimonials, events and contact CTA, all with the brand's original Arabic copy.

## Performance notes

- One passive scroll listener + one `requestAnimationFrame` for the whole app (`ScrollService`).
- The can writes transforms / CSS variables directly, outside change detection, and skips unchanged writes.
- Layout is measured only on load/resize (`ResizeObserver`), never inside the scroll frame.
- Only `transform` and `opacity` are animated; `will-change` is limited to moving layers.
- Home route is lazy loaded, the video section is `@defer`-loaded and uses a click-to-play YouTube facade.
- Images are lazy/async with explicit dimensions (no CLS); cards use `content-visibility`.
- `prefers-reduced-motion` disables spin, jelly, marquees and floating effects.

## Choreographing the can

Any element can declare where the can should be when it reaches the top of the viewport:

```html
<section
  data-can-stop
  data-can-x="0.25"      <!-- 0..1 of viewport width -->
  data-can-y="0.5"       <!-- 0..1 of viewport height -->
  data-can-scale="1"
  data-can-rot="-8"
  data-can-opacity="1"
  data-can-flavor="blueberry"
  data-can-offset="0.3"  <!-- reach the pose 30vh before the top -->
  data-can-mx="0.5"      <!-- m-prefixed = mobile (≤ 860px) overrides -->
></section>
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm start` | Dev server on http://localhost:4200 |
| `npm run build` | Production build to `dist/v7-benefits` |
| `npm run test:ci` | Unit tests (Vitest) |
| `npm run media:sync` | Download product/event images into `public/media` to self-host them |

## Project structure

```
src/app
├── core/            # config, models, site content, scroll & motion services
├── layout/          # header (with mobile sheet) and footer
├── shared/          # logo (CSS-mask tinted), icons, reveal directive
└── features/
    ├── can/         # can component, scroll stage, stop interpolation
    └── home/        # page sections: hero, about, flavors, products, video,
                     # testimonials, events, contact
```

## Brand assets

The official logo lives in `public/assets/brand`. Product photography is currently loaded from the brand's existing media library (`MEDIA_BASE` in `src/app/core/config.ts`); run `npm run media:sync` and point `MEDIA_BASE` to `/media` to self-host it.
