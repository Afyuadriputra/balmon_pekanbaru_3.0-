# M7 — Implementation Report
**Project:** Balmon Pekanbaru 3.0  
**Date:** 2026-12-16

---

## 1. Single Source of Truth (`src/lib/config/institution.ts`)
Konfigurasi terpusat `INSTITUTION_IDENTITY` menyimpan:
- `officialName`: `'Balai Monitor Spektrum Frekuensi Radio dan Infrastruktur Digital Kelas I Pekanbaru'`
- `officialNameMain`: `'Balai Monitor Spektrum Frekuensi Radio dan Infrastruktur Digital'`
- `shortName`: `'Balmon Pekanbaru'`
- `compactSubtitle`: `'Spektrum Radio & Infrastruktur Digital'`
- `classificationLocation`: `'Kelas I Pekanbaru'`
- `ministry`: `'Kementerian Komunikasi dan Digital Republik Indonesia'`
- `ministryShortName`: `'KOMDIGI'`
- `accessibleBrandLabel`: `'KOMDIGI — Balmon Pekanbaru (Balai Monitor Spektrum Frekuensi Radio dan Infrastruktur Digital Kelas I Pekanbaru), Beranda'`

---

## 2. Files Changed & Created

| File | Action | Purpose |
|---|---|---|
| `src/lib/config/institution.ts` | Created | Single source of truth identitas kelembagaan |
| `src/lib/config/institution.test.ts` | Created | Unit test nomenklatur & integrasi komponen |
| `src/lib/components/molecules/Brand.svelte` | Modified | Responsive branding 3-tingkat (C/B/A) + `aria-label` tunggal |
| `src/lib/components/organisms/shell/Navbar.svelte` | Modified | Penyesuaian lebar kontainer brand `2xl:w-[360px]` |
| `src/lib/components/organisms/shell/Footer.svelte` | Modified | Pembaruan hak cipta dengan `INSTITUTION_IDENTITY.officialName` |
| `src/routes/+layout.svelte` | Modified | Penambahan `<meta property="og:site_name" ... />` |
| `src/routes/profil/+page.svelte` | Modified | Pembaruan `<title>` ringkas & `<meta name="description">` |
| `src/routes/(beranda)/sections/01-intro/Hero.svelte` | Modified | Penyesuaian margin/padding offset hero mobile (`73 px` `< 640px`, `86 px` `>= 640px`) agar `100svh` utuh |
| `scripts/data/navbar-mobile.e2e.ts` | Modified | Penyesuaian selector E2E terhadap `Brand.svelte` responsif |

---

## 3. Architecture, Accessibility & Performance
- **Boundaries:** Tidak ada perubahan pada `src/lib/api/**`, `src/lib/contracts/**`, `src/lib/data/**`, `src/lib/repositories/**`, atau `CMS_API_CONTRACT_MASTER.md`.
- **Accessibility:** Target sentuh `>= 44 px`, bebas `overflowX` pada `320 px`–`1920 px` (termasuk High Contrast + 150% text scale), tidak ada duplicate DOM text bagi screen reader.
- **Performance:** Murni CSS responsive breakpoints (`sm:`, `2xl:`) tanpa JS resize listener, tanpa font/CDN baru, tanpa dependency baru.
