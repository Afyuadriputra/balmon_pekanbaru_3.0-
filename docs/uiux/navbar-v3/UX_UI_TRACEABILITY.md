# UX/UI TRACEABILITY MATRIX (UX 1–40 & UI 41–85) — NAVBAR V3.0

Status Legend: `IMPLEMENTED` | `EVALUATED` | `VALIDATED` | `NOT_APPLICABLE`

## A. UX Framework (1–40)
| ID | Principle | Relevance & Decision | Implementation | Verification | Status |
|---|---|---|---|---|---|
| 1–2 | Human- & User-Centered Design | Clear public service paths & complaint priority | `Navbar.svelte`, `MobileNav.svelte`, `ComplaintCTA.svelte` | Visual + DOM check | `IMPLEMENTED` |
| 3–4 | Cognitive Load & Mental Model | Keep 6 familiar Indonesian labels (`Beranda`..`Kontak`) | `data/navigation.ts` | `navigation.task16.1.test.ts` | `VALIDATED` |
| 5–6 | Affordance & Feedback | Chevron rotation, 2px gold indicator, hover/focus states | `Navbar.svelte`, `MegaMenu.svelte` | Playwright + visual | `IMPLEMENTED` |
| 7–10 | Hick's, Fitts's, Miller's, Jakob's Law | 6 top-level items, `>=44px` touch targets, logo left / CTA right | `Brand.svelte`, `Navbar.svelte`, `MobileNav.svelte` | Computed styles + QA | `IMPLEMENTED` |
| 11–16 | Tesler's, Peak-End, Von Restorff, Serial Position, Proximity, Similarity | Red `Pengaduan` CTA stands out; brand/nav/utility grouped cleanly | `Navbar.svelte`, `app.css` | Visual critique | `IMPLEMENTED` |
| 17–24, 29–30, 33–35 | User Interview, Survey, Persona, Empathy/Journey Map, Card Sorting, Tree Testing, Usability Testing, Think Aloud, A/B, SUS, UEQ | Requires human participants; not fabricated | — | `NOT_EXECUTED` (real-user study pending) | `EVALUATED` |
| 25–28 | Information Architecture, User Flow, Wireframing, Prototyping | Preserved IA; Design Contract + live SvelteKit build | `DESIGN_CONTRACT.md`, `navigation.ts` | `navigation.task16.1.test.ts` | `IMPLEMENTED` |
| 31–32, 36–40 | Heuristic Eval, Cognitive Walkthrough, Visibility of Status, Error Prevention, Recognition, User Control, Consistency | `aria-current="page"`, active group auto-expand, Escape/outside-click close, interaction lock | `nav-state.svelte.ts`, `MobileNav.svelte`, `Navbar.svelte` | Unit tests + Playwright | `IMPLEMENTED` |

## B. UI Framework (41–85)
| ID | Principle | Relevance & Decision | Implementation | Verification | Status |
|---|---|---|---|---|---|
| 41–48 | Visual Hierarchy & Gestalt (Proximity, Similarity, Continuity, Closure, Figure-Ground, Common Region) | 3-region header (`Brand` / `Nav` / `Utility`), 2-region `MegaMenu` | `Navbar.svelte`, `MegaMenu.svelte` | Visual inspection | `IMPLEMENTED` |
| 49–60 | Color, Typography, Grid, Alignment, Whitespace, Contrast | `Noto Sans Variable`, `1320px` aligned container, `--nav-*` tokens | `app.css`, `Navbar.svelte` | `D01`–`D12` screenshots | `IMPLEMENTED` |
| 61–71 | Consistency, Design System, Component/Atomic Design, Iconography, Imagery, Signifiers, Motion | 3-layer tokens, `@lucide/svelte`, official `komdigi-logo.svg`, `220ms` transform transitions | `Brand.svelte`, `app.css`, `MegaMenu.svelte` | `svelte-check` + visual | `IMPLEMENTED` |
| 72–76 | Responsive, Mobile-First, Accessibility, Contrast, Dark Mode | `hero-dark`/`hero-light`/`solid`/`high-contrast`; global website dark mode intentionally excluded | `nav-logic.ts`, `MobileNav.svelte` | 7 viewports + `accessibility.test.ts` | `IMPLEMENTED` |
| 77–85 | Style Evaluation (Flat, Material, Skeuomorphism, Neumorphism, Glassmorphism, Brutalism, Minimalist, Mockup, Style Guide) | Adopted Minimalist + Flat + Swiss precision + subtle `backdrop-blur-md` on solid/light; rejected neumorphism, brutalism, skeuomorphism | `DESIGN_CONTRACT.md`, `app.css` | Visual critique | `EVALUATED` |
