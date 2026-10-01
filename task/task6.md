
You are working on an existing SvelteKit 5 + Svelte 5 + Tailwind CSS 4 project.

PROJECT CONTEXT

- Framework: SvelteKit 5
- Svelte 5 runes
- Tailwind CSS 4
- TypeScript strict
- pnpm
- Existing UI/UX is already approved.
- DO NOT redesign anything.
- DO NOT change layout, spacing, colors, typography, border radius, visual hierarchy, responsive composition, card sizes, grid placement, content order, copywriting, hover style, animation style, or visual appearance unless absolutely required for a technical bug.
- Preserve the current DOM appearance as closely as possible.

CURRENT LIGHTHOUSE STATUS
Desktop:

- Performance: 99
- Accessibility: 100
- Best Practices: 73
- SEO: 100
- FCP: 0.48 s
- LCP: 0.84 s
- TBT: 9 ms
- CLS: 0.000

Mobile:

- Performance: 77
- Accessibility: 100
- Best Practices: 73
- SEO: 100
- FCP: 2.02 s
- LCP: 5.21 s
- TBT: 158 ms
- CLS: 0.000
- Main-thread work: about 3.0 s

CURRENT KNOWN ISSUES

1. BROKEN MAP IMAGE SOURCE
   Lighthouse currently detects:
   <img src="" alt="Peta infografis wilayah kerja Provinsi Riau" ...>

The asset exists in the build output:
"Peta Infografis Provinsi Riau....webp"
around 452 KB.

Expected component usage:
data.workRegion.map.image.source.src

Inspect:
src/routes/(beranda)/data/04-coverage.ts
src/routes/(beranda)/sections/04-coverage/WorkRegion.svelte

Fix the data flow so the generated HTML contains a valid image URL.

IMPORTANT:

- Do not replace the map design.
- Do not wrap it in a card.
- Keep object-contain.
- Keep the map fully visible.
- Preserve current responsive sizing.
- Add explicit width and height using the actual intrinsic dimensions if available.
- Keep loading="lazy" and decoding="async".

2. FAVICON 404
   Lighthouse reports:
   http://localhost:4173/favicon.ico -> 404

Fix favicon handling using the existing project branding if an appropriate favicon already exists.
Search the repository first.

Preferred:
static/favicon.ico

If no favicon.ico exists but another favicon SVG/PNG already exists, configure it properly instead of inventing a new logo.

Do not change visible UI.

3. ACCESSIBLE NAME MISMATCH IN NAVBAR
   Current navbar home/logo links use aria-label values that do not contain or match the visible text.

Examples:
aria-label="Balmon Pekanbaru - Beranda"
or
aria-label="Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru - Beranda"

Lighthouse reports:
"Text inside the element is not included in the accessible name."

Inspect:
src/routes/_shell/Navbar.svelte
src/routes/_shell/MobileNav.svelte

Fix this accessibility issue without changing visible content.

Preferred fix:

- If the visible text and image already provide a sufficient accessible name, remove the unnecessary aria-label.
- Do not add duplicate hidden text unless necessary.
- Preserve exact UI appearance.

4. THIRD-PARTY IMAGE / COOKIE ISSUE
   The current largest external image is a Pexels image:
   ~494 KB
   source dimensions roughly 4000x5217
   rendered around 322x483 on mobile.

It also causes third-party cookies:
__cf_bm
_cfuvid

Find where this image is configured in homepage data/components.

Do NOT change the image subject or visible crop unless necessary.

Preferred optimization:

- Download/store it locally only if licensing / existing project usage permits.
- Keep equivalent visual content.
- Resize to a practical maximum resolution around 800-1000 px on the longest rendered axis, or suitable 2x DPR size.
- Convert to WebP or AVIF.
- Target roughly 60-100 KB if visual quality remains acceptable.
- Update the data source to use the local asset.
- Preserve alt text.
- Preserve object-cover/object-position and current card appearance.

If downloading is not possible in this environment:

- Keep the current external image.
- Implement responsive image sizing if supported by the current setup.
- Do not break the build.

5. POSTEL PNG IMAGE OPTIMIZATION
   Current image:
   https://postel.go.id/uploads/pages/20241218003332-Picture1.png
   ~248 KB

Rendered roughly 665x402.

Optimize without visible UI changes.

Preferred:

- Local optimized WebP/AVIF version
- around 800-1000 px wide
- roughly 60-100 KB if possible
- preserve aspect ratio
- preserve alt text and object-cover behavior

If downloading is not possible, do not invent or replace the image.

6. IMAGE DELIVERY
   Current mobile estimated image savings:
   about 1.1 MB.

Audit image tags in homepage sections.

For non-LCP images:

- loading="lazy"
- decoding="async"
- explicit width and height where possible
- do not eager-load below-the-fold images
- avoid fetchpriority="high" outside the LCP hero

For the hero:

- keep loading="eager"
- keep fetchpriority="high"
- keep current hero image and responsive behavior
- do NOT visually redesign hero

7. SECTION 03 BACKGROUND
   Previously a section3.webp ~988 KB existed and caused major waste.
   It has already been removed from the active network audit.

DO NOT reintroduce that heavy asset.
If references remain, remove only stale references that are no longer used.
Do not change current visible UI if it is already correct.

8. MAIN-THREAD WORK
   Mobile main-thread work remains around 3.0 s.

Do a conservative audit only.

Investigate:

- repeated per-card reveal/stagger actions
- unnecessary IntersectionObservers
- client-only initialization
- unnecessary reactive computations
- expensive layout-triggering JS
- Lenis initialization on mobile
- duplicated event listeners
- repeated DOM measurements

Important:

- DO NOT remove visible animations globally.
- DO NOT alter animation timing/style unless necessary.
- Prefer reducing duplicate work while keeping the same visual behavior.
- If Lenis is active on mobile, consider disabling it below 1024px while preserving native scroll behavior.
- Respect prefers-reduced-motion.

9. DO NOT TOUCH APPROVED UI
   Do not change:

- desktop bento grid
- mobile bento grid
- section ordering
- copy
- color palette
- spacing system
- border radii
- typography
- card proportions
- image crops unless needed for optimization
- CTA appearance
- visual hierarchy

10. CHECK EXISTING ACTION FILES
    Verify these imports resolve:
    $lib/actions/reveal
    $lib/actions/stagger

Do not delete working actions.
If an action is unused, remove only the unused import.
Do not silently change animation behavior.

11. DO NOT DELETE GENERATED OR SOURCE FILES RECKLESSLY
    Do not run commands like:
    Get-ChildItem -Path . -Recurse -Filter "section3.*" | Remove-Item

Do not delete arbitrary source assets.
Do not edit .svelte-kit manually.

12. VALIDATION REQUIRED
    After changes run:

pnpm exec svelte-kit sync
pnpm check
pnpm build

All must pass.

Then, if a preview server can be started:

pnpm preview

Run Lighthouse mobile and desktop for:
performance, accessibility, best-practices, seo

TARGETS
Desktop:

- Performance >= 95
- Accessibility 100
- Best Practices >= 95 if realistically achievable
- SEO 100
- LCP < 2.5 s
- CLS < 0.10

Mobile:

- Performance >= 85 first pass, preferably >= 90
- Accessibility 100
- Best Practices >= 95 if realistically achievable
- SEO 100
- TBT < 200 ms
- CLS < 0.10
- improve LCP from current 5.21 s

OUTPUT FORMAT

After finishing, return:

1. Files changed
2. Exact issue fixed in each file
3. Performance-related changes
4. Accessibility / Best Practices fixes
5. Commands executed
6. pnpm check result
7. pnpm build result
8. Lighthouse before vs after
9. Remaining issues, if any

IMPORTANT:
Do not claim a Lighthouse improvement unless you actually ran it.
Do not claim a file was optimized if it was not.
Do not replace unavailable external assets with placeholders.
Do not introduce any UI/UX redesign.
