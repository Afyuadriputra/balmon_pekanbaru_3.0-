# DESIGN CONTRACT — ADAPTIVE INSTITUTIONAL GLOBAL NAVIGATION V3.0

## 1. Visual Direction
**Apple × NASA × Swiss Precision × Modern Digital Government**
- **Editorial restraint:** Clean surfaces, hairline borders (`1px`), disciplined `2px` institutional gold active indicator (`#C7942F` / `#E5A93C` on dark), zero pill-clutter or decorative gradients.
- **Typography:** `Noto Sans Variable` exclusively. Nav labels `13–14px` (`font-semibold`), active `600`, mega menu title `20px`, mobile items `14–15px`.
- **Container Alignment:** `--nav-container-width: 1320px` (aligned with `Hero.svelte` `--hero-content-width: 1320px` and balanced padding).

## 2. Three-Layer Token Architecture (`src/app.css`)
1. **Primitive Tokens:** Existing `--color-primary-navy`, `--color-komdigi-blue`, `--color-komdigi-link`, `--color-institutional-gold`, `--color-alert-red`, `--color-border-light`, etc.
2. **Semantic Nav Tokens (`[data-nav-theme]`):**
   - `hero-dark`: `--nav-bg: transparent`, `--nav-fg: #FFFFFF`, `--nav-muted: rgba(255,255,255,0.82)`, `--nav-border: transparent`, `--nav-hover: rgba(255,255,255,0.12)`, `--nav-active: #E5A93C`, `--nav-focus-ring: rgba(88,199,244,0.55)`, `--nav-shadow: none`.
   - `hero-light`: `--nav-bg: rgba(245,245,247,0.72)`, `--nav-fg: #102F46`, `--nav-muted: #415763`, `--nav-border: rgba(16,47,70,0.08)`, `--nav-hover: rgba(16,47,70,0.06)`, `--nav-active: #936611`, `--nav-focus-ring: rgba(0,111,180,0.45)`, `--nav-shadow: none`.
   - `solid`: `--nav-bg: rgba(255,255,255,0.96)`, `--nav-fg: #102F46`, `--nav-muted: #526977`, `--nav-border: #E3EBF0`, `--nav-hover: #EAF3FA`, `--nav-active: #C7942F`, `--nav-focus-ring: rgba(23,79,130,0.35)`, `--nav-shadow: 0 6px 24px -16px rgba(16,47,70,0.18)`.
   - `high-contrast` (`html[data-high-contrast='true']`): Solid `#FFFFFF` / `#000000` surface, `>=7:1` foreground, crisp `2px` borders and focus ring.
3. **Component Tokens:**
   - `--nav-height: 78px`, `--nav-compact-height: 64px`, `--nav-reserved-height: 78px`
   - `--nav-mobile-height: 68px`, `--nav-mobile-compact-height: 60px`
   - `--nav-transition-duration: 220ms`, `--nav-panel-radius: 14px`, `--nav-drawer-width: 368px`

## 3. State Priority & Smart Scroll Rules
- **Theme Priority:** `highContrast` → `solid` (outside hero or internal page) → `hero-light` (`#hero[data-hero-theme="light"]`) → `hero-dark` (`#hero[data-hero-theme="dark"]`).
- **Interaction Lock (Force Visible):** `megaMenuOpen || mobileDrawerOpen || accessibilityPanelOpen || focusWithinNav || prefersReducedMotion`.
- **Direction-Aware Smart Sticky:**
  - Stable layout reservation (`78px` desktop / `68px` mobile) ensures **zero CLS** when inner header transforms (`translateY(-100%)` on hide, `translateY(0)` on reveal).
  - Hide threshold: `scrollY > 120` with downward accumulated delta `>= 12px`.
  - Reveal threshold: upward accumulated delta `>= 8px` OR `scrollY <= 120`.
  - Compact density: `scrollY > 24` (`64px` desktop / `60px` mobile); at top (`<= 24px`) stays expanded (`78px` / `68px`), never changing height on hero theme switch.
