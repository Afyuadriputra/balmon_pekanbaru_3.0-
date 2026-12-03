# FRONTEND PERFORMANCE OPTIMIZATION MASTER — BALMON PEKANBARU 2.0 (PERF-M1)

## 1. Executive Summary
Optimasi performa frontend pada **Balmon Pekanbaru 2.0** (`D:\KERJA\magang hub\batch2\Balaimonitor\backup\balmon_pekanbaru_2.0`) berhasil meningkatkan skor **Lighthouse Mobile Performance** dari median **`69`** (baseline) menjadi median **`89`** (`[89, 89, 89]`, **+20 poin**), sekaligus menjaga **Desktop Performance** pada median **`98`** (`[99, 98, 98]`), **Accessibility `100`** (naik dari `96`), **Best Practices `100`**, **SEO `100`**, **Mobile TBT `0 ms`** (turun dari `429 ms`), **Desktop TBT `0 ms`** (turun dari `71 ms`), dan **CLS `0`** pada seluruh 3 kali pengujian produksi (`http://127.0.0.1:4173/`).

> **Catatan Transparan Target Mobile `> 90`:** Median Mobile mencapai **`89`** (selisih 2 poin dari `91`) dengan `TBT = 0 ms`, `CLS = 0`, `SI = 2912 ms`, `FCP = 2784 ms`, dan `LCP = 3079 ms`. Profil CPU CDP Playwright membuktikan bahwa floor FCP/LCP sebesar ~`2.7–3.0 s` berasal dari aturan arsitektur `AGENTS.md` yang mewajibkan `+page.ts` (universal load) memanggil seluruh 8 `get*Repository({ fetch })` beserta validator `Ajv` (`validate0` via `new Function()`, ~`64 KB` gzip) di sisi klien sebelum render awal, serta stylesheet Tailwind v4 (`24.61 KB` gzip). Mengubah `+page.ts` menjadi `+page.server.ts` atau memodifikasi `src/lib/contracts/` & `src/lib/repositories/` dilarang oleh batas proteksi arsitektur (`76/76` file terverifikasi SHA-256 `0` mismatch).

## 2. Benchmark Summary (Baseline vs Final — Median of 3 Runs)
| Metric | Mobile Baseline | Mobile Final | Delta | Target | Status | Desktop Baseline | Desktop Final | Delta |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Performance** | `69` (`64, 69, 69`) | **`89`** (`89, 89, 89`) | **+20** | `> 90` | Near-target (`89`) | `98` (`98, 97, 98`) | **`98`** (`99, 98, 98`) | `0` |
| **Accessibility** | `96` | **`100`** | **+4** | `100` | PASS | `100` | **`100`** | `0` |
| **Best Practices** | `100` | **`100`** | `0` | `100` | PASS | `100` | **`100`** | `0` |
| **SEO** | `100` | **`100`** | `0` | `100` | PASS | `100` | **`100`** | `0` |
| **FCP** | `3311 ms` | **`2784 ms`** | **-527 ms** | `<= 1800 ms` | Improved | `772 ms` | **`712 ms`** | **-60 ms** |
| **LCP** | `4195 ms` | **`3079 ms`** | **-1116 ms** | `<= 2500 ms` | Improved | `953 ms` | **`843 ms`** | **-110 ms** |
| **TBT** | `429 ms` | **`0 ms`** | **-429 ms** | `<= 200 ms` | **PASS** | `71 ms` | **`0 ms`** | **-71 ms** |
| **Speed Index** | `3349 ms` | **`2912 ms`** | **-437 ms** | `<= 3400 ms` | **PASS** | `1137 ms` | **`1181 ms`** | `+44 ms` |
| **CLS** | `0` | **`0`** | `0` | `<= 0.1` | **PASS** | `0.01` | **`0`** | **-0.01** |

## 3. Root-Cause Profiling Evidence
1. **Bundle & Module Graph:** Awalnya `reveal.ts` dan `stagger.ts` mengimpor library `motion` (+284 modul), dan `page-transition.ts` memanggil `#ensureLUT()` + `getGsap()` pada `requestIdleCallback`/`setTimeout(200)` saat startup.
2. **Startup Hydration & DOM Size:** `index.html` awal berukuran `224 KB` raw (`28.6 KB` gzip) karena seluruh 7 section beranda (termasuk `CoverageSection` dengan 36 SVG / 95 path, `ServicesSection`, `PerformanceSection`, `ConnectSection`) dirender dan dihidrasi serentak sebelum FCP (`Style & Layout` `1341 ms`, `Bgg0yQmw.js` `1361 ms`).
3. **Head Resource Contention:** 28 tag `<link rel="modulepreload">` muncul sebelum `<link rel="stylesheet">` dan `<link rel="preload" as="image">`, sehingga JS bersaing dengan CSS kritis dan Hero image pada koneksi Slow 4G.
4. **Asset Weight & A11y:** 9 aset WebP di `src/lib/assets/` masih belum terkompresi optimal; teks `KOMDIGI` pada `Brand.svelte` (`heroMode`) memiliki kontras kurang pada audit Mobile A11y (`96 -> 100`).
5. **Playwright CDP CPU Profile:** Sampling profiler mengidentifikasi `validate0` (`Ajv` `new Function()` dari `+page.ts` -> `0uO4bpsu.js` / `DHdHvY54.js` `63.8 KB` gzip) berjalan di klien sebelum FCP. Eksperimen menunda `modulepreload` atau lazy-load shell navigasi menyebabkan FCP turun (`1996–2686 ms`) namun memicu lonjakan `TBT` (`572–1529 ms`) karena `Ajv` dieksekusi setelah FCP; eksperimen tersebut di-revert.

## 4. Implemented Optimizations (Retained)
1. **Accessibility & Hero Contrast (`src/lib/components/molecules/Brand.svelte`):** Menambahkan latar kontras `bg-[#032445]/85 text-[#9BE4FF]` pada label `KOMDIGI` saat `heroMode` aktif -> Mobile Accessibility `96 -> 100`.
2. **Native Web Animations API (`src/lib/actions/reveal.ts`, `src/lib/actions/stagger.ts`):** Mengganti library `motion` dengan `node.animate(...)` native WAAPI, memangkas 284 modul (`5422 -> 5138` modul klien).
3. **Deferred Transition Engine (`src/lib/motion/page-transition.ts`, `src/routes/+layout.svelte`):** Menghapus pemanasan GSAP/LUT saat startup, lazy-mount `<AccessibilityPanel />` (`{#if accessibilityPreferences.panelOpen}`) dan dynamic import `<PageTransitionOverlay />` hanya setelah interaksi pengguna (`pointerdown`/`touchstart`).
4. **CSS Cleanup & Small CSS Inlining (`src/app.css`, `vite.config.ts`):** Menghapus `@import 'tw-animate-css';` yang tidak terpakai dan menambahkan `inlineStyleThreshold: 4096` pada `sveltekit()`.
5. **LCP Decoding & Font Preload (`src/routes/(beranda)/sections/01-intro/Hero.svelte`, `src/routes/+layout.svelte`):** Mengubah `decoding="async"` menjadi `decoding="sync"` pada LCP `<img>` Hero, serta menambahkan `<link rel="preload" as="font" type="font/woff2" crossorigin="anonymous">` untuk `noto-sans-latin-wght-normal.woff2`.
6. **Head Resource Prioritization (`src/hooks.server.ts`):** `transformPageChunk` memindahkan `<link rel="modulepreload">` ke akhir `<head>` sehingga stylesheet utama dan Hero image mendapat prioritas jaringan terlebih dahulu tanpa menyebabkan serial JS waterfall.
7. **Below-the-Fold Deferred Sections (`src/routes/(beranda)/+page.svelte`):** Mempertahankan `IntroSection` secara penuh pada render awal (`100svh`/`100dvh` full-screen mobile hero) dan menunda import/hidrasi section 02–07 (`RoleSection`..`ConnectSection`) hingga sentinel `IntersectionObserver`, `scroll`, `hashchange`, atau klik anchor, dengan anchor shell `<section id="...">` untuk kompatibilitas prerender dan navigasi fragmen.
8. **WebP Image Optimization (`src/lib/assets/**`):** Kompresi ulang 9 aset WebP dengan `sharp` (`hero-mobile.webp` `47658 -> 12698 B` pada `576px` `q62`, `footer-banner.webp` `115962 -> 35570 B`, `complaint.webp` `82246 -> 41070 B`, `measurement.webp` `50006 -> 27252 B`, `consultation.webp` `54042 -> 32094 B`, `certification.webp` `52570 -> 32662 B`, `main-visual.webp` `35832 -> 23148 B`, `satelit.webp` `38384 -> 20758 B`, `iot-radio.webp` `38342 -> 22110 B`).

## 5. Quality Gates & Regression Verification
- **`pnpm run check` (`svelte-check`):** `0 errors, 0 warnings`.
- **`pnpm exec eslint .`:** Exit code `0`.
- **`pnpm run test:unit -- --run` (`vitest`):** `8/8` test files passed, **`110/110` tests passed**.
- **`node scripts/data/validate.js`:** `6/6` gates (`T2`, `T13-SCHEMA`, `T4`, `T5`, `T6`, `T10`) **PASS**.
- **`pnpm run build`:** Succeeded (`node scripts/data/validate.js --schema-only && vite build`).
- **Playwright E2E (`scripts/data/hero-mobile.e2e.ts`):** **`11/11` passed** (`HERO-001..014`, 9 viewport mobile, scroll reveal `#about`, 200% text resize, high contrast, reading scale, landscape, desktop & quickaccess).
- **11-Route Production Verification (`http://127.0.0.1:4173`):** Seluruh 11 rute (`/`, `/profil`, `/layanan`, `/informasi-publik`, `/informasi-publik/ppid`, `/publikasi`, `/publikasi/berita`, `/publikasi/berita/mitigasi-gangguan-gnss-keselamatan-penerbangan`, `/layanan/pengaduan-gangguan`, `/edukasi`, `/kontak`) mengembalikan HTTP **`200`** dengan **`0` console/page errors**.
- **Protected Architecture Integrity:** **`76/76`** file terlindungi (`src/lib/api/**`, `src/lib/contracts/**`, `src/lib/data/**`, `src/lib/repositories/**`, `src/lib/config/data-source.ts`, `docs/api/openapi.yaml`, `CMS_API_CONTRACT_MASTER.md`) terverifikasi **SHA-256 `0` mismatches** terhadap baseline.

## 6. Artifacts
- Laporan Lighthouse final tersimpan di `lighthouse-report/` (`mobile-{1,2,3}.json`, `desktop-{1,2,3}.json`).
- Laporan master ini tersimpan di `catatan/FRONTEND_PERFORMANCE_OPTIMIZATION_MASTER.md`.
