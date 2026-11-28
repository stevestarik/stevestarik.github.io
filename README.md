# Steve Starik — Minimalist Two-Column CV Website

An ultra-fast, minimalist two-column sidebar CV website built with [Astro](https://astro.build/) and **MDX**.

## Highlights

- **Crisp two-column editorial layout**: Sticky left sidebar with your photo, live scroll-spy section navigation (`01`–`04`), high-visibility LinkedIn CTA with one-click copy, and an animated dark/light theme toggle; smooth-scrolling content column on the right with subtle elevated cards.
- **Always-clean URLs**: Section navigation scrolls smoothly without appending `#hash` fragments to the URL, and fresh loads always start at the top of the page.
- **Modular TypeScript architecture**: Client interactivity is split into typed, single-responsibility modules under `src/scripts/` and bundled by Vite.
- **Ultra-fast performance**:
  - Zero external requests (native system sans + monospace font stack)
  - Critical CSS inlined directly into HTML (`inlineStylesheets: 'always'`)
  - Build-time WebP avatar optimization via `astro:assets`

## Project Structure

```text
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   └── avatar.jpg         # Auto-optimized to WebP at build time
│   ├── components/
│   │   ├── Entry.astro
│   │   ├── MobileNav.astro
│   │   ├── Section.astro
│   │   ├── Sidebar.astro
│   │   ├── SkillRow.astro
│   │   └── Skills.astro
│   ├── config/
│   │   └── navigation.ts
│   ├── layouts/
│   │   ├── BaseLayout.astro
│   │   └── CVLayout.astro
│   ├── pages/
│   │   ├── 404.astro
│   │   └── index.mdx          # Complete CV content in MDX
│   ├── scripts/
│   │   ├── clipboard.ts
│   │   ├── main.ts
│   │   ├── motion.ts
│   │   ├── navigation.ts
│   │   └── theme.ts
│   ├── styles/
│   │   └── global.css
│   └── types/
│       └── cv.ts
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## Getting Started

```bash
npm install
npm run dev
```

## Building for Production

```bash
npm run build
npm run preview
```
