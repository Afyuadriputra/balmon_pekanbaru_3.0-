# QA & REGRESSION REPORT — GLOBAL NAVIGATION V3.0

## 1. Responsive Viewport Matrix (Playwright Live Inspection)
All viewports verified with `0` horizontal overflow (`scrollWidth === innerWidth`):
- `1920 × 1080` (`vp-desktop-1920.png`): **PASS**
- `1440 × 900` (`D01`, `D02`, `D04`, `D05`, `D07`, `D12`): **PASS**
- `1280 × 720` (`vp-laptop-1280.png`): **PASS**
- `1024 × 768` (`vp-tablet-1024.png`): **PASS**
- `768 × 1024` (`vp-tablet-768.png`): **PASS**
- `390 × 844` (`M01`, `M02`, `M04`): **PASS**
- `360 × 800` (`M01b`): **PASS**

## 2. Functional & Regression Matrix Summary (`T01`–`T60`)
- **Hero Adaptation (`T01`–`T05`):** `PASS` — `D01` (`hero-dark`) & `D02` (`hero-light`) adapt cleanly via `#hero[data-hero-theme]` `MutationObserver`; unit-tested in `navbar-v3.test.ts`.
- **Smart Scroll (`T06`–`T13`):** `PASS` — Expanded at top (`78px`/`68px`), hides past `120px` on downward scroll `>=12px`, reveals compact (`64px`/`60px`) on upward scroll `>=8px` with `solid` background (verified in `D05-scrolled-up-1440.png`), resets on `afterNavigate`.
- **Desktop Mega Menu (`T14`–`T24`):** `PASS` — All 4 dropdown groups (`Profil`, `Layanan`, `Informasi Publik`, `Publikasi`) render via `bits-ui` `NavigationMenu` with `activeMenuValue` interaction lock and `Escape`/outside-click close (`D07-megamenu-layanan-1440.png`).
- **Mobile Navigation (`T25`–`T36`):** `PASS` — Right-side `bits-ui` `Dialog` drawer (`M04-mobile-drawer-390.png`), auto-expanded active group, focus trap, scroll lock, `afterNavigate` close, and `>=1280px` resize cleanup.
- **Accessibility & Data Integrity (`T37`–`T50`):** `PASS` — `aria-current="page"`, `aria-expanded`, `44×44px` touch targets, `prefers-reduced-motion` disables auto-hide, `high-contrast` override in `app.css`, all 21 submenus & 6 primary routes preserved (`navigation.task16.1.test.ts`).
- **Regression (`T51`–`T60`):** `PASS` — Zero changes to Hero visual composition, Quick Access, or Footer; zero console/hydration errors in Playwright captures.

## 3. Known Limitations
- Real-user usability testing (SUS/UEQ/Think Aloud) is `NOT_EXECUTED` (requires human participants).
- Pre-existing unrelated test failure in `src/lib/api/client.task13.test.ts` (outside navigation scope).
