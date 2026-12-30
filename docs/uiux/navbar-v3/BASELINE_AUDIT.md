# BASELINE AUDIT — GLOBAL NAVIGATION SYSTEM (M0)

## 1. Environment & Stack Verified
- **Svelte:** `^5.56.1` (Runes `$state`, `$derived`, `$effect`, `$props`)
- **SvelteKit:** `^2.70.4` (`+layout.svelte`, `page` from `$app/state`, `afterNavigate`, `onNavigate`)
- **TypeScript:** `^6.0.3` (`svelte-check` 0 errors, 0 warnings)
- **Tailwind CSS:** `^4.3.0` (`@tailwindcss/vite`, tokens in `src/app.css`)
- **UI Primitives & Icons:** `bits-ui` `^2.19.2` (`NavigationMenu`, `Dialog`), `shadcn-svelte` `^1.7.0`, `@lucide/svelte` `^1.52.0`
- **Typography:** `@fontsource-variable/noto-sans` `^5.3.0`
- **Smooth Scroll:** `lenis` `^1.3.26` (initialized in `src/routes/+layout.svelte` on desktop `>=1024px` with `prefers-reduced-motion: no-preference`)

## 2. Baseline Quality Checks
- `pnpm run check`: **PASS** (0 errors, 0 warnings).
- `pnpm run test:unit -- --run`: **120 passed, 1 pre-existing failure** in `src/lib/api/client.task13.test.ts` (`rejects malformed success envelopes rather than trusting a string boolean` — outside navigation scope).
- `docs/uiux/navbar-v3/screenshots/before/`: **14 baseline screenshots** captured across `1920×1080`, `1440×900`, `1280×720`, `1024×768`, `768×1024`, `390×844`, `360×800` with `0` horizontal overflow.

## 3. Existing Navigation Architecture & Identified Issues
| Area | Existing Implementation | Baseline Finding / Gap |
|---|---|---|
| **Hero Theme Adaptation** | `Navbar.svelte` & `MobileNav.svelte` only receive `heroMode: boolean` from `+layout.svelte`. | **CRITICAL BUG:** `Hero.svelte` toggles `data-hero-theme="dark"` (Profil `#041B35`) and `data-hero-theme="light"` (Sorotan `#F5F5F7`). Existing navbar ignores `data-hero-theme`, causing **white text on `#F5F5F7` light background** in `D02-hero-sorotan-1440.png` and `M02-hero-sorotan-390.png`. |
| **Container Alignment** | `Navbar.svelte` uses `max-w-[1680px]`; `Hero.svelte` uses `--hero-content-width: 1320px`. | Misalignment between navbar edges and hero content grid on `1440px`–`1920px` viewports. |
| **Sticky Scroll Behavior** | `sticky top-0` always visible at `78px` (desktop) / `68px` (mobile). | No direction-aware hide/reveal or compact density (`64px`/`60px`), occupying vertical space during long reading. |
| **Interaction Lock** | No coordinated lock between mega menu, mobile drawer, accessibility panel, and focus. | Required to prevent auto-hide while interacting or tabbing. |
| **Mega Menu (`MegaMenu.svelte`)** | 2-column `4fr_7fr` panel (`max 680px`). | Functional, but needs refined Swiss editorial hierarchy, crisp active-route markers, and seamless solid/theme integration. |
| **Mobile Drawer (`MobileNav.svelte`)** | Right-side `bits-ui` `Dialog` (`360px` max) with 4 accordions and sticky `ComplaintCTA` footer. | Solid base; needs explicit `compact` scroll state, `hero-light` variant, and verified cleanup on viewport resize to desktop (`>=1280px`). |
| **Brand (`Brand.svelte`)** | Official KOMDIGI SVG + full institutional name (`Kelas I Pekanbaru`). | Uses `bg-[#032445]/85 text-[#9BE4FF]` pill for `KOMDIGI` in `heroMode`, which needs a dedicated `hero-light` variant (`text-komdigi-link`). |
