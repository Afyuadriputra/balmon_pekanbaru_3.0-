
Optimize only the homepage Section 01 Intro for Lighthouse, rendering performance, image delivery, and smooth scrolling.

PROJECT
SvelteKit 5
Svelte 5
Tailwind CSS 4
shadcn-svelte
Lucide Svelte
TypeScript strict
pnpm

TARGET FILES

src/routes/(beranda)/sections/01-intro/
├── Hero.svelte
├── HeroMedia.svelte
├── QuickAccess.svelte
├── Screen.svelte
└── asset/
    ├── Photo 02.webp
    ├── Photo 04.webp
    ├── Photo 05.webp
    └── Portrait 03.webp

IMPORTANT:
The current UI/UX is approved.

DO NOT redesign.
DO NOT change:

- grid placement
- layout proportions
- typography hierarchy
- colors
- spacing
- content
- 3T slogan
- quick access structure
- responsive composition
- card proportions
- desktop/mobile visual appearance

Only improve implementation, loading strategy, accessibility, runtime performance, and animation quality.

==================================================

1. AUDIT FIRST
   ==================================================

Inspect:

Hero.svelte
HeroMedia.svelte
QuickAccess.svelte
Screen.svelte

Also inspect only shared files directly used by this section:

- app.css
- root layout
- Lenis initialization
- shadcn Button/Card/Separator usage
- shared media types
- relevant animation/action utilities

Before changing code, identify:

- current LCP candidate
- image transfer sizes
- image decoded dimensions vs rendered dimensions
- eager/lazy images
- fetchpriority usage
- explicit width/height
- CLS risks
- unnecessary client JS
- hydration cost
- expensive CSS
- backdrop-filter/filter usage
- unnecessary shadows
- animations affecting LCP
- IntersectionObserver/actions
- duplicated RAF loops
- Lenis behavior
- scroll listeners
- forced layout/reflow

Do not guess the root cause.

==================================================
2. HERO IS CRITICAL RENDER PATH
===============================

Section 01 is above the fold.

DO NOT use:
content-visibility:auto

on:

- Hero
- QuickAccess
- Screen

Do not defer the complete Hero render.

Keep semantic HTML available immediately.

Do not hide the hero title with initial:
opacity: 0

Do not animate the main H1 into visibility if doing so delays LCP.

Hero headline, description and primary CTA should paint immediately.

==================================================
3. IMAGE STRATEGY
=================

Audit these local assets:

Photo 02.webp
Photo 04.webp
Photo 05.webp
Portrait 03.webp

Determine their:

- intrinsic dimensions
- file size
- actual rendered size
- mobile rendered size
- desktop rendered size

Do not blindly preload all four.

Only the actual LCP / most important above-fold image may use:

loading="eager"
fetchpriority="high"

Other hero images should normally use:

loading="eager" or browser-default only when genuinely visible immediately

but:
fetchpriority="auto" or "low"

Do NOT assign fetchpriority="high" to several images.

Goal:
avoid image request competition with the real LCP asset.

For every image:

- explicit width
- explicit height
- correct aspect ratio
- object-fit
- no layout shift

Prefer:

decoding="async"

unless measurement proves another behavior is superior.

Avoid decoding="sync" by default because multiple synchronous image decodes can create main-thread stalls.

==================================================
4. RESPONSIVE IMAGE DELIVERY
============================

Because all images are local, investigate whether the project already supports:

@sveltejs/enhanced-img

If it is already configured and safe to use, prefer enhanced image delivery for these local hero assets.

Use responsive:

- srcset
- sizes
- WebP/AVIF where beneficial
- correctly sized generated variants

Do not add the dependency blindly.

If enhanced-img is not configured, keep the existing image implementation and optimize it conservatively.

Do NOT upscale source images.

Target approximately:
1x–2x the largest actual rendered dimensions.

Avoid sending a 1600–1900px image to a small mobile card when a much smaller source is sufficient.

==================================================
5. HERO MEDIA COMPONENT
=======================

Refactor HeroMedia.svelte only when needed.

HeroMedia should handle:

- real image
- placeholder fallback
- width
- height
- loading strategy
- fetchpriority
- decoding
- alt
- object positioning
- optional priority

Avoid:

- JS measuring DOM size
- ResizeObserver unless truly necessary
- scroll listener
- IntersectionObserver just to load native lazy images
- runtime aspect-ratio calculations

Prefer CSS and native image behavior.

Keep the public API small.

==================================================
6. PRIORITY RULE
================

Do not assume Photo 02 must be priority simply because the current code says:

<HeroMedia priority />

Verify which element is actually LCP.

If Photo 02 is not LCP:
remove unnecessary high priority.

If another image is the LCP:
assign priority only to that asset.

If text is the LCP:
do not unnecessarily compete with it using multiple high-priority images.

==================================================
7. QUICK ACCESS
===============

Optimize QuickAccess.svelte.

Keep:

- shadcn Button
- shadcn Separator
- Lucide icons
- existing 2-column mobile / 4-column desktop grid

Avoid:

- card shadows
- large transforms
- backdrop blur
- entrance stagger
- one observer per item

Quick actions are close to initial viewport and do not need reveal animations.

Keep interaction simple:

hover:

- background-color
- icon translateY max 1px
- arrow translateX max 4px

Focus:

- accessible visible focus state

Touch:

- no unnecessary hover work

Use CSS:
@media (hover: hover)

where appropriate if current implementation benefits from it.

==================================================
8. ANIMATION BEST PRACTICE
==========================

Animations must NOT cause scroll stutter.

Allowed:

- transform
- opacity
- background-color
- border-color
- color

Avoid animating:

- width
- height
- top
- left
- margin
- padding
- filter
- blur
- box-shadow with large blur radius

Do not use permanent:
will-change: transform

Do not add animation merely for decoration.

Recommended behavior:

Hero:

- no entrance animation on LCP content

Hero images:

- optional desktop hover scale max 1.015
- transform only
- 350–500ms
- disabled on touch/reduced motion

QuickAccess:

- background transition 150–200ms
- arrow translateX
- subtle icon movement

Respect:

prefers-reduced-motion: reduce

==================================================
9. PREVENT SCROLL HITCH
=======================

Inspect transition from:

Hero
↓
QuickAccess
↓
Section 02

Ensure Section 01 does not create a main-thread spike when scrolling down.

Look for:

- image decode occurring exactly during first scroll
- unnecessary observers
- hydration tasks
- expensive hover styles
- large repaint areas
- blur/filter
- duplicate animation loops
- Lenis interaction

No scroll-linked animation is needed in Section 01.

Do not add:

- parallax
- scroll progress
- scroll snap
- sticky transformations
- mouse-follow animation

==================================================
10. LENIS
=========

If Lenis exists globally, verify it is not initialized multiple times.

Preferred:

desktop >= 1024px:
Lenis allowed

mobile/tablet:
native scroll preferred

Respect reduced motion.

Never use:
syncTouch: true

If autoRaf is enabled:
do not create another manual RAF loop.

Do not rewrite Lenis unless a real issue exists.

==================================================
11. SHADCN
==========

Keep relevant shadcn components.

Use shadcn as behavioral primitives, not visual decoration.

Current relevant components:

- Button
- Card
- Separator

Do not introduce:

- Badge
- Tooltip
- Popover
- Dialog
- extra Card wrappers

unless functionally necessary.

Avoid additional client-side primitives when plain semantic HTML is better.

==================================================
12. LUCIDE
==========

Keep tree-shaken direct imports:

import {
  ArrowRight,
  ...
} from '@lucide/svelte';

Do not import the entire Lucide library.

Use icons only where meaningful.

==================================================
13. ACCESSIBILITY
=================

Preserve Lighthouse Accessibility 100.

Verify:

- one meaningful H1
- aria-labelledby valid
- nav has accessible name
- decorative images use alt=""
- meaningful photos have descriptive alt
- focus-visible
- minimum touch target approximately 44px
- external links use rel="noopener noreferrer"
- sufficient contrast

Do not add redundant aria attributes.

==================================================
14. MINIMIZE CLIENT JAVASCRIPT
==============================

This Hero should primarily be HTML + CSS.

Do not add:

- $effect for styling
- runtime DOM calculation
- browser-only state without need
- animation library for trivial transitions
- IntersectionObserver for basic hover
- additional event listeners

Prefer CSS.

==================================================
15. CSS / PAINT
===============

Audit:

- large box shadows
- backdrop-blur
- filters
- gradients
- oversized translucent layers
- clipping
- unnecessary stacking contexts

Preserve the appearance.

Remove only effects that are visually redundant.

Do not flatten the approved design.

==================================================
16. SVELTE 5 BEST PRACTICE
==========================

Keep Svelte 5 runes.

Use:
$props()

Avoid unnecessary:
$state
$derived
$effect

for static Hero content.

Do not create reactive work where static props are enough.

==================================================
17. CODE QUALITY
================

Keep code concise.

Comments must be short.

Examples:

<!-- Intro -->

<!-- Slogan -->

<!-- Photo 02 -->

Avoid huge explanatory comments.

Do not over-abstract.

Do not create components unless they reduce duplication or improve responsibility.

==================================================
18. VALIDATION
==============

Run:

pnpm exec svelte-kit sync
pnpm check
pnpm build

Kemudian:
Run the production build.

pnpm preview

Lakukan Lighthouse pada production preview, bukan dev server.
Test:

- Mobile Lighthouse
- Desktop Lighthouse
- 390px mobile
- 430px mobile
- 1366px desktop
- 1920px desktop
- reduced motion
- normal mouse wheel
- fast scroll
- touchpad scroll
  ==================================================

19. PERFORMANCE TARGET
    ==================================================
    Target:
    Accessibility = 100
    Best Practices = 100
    SEO = 100
    Desktop Performance >= 95
    Prefer >= 98
    Mobile Performance:
    do not regress from existing baseline
    prefer >= 90 if achievable without visual compromise
    CLS <= 0.02
    Prefer 0
    TBT < 150ms
    Prefer < 100ms
    LCP:
    target <= 2.5s mobile where realistically achievable
    INP:
    keep interaction lightweight
    ==================================================
20. VERIFY SCROLL MANUALLY
    ==================================================
    Specifically inspect:
    Hero → QuickAccess
    QuickAccess → Section 02
    There must be:

- no hitch
- no frame drop burst
- no late decode pause
- no layout shift
- no delayed media popping unexpectedly
- no observer storm
  If Chrome Performance tooling is available:
  record the first scroll from Hero into Section 02.
  Look for:
- long tasks > 50ms
- Layout spikes
- Paint spikes
- image decode
- forced reflow
- RAF overload
  Fix actual causes only.
  ==================================================

21. DO NOT DO
    ==================================================
    Do NOT:

- redesign Section 01
- change copy
- change 3T slogan
- change grid
- change image ordering
- remove shadcn unnecessarily
- add heavy animation library
- add parallax
- add scroll animation
- preload all four images
- set all images eager + high priority
- use content-visibility on Hero
- add permanent will-change
- optimize by reducing visual quality noticeably
- modify Sections 02–07 except when a shared global implementation directly causes the Section 01 scroll problem
  ==================================================

22. FINAL REPORT
    ==================================================
    Return a concise report:
23. Root causes found
24. Files changed
25. Image strategy before/after
26. LCP element before/after
27. Animation changes
28. Scroll-performance changes
29. Accessibility changes
30. pnpm check result
31. pnpm build result
32. Lighthouse mobile before/after
33. Lighthouse desktop before/after
34. Remaining bottlenecks
    Explicitly state:
    UI redesign: YES/NO
    Grid changed: YES/NO
    Content changed: YES/NO
    Visual regression found: YES/NO
    Expected:
    UI redesign: NO
    Grid changed: NO
    Content changed: NO
    Do not claim an improvement unless it was measured.

Saya sengaja memasukkan aturan **jangan langsung preload/eager semua 4 foto**. Karena Hero kamu sekarang terdiri dari beberapa gambar yang sama-sama muncul di atas fold, kalau semuanya diberi `fetchpriority="high"` justru mereka bisa berebut bandwidth dan membuat LCP lebih lambat.

Prioritas Codex seharusnya:

```text
ukur LCP
→ pilih 1 resource prioritas
→ responsive image
→ kurangi decode contention
→ minimalkan JS
→ CSS-only interaction
→ cek Hero → QuickAccess → Section 02
```
