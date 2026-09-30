
TASK:
Implement smooth scrolling and subtle elegant motion on the existing Balmon Pekanbaru SvelteKit 5 website.

TECH STACK:

- SvelteKit 5
- Svelte 5 runes
- TypeScript strict
- Tailwind CSS 4
- pnpm
- @lucide/svelte
- Existing homepage consists of 7 major screens/sections

GOAL:
Make scrolling feel smooth, comfortable, premium, and natural while adding subtle elegant animations.

Visual character:
Government × Spectrum Technology × Public Service
Clean, professional, restrained, Apple-clean / Swiss editorial feel.

IMPORTANT:
DO NOT redesign the website.
DO NOT change layout, spacing, typography, colors, content, data contracts, section IDs, navigation, images, responsive structure, or existing UI composition unless technically required.

==================================================

1. INSTALL DEPENDENCIES
   ==================================================

Use:

pnpm add lenis motion

Do NOT install:

- GSAP
- ScrollTrigger
- animation frameworks other than Lenis + Motion
- unnecessary dependencies

==================================================
2. SMOOTH SCROLL
================

Implement Lenis globally.

Prefer implementation in the root layout or appropriate global client-side shell.

Requirements:

- smooth wheel scrolling on desktop
- natural/native-feeling touch scrolling on mobile
- anchor links must continue to work correctly
- browser back/forward navigation must remain correct
- destroy Lenis on component cleanup
- avoid memory leaks
- do not interfere with SvelteKit navigation
- do not enable aggressive touch smoothing
- do not use scroll hijacking
- do not use scroll snapping

Recommended starting configuration:

new Lenis({
    autoRaf: true,
    anchors: true,
    smoothWheel: true,
    wheelMultiplier: 0.9,
    respectReducedMotion: true
})

Do NOT use:
syncTouch: true

unless absolutely required.

Mobile scrolling should remain as native and comfortable as possible.

==================================================
3. ACCESSIBILITY / REDUCED MOTION
=================================

This is mandatory.

Respect:

prefers-reduced-motion: reduce

When reduced motion is enabled:

- disable reveal translations
- disable scale motion
- avoid smooth-scroll behavior that conflicts with user preference
- content must immediately be visible
- navigation must remain usable

No essential content may depend on animations.

==================================================
4. CREATE REUSABLE MOTION ARCHITECTURE
======================================

Create a small reusable structure such as:

src/lib/
├── actions/
│   ├── reveal.ts
│   └── stagger.ts
└── motion/
    └── config.ts

Keep it minimal.

Do NOT create an overengineered animation system.

Suggested motion tokens:

export const motionConfig = {
    duration: {
        fast: 0.2,
        normal: 0.4,
        slow: 0.55
    },
    distance: {
        sm: 8,
        md: 14,
        lg: 20
    }
} as const;

Use consistent easing.

Preferred easing:

[0.22, 1, 0.36, 1]

==================================================
5. REVEAL ACTION
================

Use Motion's:

- animate()
- inView()

Build a reusable Svelte action.

Default reveal behavior:

initial:
opacity: 0
translateY: 14px

visible:
opacity: 1
translateY: 0

duration:
around 0.45–0.55 seconds

Trigger:
when approximately 10–20% of the element enters the viewport.

Animate once only.

Do not repeatedly animate elements every time the user scrolls up/down.

The animation must feel subtle.

Avoid:

- translateY > 24px
- excessive blur
- rotation
- spring bounce
- elastic easing
- dramatic scaling

==================================================
6. STAGGER
==========

Create a very small stagger utility/action only if genuinely useful.

Recommended delay between cards:

40–70ms

Maximum total stagger should remain short.

Use stagger for:

- service cards
- news cards
- statistic groups where appropriate

Do NOT stagger large amounts of content.

==================================================
7. HOMEPAGE MOTION STRATEGY
===========================

The homepage currently has 7 conceptual screens.

Apply motion conservatively.

SCREEN 1 — HERO + QUICK ACCESS

Hero:

- DO NOT add heavy scroll animation
- hero image must remain stable
- no parallax
- no scale-on-scroll
- no opacity tied to scroll
- no animation that could delay LCP

Hero text may have either:

- no animation
  OR
- one extremely subtle initial fade if it does not affect LCP

Quick Access:

- optional small stagger reveal
- very subtle

SCREEN 2 — ABOUT + FUNCTIONS

About text:

- fade + translateY 12–14px

Functions image:

- simple fade
  OR
- opacity + scale 0.99 → 1

Function items:

- subtle stagger

SCREEN 3 — SERVICES + COMPLAINT

Heading:

- simple reveal

Service cards:

- stagger 40–60ms

Complaint block:

- simple fade/reveal

Do not change its visual priority.

SCREEN 4 — WORK REGION + SPECTRUM CONTEXT

Work Region text:

- subtle reveal

Map:

- opacity + scale approximately 0.99 → 1

Statistics:

- subtle stagger/fade

Spectrum Context cards:

- very small stagger

Do NOT implement map parallax.

SCREEN 5 — STATISTICS + PUBLIC INFORMATION

Heading/content:

- subtle reveal

Metrics:

- fade/stagger

Do NOT implement number counters unless already required.

Chart:

- simple reveal only

SCREEN 6 — ORGANIZATION + NEWS

Organization:

- fade/reveal

News items:

- subtle stagger

Video thumbnail:

- simple opacity reveal

Do NOT preload/embed YouTube iframe as part of animation.

SCREEN 7 — EDUCATION + CONTACT + FINAL CTA

Education:

- simple reveal

Contact:

- simple reveal

Final CTA:

- subtle fade

Footer:

- no complex animation

==================================================
8. HOVER INTERACTIONS
=====================

Prefer CSS/Tailwind transitions instead of Motion for simple hover states.

Cards:
maximum movement:

hover:-translate-y-0.5

or scale:

hover:scale-[1.01]

Images:
maximum:

group-hover:scale-[1.02]

Buttons:
maximum:

hover:-translate-y-px

Use durations around:

duration-200
duration-300
duration-500 for images

Do NOT add:

- bouncing
- large scale
- glowing animation
- rotating icons
- floating animations
- decorative pulse loops

==================================================
9. PERFORMANCE REQUIREMENTS
===========================

Performance is important.

Current approximate baseline before this implementation:

Mobile:
Performance ~88
Accessibility 100
Best Practices currently affected by external assets
SEO 100

Desktop:
Performance ~98
Accessibility 100
SEO 100

Do NOT make performance significantly worse.

Requirements:

- no per-frame Svelte state updates during scroll
- do not attach large numbers of manual scroll listeners
- use IntersectionObserver / Motion inView
- use transform + opacity for animation
- avoid animating layout properties such as:
  width
  height
  top
  left
  margin
  padding
- avoid forced reflow
- avoid expensive blur filters
- no large parallax system
- no scroll-driven JS loops unless Lenis internally requires them
- keep JS bundle impact reasonable

Animations must use compositor-friendly properties.

==================================================
10. CSS SMOOTH SCROLL
=====================

If Lenis manages smooth scrolling, do NOT introduce conflicting:

html {
    scroll-behavior: smooth;
}

unless there is a clear fallback reason.

Avoid double smooth scrolling behavior.

==================================================
11. EXISTING COMPONENTS
=======================

Inspect the current repository before editing.

Homepage structure is approximately:

src/routes/(beranda)/
├── +page.svelte
├── +page.ts
├── sections/
│   ├── 01-intro/
│   ├── 02-role/
│   ├── 03-services/
│   ├── 04-coverage/
│   ├── 05-performance/
│   ├── 06-updates/
│   └── 07-connect/

Shell:

src/routes/_shell/
├── Navbar.svelte
├── MobileNav.svelte
├── Footer.svelte
└── ...

Do NOT assume filenames blindly.
Inspect actual files first.

==================================================
12. DO NOT TOUCH DATA ARCHITECTURE
==================================

The homepage already uses:

data/*.ts
→ +page.ts
→ Screen.svelte
→ child components

Do NOT move content back into components.

Do NOT change existing static data contracts.

Do NOT alter API preparation architecture.

Motion is presentation behavior only.

==================================================
13. SVELTE 5 REQUIREMENTS
=========================

Use Svelte 5 compatible patterns.

Do not introduce deprecated Svelte syntax unnecessarily.

If using actions:

use:reveal

must work correctly with Svelte 5.

Ensure cleanup functions work correctly.

Avoid creating animation state with unnecessary $state.

==================================================
14. TYPESCRIPT
==============

Strict typing required.

No:

any

unless absolutely unavoidable.

Motion actions should have properly typed:

HTMLElement

and options if used.

==================================================
15. COMMENTS
============

Keep comments VERY SHORT.

Good:

<!-- Image -->

<!-- News -->

<!-- CTA -->

Avoid huge comments like:

<!-- ==========================================
     SOME VERY LARGE SECTION COMMENT
========================================== -->

Do not make files unnecessarily long vertically.

==================================================
16. NO REDESIGN GUARANTEE
=========================

This task MUST NOT change:

- section dimensions
- section order
- spacing system
- colors
- fonts
- font sizes
- border radius
- existing card structure
- navigation structure
- image placement
- responsive breakpoints
- copy
- static data
- API contracts
- section anchors
- SEO metadata
- footer design

Only add:

- smooth scrolling
- subtle reveal motion
- subtle stagger
- refined hover transitions where useful

==================================================
17. TEST RESPONSIVENESS
=======================

Verify at least:

375px
768px
1024px
1440px

Check:

- mobile scrolling remains natural
- no horizontal overflow
- no element remains invisible after reveal
- animations do not cause layout shifts
- anchor navigation works
- navbar links work
- footer links work
- browser resize behaves correctly

==================================================
18. VALIDATION
==============

After implementation run:

pnpm exec svelte-kit sync
pnpm check
pnpm build

Fix all errors.

Then report:

1. dependencies installed
2. files created
3. files modified
4. Lenis implementation
5. reveal implementation
6. components receiving animations
7. reduced-motion behavior
8. performance safeguards
9. validation results

Do NOT just say "done".

==================================================
19. FINAL QUALITY BAR
=====================

The desired feeling is:

smooth
calm
responsive
premium
institutional
professional

NOT:

flashy
cinematic
overanimated
gaming-like
marketing-heavy
AI-generated-looking

The user should feel that scrolling is smoother and the interface is more polished, but animations should not distract from reading the public information.

Proceed by inspecting the existing project first, then implement the smallest clean solution that achieves this.
