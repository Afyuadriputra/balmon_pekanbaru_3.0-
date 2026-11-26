# M0 — Frontend Discovery and Atomic Design Architecture Audit

**Proyek:** Website Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru — Kementerian Komunikasi dan Digital Republik Indonesia (Balmon Pekanbaru 2.0)  
**Tanggal Audit:** 2026-11-26  
**Status Audit:** `M0_FRONTEND_DISCOVERY_COMPLETE_READY_FOR_ARCHITECTURE_DISCUSSION`  
**Sifat Audit:** *Read-only discovery* (nol perubahan pada source code aplikasi, konfigurasi, maupun dependensi)

---

## Daftar Isi

- [1. Executive Summary](#1-executive-summary)
- [2. Audit Scope and Methodology](#2-audit-scope-and-methodology)
- [3. Project Environment and Technology Stack](#3-project-environment-and-technology-stack)
- [4. Existing Project Structure](#4-existing-project-structure)
- [5. Complete Source Code Inventory](#5-complete-source-code-inventory)
- [6. Current Application Architecture](#6-current-application-architecture)
- [7. Routing and Page Architecture](#7-routing-and-page-architecture)
- [8. Homepage Architecture](#8-homepage-architecture)
- [9. Application Data Architecture](#9-application-data-architecture)
- [10. Repository, API, Contract and Mapper Analysis](#10-repository-api-contract-and-mapper-analysis)
- [11. Complete Component Inventory](#11-complete-component-inventory)
- [12. Atomic Design Classification Matrix](#12-atomic-design-classification-matrix)
- [13. Design System and Styling Audit](#13-design-system-and-styling-audit)
- [14. Existing UI Primitives](#14-existing-ui-primitives)
- [15. Component Duplication Analysis](#15-component-duplication-analysis)
- [16. Asset Management Audit](#16-asset-management-audit)
- [17. State Management, Accessibility and Motion](#17-state-management-accessibility-and-motion)
- [18. Naming and Import Architecture](#18-naming-and-import-architecture)
- [19. Solo Developer Maintainability Assessment](#19-solo-developer-maintainability-assessment)
- [20. Performance and Accessibility Findings](#20-performance-and-accessibility-findings)
- [21. Testing and Quality Baseline](#21-testing-and-quality-baseline)
- [22. Current Architecture Scoring](#22-current-architecture-scoring)
- [23. Technical Debt Register](#23-technical-debt-register)
- [24. Architecture Options Comparison](#24-architecture-options-comparison)
- [25. Recommended Architecture](#25-recommended-architecture)
- [26. Preliminary Migration Mapping](#26-preliminary-migration-mapping)
- [27. Dependency and Component Ownership Rules](#27-dependency-and-component-ownership-rules)
- [28. Proposed Refactoring Roadmap](#28-proposed-refactoring-roadmap)
- [29. Risks and Regression Prevention](#29-risks-and-regression-prevention)
- [30. Decisions Requiring User Approval](#30-decisions-requiring-user-approval)
- [31. Audit Coverage and Evidence Register](#31-audit-coverage-and-evidence-register)
- [32. Final Assessment and Readiness Status](#32-final-assessment-and-readiness-status)

---

## 1. Executive Summary

Frontend **Balmon Pekanbaru 2.0** dibangun di atas **Svelte 5** (`^5.56.1`, runes-first), **SvelteKit 2** (`^2.63.0`), **TypeScript 6** (`^6.0.3`), dan **Tailwind CSS v4** (`^4.3.0`) dengan **242 file aktif** di dalam `src/` (termasuk **73 komponen `.svelte`**, **11 route aktif**, **8 domain data**, dan **22 file JSON kanonikal**). Seluruh 11 route dikonfigurasi dengan `export const prerender = true` dan memiliki fondasi data layer yang kuat: `ApiClient`, `DataSourceConfig`, `RepositoryProvider`, JSON Schema Draft 2020-12 (`Ajv`), dan mapper.

Namun, hasil audit source code aktual mengungkap ketidaksinkronan antara lapisan arsitektur akibat evolusi bertahap (*incremental task-based development*):

1. **Reverse Dependency & Circular Imports (`CRITICAL` / `HIGH`)**: CodeGraph mendeteksi **5 grup circular import (25 file)** (`codegraph cycles`). Penyebab utamanya adalah file di `src/lib/mappers/` (`site-content.mapper.ts`, `coverage.mapper.ts`, `asset-registry.ts`) yang mengimpor tipe maupun aset `.webp` secara langsung dari `src/routes/(beranda)/`, serta facade `src/lib/content/*.ts` yang saling mengimpor tipe dengan `src/lib/mappers/*.ts`.
2. **Homepage Half-Migrated ke Repository Pattern (`HIGH`)**: Sebanyak 10 dari 11 route sudah sepenuhnya menggunakan `get*Repository({ fetch })` asinkron. Namun, `src/routes/(beranda)/+page.ts` (`L38-L138`) hanya memigrasi 3 domain (`contacts`, `publications`, `site_content`), sedangkan 4 section beranda (`02-role`, `03-services`, `04-coverage`, `05-performance`) masih di-load secara sinkron di level modul melalui `src/routes/(beranda)/data/02-role.ts` s.d. `05-performance.ts`.
3. **Hardcoded UI Copy & Route Links di Dalam Mapper (`MEDIUM`)**: `coverage.mapper.ts`, `performance.mapper.ts`, dan `institution.mapper.ts` menyimpan teks UI, label tombol, dan path route (`/informasi-publik?kategori=regulasi`, `/profil#tugas-fungsi`).
4. **Asset Deadweight & Duplikasi Lokasi (`MEDIUM`)**: Ditemukan aset tidak terpakai berukuran besar di dalam `src/routes/(beranda)/sections/01-intro/asset/backup/` (total ~3.8 MB), `backround1.png` (1.77 MB), `backroundmobile1.png` (1.71 MB), `fungsi.png` (705.6 KB), serta `static/funny-two-ducks-*.webp` (15.8 KB) dan `static/svg/transisi.svg` (0 byte).
5. **Dual Styling System & Hardcoded Tokens (`MEDIUM`)**: `src/app.css` mendefinisikan token CSS (`--color-primary-navy`, `--color-komdigi-blue`, dll.), sementara komponen beranda mayoritas memakai hex literal (`#102F46`, `#006FB4`, `#DCE7EE`) dan rute internal memakai stylesheet terpisah `src/lib/internal.css`.
6. **Baseline Kualitas Teknis Kuat (`PASS`)**: `svelte-check` lulus (0 errors, 0 warnings), `eslint .` lulus (0 errors), `node scripts/data/validate.js` lulus semua gate (22/22 JSON), `vitest --run` lulus **108/108 tests** (7 file), dan `vite build` berhasil. Hanya `prettier --check .` yang gagal (378 file karena belum dijalankan formatter pada file markdown/cache/CRLF).

**Rekomendasi Utama:** **Opsi C — SvelteKit Native + Lightweight Atomic Design** (Weighted Score: **4.50 / 5.00**). Pendekatan ini mempertahankan *file-based routing* dan *route colocation* SvelteKit untuk komponen spesifik halaman, memusatkan design tokens + shared atoms/molecules/organisms secara selektif di `src/lib/`, memutus reverse dependency `lib -> routes`, dan menjaga arsitektur tetap proporsional bagi *solo developer*.

---

## 2. Audit Scope and Methodology

- **Cakupan Aktif:** `src/`, `static/`, `scripts/`, serta file konfigurasi root (`package.json`, `vite.config.ts`, `tsconfig.json`, `components.json`, `eslint.config.js`, `prettier.config.js`, `playwright.config.ts`, `.env.example`, `.gitignore`).
- **Konteks Pendukung:** `docs/`, `task/`, `README.md`, dan laporan Lighthouse historis (`docs/architecture/task18-performance-lighthouse-report.md`). Ditemukan bahwa `README.md` sudah usang (masih menyebut `src/lib/api/` berukuran 0 byte dan belum mencantumkan 10 internal routes).
- **Area Dikecualikan dari Pembacaan Mendalam:** `node_modules/`, `.svelte-kit/`, `.codegraph/`, `.trail/`, `graft/`, `backup-before-update-20261013-105338/`.
- **Alat Eksplorasi & Verifikasi:**
  - `codegraph status`, `codegraph explore`, dan `codegraph cycles --json` (terindeks: 186 file, 2.187 nodes, 4.419 edges).
  - `trail status`, `trail map`, dan `trail ask --source` (terindeks: 190 file, 516 symbols, 1.394 edges).
  - Inspeksi source code langsung pada seluruh konfigurasi, route loaders, repositories, mappers, contracts, stylesheets, dan komponen Svelte kunci.
  - Pengujian baseline non-destruktif (`validate.js`, `test-provider-switching.js`, `svelte-check`, `eslint`, `prettier --check`, `vitest --run`, `vite build`).
- **Tingkat Verifikasi:**
  - `VERIFIED_BY_SOURCE`: Dibuktikan dari pembacaan source code/konfigurasi aktual.
  - `VERIFIED_BY_TEST`: Dibuktikan dari eksekusi skrip/test suite pada sesi ini.
  - `VERIFIED_BY_RUNTIME`: Dibuktikan dari output build/runtime tooling.
  - `INFERRED`: Disimpulkan dari pola kode tanpa eksekusi penuh (mis. Playwright E2E yang tidak dijalankan).
  - `NOT_VERIFIED`: Belum dieksekusi langsung (mis. Playwright E2E dan Lighthouse live run).

---

## 3. Project Environment and Technology Stack

Seluruh versi di bawah ini diverifikasi dari `package.json:L1-L71` dan konfigurasi proyek (`VERIFIED_BY_SOURCE`).

| Kategori | Teknologi / Library | Versi (`package.json`) | Peran & Status Penggunaan Aktual |
|---|---|---|---|
| **Framework** | SvelteKit (`@sveltejs/kit`) | `^2.63.0` | Routing berbasis direktori, `prerender = true` pada 11 route (`VERIFIED_BY_SOURCE`) |
| **Core UI** | Svelte (`svelte`) | `^5.56.1` | Svelte 5 Runes murni (`$state`, `$derived`, `$props`, `$effect`, `{@render}`) dipaksakan di `vite.config.ts:L57-L62` |
| **Language** | TypeScript (`typescript`) | `^6.0.3` | `strict: true`, `allowJs: true`, `checkJs: true`, `moduleResolution: "bundler"` (`tsconfig.json:L3-L13`) |
| **Build Tool** | Vite (`vite`) | `^8.0.16` | Konfigurasi SvelteKit, Tailwind v4, Vitest, dan Rollup Visualizer terpusat di `vite.config.ts` (tidak ada `svelte.config.js`) |
| **Package Manager** | pnpm | via `pnpm-lock.yaml` | `pnpm-workspace.yaml` tersedia; scripts di `package.json` tetap memakai `npm run` di beberapa baris (`L16`) |
| **Styling** | Tailwind CSS (`@tailwindcss/vite`) | `^4.3.0` | Tailwind v4 CSS-first di `src/app.css:L1-L3` (`tw-animate-css`, `shadcn-svelte/tailwind.css`), ditambah `src/lib/internal.css` |
| **UI Primitives** | `bits-ui` + `shadcn-svelte` | `^2.19.2` / `^1.7.0` | Style `sera`, `baseColor: taupe` (`components.json:L5-L17`); digunakan di `ui/` dan navigasi (`Navbar`, `MobileNav`, `AccessibilityPanel`) |
| **Icons** | `@lucide/svelte` | `^1.52.0` | Library ikon utama di seluruh shell, beranda, dan halaman internal |
| **Animation & Scroll** | `motion`, `gsap`, `lenis` | `^13.4.6`, `^3.15.0`, `^1.3.26` | `motion` (`reveal`, `stagger`), `gsap` (lazy-loaded untuk `PageTransitionController`), `lenis` (lazy-loaded desktop smooth scroll) |
| **GIS / Map** | `d3-geo` | `^3.1.1` | Lazy-loaded di `RiauMap.svelte:L42` untuk proyeksi GeoJSON `static/geojson/riau.geojson` |
| **Validation** | `ajv` + `ajv-formats` | `8.20.0` / `3.0.1` | Validasi JSON Schema Draft 2020-12 saat runtime (`assertValidContract`) dan build-time (`validate.js`) |
| **Testing** | `vitest`, `@playwright/test`, `@vitest/browser-playwright` | `^4.1.8` / `^1.60.0` | Vitest dual project (`client` & `server` di `vite.config.ts:L82-L115`); Playwright E2E (`playwright.config.ts`) |
| **Lint & Format** | `eslint`, `prettier` | `^10.4.1` / `^3.8.3` | ESLint flat config (`eslint.config.js`); Prettier + `prettier-plugin-svelte` + `prettier-plugin-tailwindcss` |
| **Performance** | `lighthouse`, `@lhci/cli`, `rollup-plugin-visualizer` | `^13.5.0`, `^0.15.1`, `^7.1.1` | `visualizer` menghasilkan `bundle-stats.json` saat build (`vite.config.ts:L67-L74`) |
| **Font** | `@fontsource-variable/noto-sans` | `^5.3.0` | Diimpor di `src/routes/+layout.svelte:L6` dan direferensikan di `src/app.css:L27` |

### Analisis Dependensi Berpotensi Tidak Terpakai / Tumpang Tindih (`VERIFIED_BY_SOURCE`)

| Package | Lokasi di `package.json` | Temuan Penggunaan | Status |
|---|---|---|---|
| `web-vitals` (`^6.2.2`) | `dependencies` (`L69`) | 0 referensi di `src/` dan `scripts/` | **Unused candidate** |
| `svelte-icons-pack` (`^3.1.3`) | `devDependencies` (`L50`) | 0 referensi di `src/` dan `scripts/` (digantikan `@lucide/svelte`) | **Unused candidate** |
| `@tailwindcss/forms` (`^0.5.11`) & `@tailwindcss/typography` (`^0.5.19`) | `devDependencies` (`L28-L29`) | Tidak diimpor via `@plugin` di `src/app.css` | **Unused candidate** |
| `motion` (`^13.4.6`) & `gsap` (`^3.15.0`) | `dependencies` (`L66, L68`) | Keduanya aktif (`reveal`/`stagger` memakai `motion`; `page-transition` memakai `gsap`), menambah kompleksitas dua engine animasi | **Overlapping responsibility** |
| `cn` (`^0.4.0`) | `devDependencies` (`L35`) | Digunakan oleh `src/lib/utils.ts:L1`, namun `utils.ts` ada di runtime `src/lib/` sementara `cn` tercatat di `devDependencies` | **Misplaced dependency** |

---

## 4. Existing Project Structure

```text
balmon_pekanbaru_2.0/
├── .env.example                 # Template env: BALMON_API_BASE_URL + 8 domain sources
├── components.json              # Konfigurasi shadcn-svelte (style: sera, baseColor: taupe)
├── eslint.config.js             # ESLint 10 flat config (TS + Svelte + Prettier)
├── package.json                 # Scripts & dependencies
├── playwright.config.ts         # E2E config (**/*.e2e.{ts,js}, preview port 4173)
├── prettier.config.js           # Tabs, singleQuote, printWidth 100, Tailwind v4 plugin
├── tsconfig.json                # Extends .svelte-kit/tsconfig.json, strict + checkJs
├── vite.config.ts               # SvelteKit config (tanpa svelte.config.js), Tailwind, Vitest, Visualizer
├── static/                      # Aset publik root (favicon, geojson, placeholder, video, robots.txt)
├── scripts/
│   ├── data/                    # Skrip validasi kontrak, provider switching, dan E2E/a11y tasks
│   └── perf/                    # Skrip Lighthouse audit & transition stress test
├── docs/                        # Dokumentasi arsitektur, OpenAPI spec, dan laporan historis
├── task/                        # Log pekerjaan historis (task1..task18)
└── src/
    ├── app.html                 # Shell HTML (lang="id", favicon.ico, preload-data="hover")
    ├── app.d.ts                 # Namespace App SvelteKit (default)
    ├── app.css                  # Tailwind v4, tokens CSS, high-contrast overrides, editorial-copy
    ├── lib/
    │   ├── internal.css         # Stylesheet khusus halaman internal (/profil, /layanan, dll.)
    │   ├── utils.ts             # Re-export cn & tipe helper shadcn-svelte
    │   ├── accessibility/       # State & utilitas aksesibilitas (text-size, preferences.svelte.ts)
    │   ├── actions/             # Svelte actions: reveal.ts, stagger.ts
    │   ├── api/                 # ApiClient & struktur Error taxonomy
    │   ├── components/          # Komponen shared: accessibility/, motion/, ui/ (shadcn-svelte)
    │   ├── config/              # data-source.ts (env parser untuk static vs api)
    │   ├── content/             # Facade konten backward-compatible & tipe media.ts
    │   ├── contracts/           # JSON Schema (8), TS DTOs (9), validator Ajv, policy & integrity
    │   ├── data/                # 22 file JSON modular (8 folder domain)
    │   ├── mappers/             # 8 domain mapper + asset-registry.ts
    │   ├── motion/              # config.ts & page-transition.ts (GSAP spectral curtain)
    │   └── repositories/        # interfaces/, static/ (8), api/ (8), provider.ts, index.ts
    └── routes/
        ├── +layout.svelte       # Root shell: Navbar, MobileNav, Footer, AccessibilityPanel, PageTransitionOverlay, Lenis
        ├── +error.svelte        # Error boundary (404 / error -> UnderMaintenance.svelte)
        ├── _shell/              # Komponen shell navigasi, footer, brand, UnderMaintenance, data menu
        ├── (beranda)/           # Route group halaman utama (/) + 7 sections + data/ + assets/
        ├── edukasi/             # Route /edukasi
        ├── informasi-publik/    # Route /informasi-publik & /informasi-publik/ppid
        ├── kontak/              # Route /kontak
        ├── layanan/             # Route /layanan & /layanan/pengaduan-gangguan
        ├── profil/              # Route /profil
        └── publikasi/           # Route /publikasi, /publikasi/berita, /publikasi/berita/[slug]
```

---

## 5. Complete Source Code Inventory

Berdasarkan inspeksi langsung filesystem pada `src/`, `static/`, dan `scripts/` (`VERIFIED_BY_SOURCE`):

| Lokasi | Jumlah File | Rincian Kategori |
|---|---:|---|
| **`src/` (Total)** | **242** | 73 `.svelte`, 93 `.ts`, 4 `.js`, 31 `.json`, 2 `.css`, 1 `.html`, 38 media/aset (`.webp`, `.png`, `.svg`) |
| `src/routes/` | 112 | 11 `+page.svelte`, 11 `+page.ts`, 1 `+layout.svelte`, 1 `+error.svelte`, 32 komponen section beranda, 6 komponen `_shell/`, 7 data TS beranda, 2 data TS `_shell/`, 1 test file, 38 aset lokal, dll. |
| `src/lib/` | 127 | 16 komponen (`ui/`, `accessibility/`, `motion/`), 22 JSON data, 8 JSON schema + 1 `static-contracts.json`, 9 DTO types, 9 mappers + barrel, 18 repositories + provider/interfaces/barrels, 8 content facades, 6 test/fixture files, dll. |
| `src/` root files | 3 | `app.html`, `app.css`, `app.d.ts` |
| **`static/`** | **9** | `favicon.ico`, `favicon.svg`, `robots.txt`, `maintanance.mp4`, `funny-two-ducks-*.webp`, `geojson/riau.geojson`, `images/placeholders/publication-16x9.svg`, `svg/transisi.html`, `svg/transisi.svg` |
| **`scripts/`** | **9** | `scripts/data/` (7 file: `validate.js`, `test-provider-switching.js`, `task13-ui.e2e.ts`, `task14-a11y.e2e.ts`, `task14.1-defects.e2e.ts`, `task14.1-matrix.js`, `task15-editorial.e2e.ts`), `scripts/perf/` (2 file: `run-lighthouse-audit.mjs`, `test-transition-stress.mjs`) |

*Catatan:* File `src/routes/(beranda)/uiux/` tidak ditemukan lagi di disk (berbeda dengan dokumentasi `README.md` lama). Seluruh file aktif dalam `src/`, `static/`, dan `scripts/` telah terinventarisasi.

---

## 6. Current Application Architecture

### 6.1 Application Bootstrap (`VERIFIED_BY_SOURCE`)

1. **`src/app.html:L1-L12`**: Menetapkan `<html lang="id">`, favicon `/favicon.ico`, dan `data-sveltekit-preload-data="hover"` pada `<body>`.
2. **`src/app.css:L1-L266`**: Memuat `@import 'tailwindcss'`, `tw-animate-css`, dan `shadcn-svelte/tailwind.css`; mengatur `font-size: calc(100% * var(--reading-scale, 1))`, `scroll-padding-top` (`5.5rem` / `6rem` di `xl:`), token warna shadcn + institutional navy/gold/cyan, utility `hover-lift` & `active-press`, `.editorial-copy`, serta mode kontras tinggi `html[data-high-contrast="true"]`.
3. **`src/routes/+layout.svelte:L1-L188`**:
   - Mengimpor `@fontsource-variable/noto-sans` dan `../app.css`.
   - Menginisialisasi `accessibilityPreferences` via Svelte Context (`setAccessibilityContext`) dan memanggil `.init()` di `onMount` untuk membaca `localStorage`.
   - Melakukan *lazy-loading* `lenis` pada desktop (`min-width: 1024px` & `prefers-reduced-motion: no-preference`).
   - Melakukan *intent-based preloading* untuk `preloadTransitionEngine()` saat `pointerdown` / `touchstart`, dan mengaitkan `onNavigate` ke `pageTransitionController.cover()` / `.reveal()`.
   - Mengelola `heroMode` secara reaktif menggunakan `IntersectionObserver` terhadap elemen `#hero` saat berada di `/`.
   - Merender skip-link (`#main-content`), `<Navbar {heroMode} />`, `<MobileNav {heroMode} />`, `<main>{@render children()}</main>`, `<Footer />` (kecuali saat `page.status >= 400`), `<AccessibilityPanel />`, dan `<PageTransitionOverlay />`.
4. **`src/routes/+error.svelte:L1-L28`**: Menangani error SvelteKit dengan `noindex, nofollow` dan merender `UnderMaintenance.svelte` (`variant="404"` atau `"error"`).

```mermaid
flowchart TD
    AppHTML["src/app.html (lang=id, preload-data=hover)"] --> Layout["src/routes/+layout.svelte"]
    Layout --> A11yCtx["AccessibilityPreferencesState (Context + localStorage)"]
    Layout --> Lenis["Lenis Smooth Scroll (Desktop, lazy-import)"]
    Layout --> Transition["PageTransitionController (onNavigate + GSAP lazy)"]
    Layout --> Shell["Shell UI: Navbar, MobileNav, Footer"]
    Layout --> Overlays["AccessibilityPanel & PageTransitionOverlay"]
    Layout --> PageSlot["{@render children()} -> Route +page.svelte"]
    Layout -.->|status >= 400| ErrorPage["src/routes/+error.svelte -> UnderMaintenance"]
```

---

## 7. Routing and Page Architecture

Terdapat **11 route aktif** di `src/routes/`. Semua route menggunakan `export const prerender = true` (`VERIFIED_BY_SOURCE`).

- **Route Group `(beranda)`**: Menyediakan `/` tanpa menambah segmen URL, mengelompokkan halaman utama beserta 7 section dan data lokalnya.
- **Direktori `_shell`**: Menggunakan konvensi prefix underscore `_` milik SvelteKit sehingga **tidak** menjadi route publik, melainkan menampung komponen global (`Navbar`, `MobileNav`, `Footer`, `Brand`, `MegaMenu`, `ComplaintCTA`, `UnderMaintenance`).
- **Placeholder Routes (`vite.config.ts:L8-L54`)**: Terdapat `26` path di `placeholderRoutes` pada `vite.config.ts` yang mengabaikan HTTP 404 saat prerender dari `/`. Sebanyak 10 dari path tersebut kini sudah memiliki route aktual (`/layanan`, `/layanan/pengaduan-gangguan`, `/informasi-publik`, `/informasi-publik/ppid`, `/publikasi/berita`, `/edukasi`, `/kontak`, dll.), sementara ~16 sub-path/hash target (seperti `/profil/tentang`, `/layanan/sertifikasi`, `/publikasi/video`) masih mengandalkan fallback 404 `+error.svelte` atau hash anchor.

| Route URL | Entry Point (`+page.ts`) | Page Component (`+page.svelte`) | Data Source & Repository | Styling |
|---|---|---|---|---|
| `/` | `(beranda)/+page.ts` | `(beranda)/+page.svelte` | Mixed: Async (`contacts`, `publications`, `site_content`) + Sync static (`02-role`..`05-performance`) | Tailwind (`app.css`) |
| `/profil` | `profil/+page.ts` | `profil/+page.svelte` | Async: `Institution`, `PublicInformation`, `Coverage` | `internal.css` + Tailwind |
| `/layanan` | `layanan/+page.ts` | `layanan/+page.svelte` | Async: `Services` (+ fallback `getOfficialServiceLinks` di template) | `internal.css` + Tailwind |
| `/layanan/pengaduan-gangguan` | `layanan/pengaduan-gangguan/+page.ts` | `...+page.svelte` | Async: `Services`, `Contacts` | `internal.css` + Tailwind |
| `/informasi-publik` | `informasi-publik/+page.ts` | `...+page.svelte` | Async: `PublicInformation` | `internal.css` + Tailwind |
| `/informasi-publik/ppid` | `informasi-publik/ppid/+page.ts` | `...+page.svelte` | Async: `PublicInformation` | `internal.css` + Tailwind |
| `/publikasi` | `publikasi/+page.ts` | `publikasi/+page.svelte` | Async: `Publications` | `internal.css` + Tailwind |
| `/publikasi/berita` | `publikasi/berita/+page.ts` | `...+page.svelte` | Async: `Publications` | `internal.css` + Tailwind |
| `/publikasi/berita/[slug]` | `publikasi/berita/[slug]/+page.ts` | `...+page.svelte` | Async: `Publications` (`entries()` generator untuk SSG) | `internal.css` + Tailwind |
| `/edukasi` | `edukasi/+page.ts` | `edukasi/+page.svelte` | Async: `Publications` | `internal.css` + Tailwind |
| `/kontak` | `kontak/+page.ts` | `kontak/+page.svelte` | Async: `Contacts` | `internal.css` + Tailwind |

```mermaid
flowchart LR
    Root["/ (Layout + Shell)"] --> Home["/ (beranda)"]
    Root --> Profil["/profil"]
    Root --> Layanan["/layanan"]
    Layanan --> Pengaduan["/layanan/pengaduan-gangguan"]
    Root --> InfoPub["/informasi-publik"]
    InfoPub --> PPID["/informasi-publik/ppid"]
    Root --> Pub["/publikasi"]
    Pub --> Berita["/publikasi/berita"]
    Berita --> BeritaSlug["/publikasi/berita/[slug]"]
    Root --> Edu["/edukasi"]
    Root --> Kontak["/kontak"]
    Root -.->|404 / Placeholder| Err["+error.svelte (UnderMaintenance)"]
```

---

## 8. Homepage Architecture

Halaman beranda (`src/routes/(beranda)/+page.svelte:L36-L43`) merender 7 section berurutan: `01-intro`, `02-role`, `03-services`, `04-coverage`, `05-performance`, `06-updates`, `07-connect`.

### Analisis Peran `Screen.svelte` (`VERIFIED_BY_SOURCE`)

`Screen.svelte` **bukan** template seragam, melainkan konvensi penamaan entry point section dengan 3 pola berbeda:
- **Wrapper Section Tipis (14–22 LOC):** `04-coverage/Screen.svelte` (`14 LOC`), `05-performance/Screen.svelte` (`16 LOC`), `06-updates/Screen.svelte` (`22 LOC`), `07-connect/Screen.svelte` (`20 LOC`), dan `01-intro/Screen.svelte` (`15 LOC`, hanya `<div>` pembungkus `<Hero />`). Keempat section bawah fold menerapkan `[content-visibility:auto]` + `[contain-intrinsic-size:...]`.
- **Hybrid Section Container + Inline Subsection (46 LOC):** `02-role/Screen.svelte` membungkus `About`, `Functions`, `Quote`, sekaligus merender langsung blok *"Objek yang Dimonitor"* dengan loop `ObjectCard`.
- **Full Section Organism (102 LOC):** `03-services/Screen.svelte` berisi markup header section, grid 3 metrik KPI (`Star`, `ShieldCheck`, `Zap`), `Button`, `Measurement`, loop `ServiceCard`, `Complaint`, dan blok sumber data LAKIP.

### Ringkasan 7 Section Beranda (`VERIFIED_BY_SOURCE`)

| Section | Entry Point | Child Components | Sumber Data | Temuan Kunci & Risiko |
|---|---|---|---|---|
| `01-intro` | `Screen.svelte` (15) | `Hero.svelte` (126), `QuickAccess.svelte` (67) | Async `siteContentRepo` via `+page.ts` (fallback `01-intro.ts`) | Terdapat 12 file gambar unused/backup di `01-intro/asset/` |
| `02-role` | `Screen.svelte` (46) | `About` (88), `Functions` (91), `ObjectCard` (48), `Quote` (71), `Eyebrow` (15), `MainVisual` (42), `MediaPlaceholder` (22), `MediaCard` (12) | Sync static `02-role.ts` | `MediaCard.svelte` adalah dead wrapper; `fungsi.png` & `MainVisual.webp` tidak terpakai |
| `03-services` | `Screen.svelte` (102) | `Measurement` (57), `ServiceCard` (76), `ServiceMedia` (40), `Complaint` (58) | Sync static `03-services.ts` | `Screen.svelte` mencampur layout dan UI metrik; masih memakai `data/03-services.ts` sync |
| `04-coverage` | `Screen.svelte` (14) | `WorkRegion` (216), `RiauMap` (268), `SpectrumCard` (86), `StatCard` (16) | Sync static `04-coverage.ts` (`coverage.mapper.ts`) | `RiauMap.svelte` fetch `/geojson/riau.geojson` & lazy-import `d3-geo`; `coverage.mapper.ts` hardcode copy |
| `05-performance` | `Screen.svelte` (16) | `Statistics` (56), `MetricCard` (41), `SlaChart` (74), `DistributionChart` (66), `PublicInformation` (65) | Sync static `05-performance.ts` (`performance.mapper.ts`) | Data grafik bulanan masih placeholder ("—"); mapper hardcode item Informasi Publik |
| `06-updates` | `Screen.svelte` (22) | `Organization` (40), `News` (70), `NewsCard` (61), `ProfileVideo` (74) | Async `publicationsRepo` via `+page.ts` + sync `updatesIntro` (`06-updates.ts`) | Campuran data async (`news`) dan sync (`organization`) |
| `07-connect` | `Screen.svelte` (20) | `Education` (42), `Contact` (199), `FinalCTA` (33 - **DEAD**) | Async `contactsRepo` via `+page.ts` + sync `07-connect.ts` | `FinalCTA.svelte` tidak diimpor di mana pun; `Contact.svelte` punya facade Google Maps |

```mermaid
flowchart TD
    HomePage["(beranda)/+page.svelte"] --> S1["01-intro/Screen"]
    HomePage --> S2["02-role/Screen"]
    HomePage --> S3["03-services/Screen"]
    HomePage --> S4["04-coverage/Screen"]
    HomePage --> S5["05-performance/Screen"]
    HomePage --> S6["06-updates/Screen"]
    HomePage --> S7["07-connect/Screen"]

    S1 --> Hero --> QuickAccess
    S2 --> About & Functions & ObjectCard & Quote
    S3 --> Measurement & ServiceCard & Complaint
    S4 --> WorkRegion --> RiauMap & StatCard & SpectrumCard
    S5 --> Statistics & PublicInformation
    Statistics --> MetricCard & SlaChart & DistributionChart
    S6 --> Organization & News
    News --> ProfileVideo & NewsCard
    S7 --> Education & Contact
    S7 -.->|"DEAD (tidak dirender)"| FinalCTA
```

---

## 9. Application Data Architecture

Aplikasi memiliki arsitektur data berbasis **8 domain** (`DOMAIN_KEYS` di `src/lib/config/data-source.ts:L9-L18`):
1. `contacts`
2. `coverage`
3. `institution`
4. `performance`
5. `public_information`
6. `publications`
7. `services`
8. `site_content`

### 9.1 API Client (`src/lib/api/client.ts` & `errors.ts`) (`VERIFIED_BY_SOURCE`)
- **Implementasi:** Class `ApiClient` (`L41-L142`) mendukung `baseUrl`, `defaultTimeoutMs` (`8000ms`), custom `fetch` injection (untuk SSR SvelteKit `{ fetch }`), query params serialization, dan `AbortController` timeout + external `AbortSignal`.
- **Response Parsing:** `getEnvelope<T>()` mengharapkan envelope OpenAPI `{ success: boolean, data: T, meta?, error? }` dan menolak boolean string/malformed envelope (`client.task13.test.ts`).
- **Error Taxonomy (`src/lib/api/errors.ts`):** `NetworkError`, `TimeoutError`, `HttpError`, `NotFoundError`, `InvalidJsonError`, `ContractViolationError`, `InvalidConfigurationError`.
- **Gap:** Belum ada mekanisme retry, caching, atau auth header/token (portal saat ini publik/read-only).

### 9.2 Complete Data Flow Diagrams (`VERIFIED_BY_SOURCE`)

```mermaid
flowchart LR
    subgraph Selection["Repository Selection (src/lib/repositories/provider.ts)"]
        Env["env / import.meta.env (BALMON_*_SOURCE)"] --> Config["getDataSourceConfig()"]
        Config -->|"static (default)"| StaticRepo["Static*Repository (JSON import + assertStaticContract)"]
        Config -->|"api"| ApiRepo["Api*Repository (ApiClient + assertValidContract)"]
    end
```

```mermaid
flowchart TD
    subgraph StaticFlow["1. Static Data Flow"]
        JSON["src/lib/data/<domain>/*.json (22 files)"] --> StaticRepo["Static*Repository"]
        StaticRepo -->|"Ajv Draft 2020-12"| Validator["assertStaticContract()"]
        Validator --> Loader["Route +page.ts / Sync data/*.ts"]
        Loader --> Mapper["src/lib/mappers/*.mapper.ts"]
        Mapper --> Page["+page.svelte"]
    end

    subgraph ApiFlow["2. API Data Flow"]
        Backend["REST API (BALMON_API_BASE_URL)"] --> Client["ApiClient.get() (Timeout 8s, Envelope)"]
        Client --> ApiRepo["Api*Repository"]
        ApiRepo -->|"Ajv Draft 2020-12"| RuntimeVal["assertValidContract()"]
        RuntimeVal --> Loader2["Route +page.ts ({ fetch })"]
        Loader2 --> Mapper2["src/lib/mappers/*.mapper.ts"]
        Mapper2 --> Page2["+page.svelte"]
    end
```

---

## 10. Repository, API, Contract and Mapper Analysis

| Domain | DTO (`types/`) | Schema (`schemas/`) | Static Repo | API Repo | Mapper | Consumer Routes |
|---|---|---|---|---|---|---|
| `contacts` | `contacts.ts` | `contacts.schema.json` | `contacts.repository.ts` | `contacts.repository.ts` | `contacts.mapper.ts` | `/`, `/kontak`, `/layanan/pengaduan-gangguan` |
| `coverage` | `coverage.ts` | `coverage.schema.json` | `coverage.repository.ts` | `coverage.repository.ts` | `coverage.mapper.ts` | `/` (sync), `/profil` (async) |
| `institution` | `institution.ts` | `institution.schema.json` | `institution.repository.ts` | `institution.repository.ts` | `institution.mapper.ts` | `/` (sync), `/profil` (async) |
| `performance` | `performance.ts` | `performance.schema.json` | `performance.repository.ts` | `performance.repository.ts` | `performance.mapper.ts` | `/` (sync) |
| `public_information` | `public-information.ts` | `public-information.schema.json` | `public-information.repository.ts` | `public-information.repository.ts` | `public-information.mapper.ts` | `/` (sync), `/profil`, `/informasi-publik`, `/informasi-publik/ppid` |
| `publications` | `publications.ts` | `publications.schema.json` | `publications.repository.ts` | `publications.repository.ts` | `publications.mapper.ts` | `/`, `/publikasi`, `/publikasi/berita`, `/publikasi/berita/[slug]`, `/edukasi` |
| `services` | `services.ts` | `services.schema.json` | `services.repository.ts` | `services.repository.ts` | `services.mapper.ts` | `/` (sync), `/layanan`, `/layanan/pengaduan-gangguan` |
| `site_content` | `site-content.ts` | `site-content.schema.json` | `site-content.repository.ts` | `site-content.repository.ts` | `site-content.mapper.ts` | `/` |

### Temuan Kritis pada Contract & Mapper (`VERIFIED_BY_SOURCE`)
1. **Cross-Layer Dependency (`src/lib/` -> `src/routes/`):**
   - `src/lib/mappers/site-content.mapper.ts:L6` mengimpor `HeroData, QuickAccessItem` dari `../../routes/(beranda)/data/01-intro`.
   - `src/lib/mappers/coverage.mapper.ts:L7-L11` mengimpor `DistrictCoverage, SpectrumApplication, CoverageData` dari `../../routes/(beranda)/data/04-coverage`.
   - `src/lib/mappers/asset-registry.ts:L6-L22` mengimpor 14 file `.webp` langsung dari `../../routes/(beranda)/...`.
2. **Circular Imports (5 grup, 25 file terdeteksi oleh `codegraph cycles`):** Terjadi karena `src/lib/content/*.ts` memanggil `static*Repository` dan `mappers/*.ts`, sedangkan `mappers/*.ts` mengimpor balik tipe dari `src/lib/content/*.ts` atau `routes/(beranda)/data/*.ts`.
3. **Hardcoded Business/UI Copy di Mapper:** `coverage.mapper.ts:L61-L102`, `performance.mapper.ts:L49-L80`, dan `institution.mapper.ts:L61-L65` menyematkan teks UI statis dan internal URL.
4. **Contract Validation:** Sangat solid. `Ajv2020` dipakai konsisten di `validate.js` (build-time) maupun `assertValidContract` (runtime API) dan `assertStaticContract` (static repo).

---

## 11. Complete Component Inventory

Total **73 komponen `.svelte`** aktif di dalam `src/` (`VERIFIED_BY_SOURCE`). Berikut inventarisasi lengkapnya:

### 11.1 Shared & UI Primitives (`src/lib/components/` — 16 komponen)

| Component | Path | LOC | Responsibility | Complexity | Atomic Class | Recommendation | Risk |
|---|---|---:|---|---|---|---|---|
| `AccessibilityPanel` | `lib/components/accessibility/AccessibilityPanel.svelte` | 191 | Dialog pengaturan ukuran teks & kontras tinggi | Medium | Organism | Keep | Low |
| `PageTransitionOverlay` | `lib/components/motion/PageTransitionOverlay.svelte` | 129 | Curtain & SVG spectral wave overlay untuk transisi | Medium | Organism | Keep | Medium |
| `Accordion` (4 files) | `lib/components/ui/accordion/*.svelte` | 15–36 | Wrapper primitives `bits-ui` Accordion | Low | Atom (Primitive) | Keep in `ui/` | Low |
| `Badge` | `lib/components/ui/badge/badge.svelte` | 45 | Badge varian status (`tailwind-variants`) | Low | Atom (Primitive) | Keep in `ui/` | Low |
| `Button` | `lib/components/ui/button/button.svelte` | 82 | Button/link primitive (`tailwind-variants`) | Low | Atom (Primitive) | Keep in `ui/` | Low |
| `Card` (7 files) | `lib/components/ui/card/*.svelte` | 18–23 | Composable card layout primitives | Low | Atom (Primitive) | Keep in `ui/` | Low |
| `Separator` | `lib/components/ui/separator/separator.svelte` | 19 | Divider primitive (`bits-ui`) | Low | Atom (Primitive) | Keep in `ui/` | Low |

### 11.2 Application Shell (`src/routes/_shell/` — 7 komponen)

| Component | Path | LOC | Responsibility | Complexity | Atomic Class | Recommendation | Risk |
|---|---|---|---|---|---|---|---|
| `Navbar` | `routes/_shell/Navbar.svelte` | 157 | Header navigasi desktop (`xl:`), `heroMode` | Medium | Organism | Move to shared shell/organisms | Low |
| `MobileNav` | `routes/_shell/MobileNav.svelte` | 390 | Drawer navigasi mobile + accordion submenu | High | Organism | Split / Move to shared | Medium |
| `MegaMenu` | `routes/_shell/MegaMenu.svelte` | 100 | Panel dropdown menu desktop (`NavigationMenu`) | Medium | Organism | Move with Navbar | Low |
| `Footer` | `routes/_shell/Footer.svelte` | 158 | Banner footer, nav links, sosmed, back-to-top | Low | Organism | Move to shared shell/organisms | Low |
| `Brand` | `routes/_shell/Brand.svelte` | 88 | Logo Komdigi + teks identitas Balmon | Low | Molecule | Move to shared molecules | Low |
| `ComplaintCTA` | `routes/_shell/ComplaintCTA.svelte` | 13 | Tombol CTA pengaduan di navbar/drawer | Low | Atom / Molecule | Keep / Inline or Move | Low |
| `UnderMaintenance` | `routes/_shell/UnderMaintenance.svelte` | 107 | Tampilan 404 / error / maintenance dengan video | Low | Template / Organism | Move to shared | Low |

### 11.3 Homepage Sections (`src/routes/(beranda)/sections/` — 37 komponen)

| Section | Component | LOC | Responsibility | Complexity | Atomic Class | Recommendation | Risk |
|---|---|---:|---|---|---|---|---|
| `01-intro` | `Screen.svelte` | 15 | Wrapper `div` untuk `Hero` | Low | Section Wrapper | Merge/Inline into Page or Template | Low |
| `01-intro` | `Hero.svelte` | 126 | Hero banner responsif, headline, CTA, slogan | Medium | Organism | Keep (colocated) | Low |
| `01-intro` | `QuickAccess.svelte` | 67 | 4 kartu akses cepat pada fold hero | Low | Organism | Keep (colocated) | Low |
| `02-role` | `Screen.svelte` | 46 | Container section `#about` + grid `ObjectCard` | Low | Organism | Keep (colocated) | Low |
| `02-role` | `About.svelte` | 88 | Editorial tentang Balmon + 3 metrik wilayah | Low | Organism | Keep (colocated) | Low |
| `02-role` | `Functions.svelte` | 91 | Visual infrastruktur + 4 mandat tugas pokok | Medium | Organism | Keep (colocated) | Low |
| `02-role` | `ObjectCard.svelte` | 48 | Kartu objek yang dimonitor (gambar + pita frekuensi) | Low | Molecule | Keep / Align card pattern | Low |
| `02-role` | `Quote.svelte` | 71 | Kutipan strategis + sumber LAKIP | Low | Molecule | Keep (colocated) | Low |
| `02-role` | `Eyebrow.svelte` | 15 | Label eyebrow dengan garis aksen | Low | Atom | Candidate move to shared Atom | Low |
| `02-role` | `MainVisual.svelte` | 42 | Bingkai gambar rasio 16:9 dengan fallback | Low | Molecule | Merge with `MediaPlaceholder` | Low |
| `02-role` | `MediaPlaceholder.svelte` | 22 | Placeholder visual rasio + label | Low | Atom / Molecule | Move to shared Molecule | Low |
| `02-role` | `MediaCard.svelte` | 12 | Wrapper kosong ke `MediaPlaceholder` (**0 consumers**) | Low | Dead Component | **REMOVE_CANDIDATE** | Low |
| `03-services` | `Screen.svelte` | 102 | Section `#services`, KPI grid, loop `ServiceCard`, source | Medium | Organism | Split header/KPI if needed | Low |
| `03-services` | `Measurement.svelte` | 57 | Kartu fitur layanan pengukuran QoS | Low | Organism | Keep (colocated) | Low |
| `03-services` | `ServiceCard.svelte` | 76 | Kartu layanan (icon, badge, SLA, accordion mobile) | Medium | Organism | Keep / Align card pattern | Low |
| `03-services` | `ServiceMedia.svelte` | 40 | Media gambar layanan dengan error fallback | Low | Molecule | Consolidate with `MainVisual` | Low |
| `03-services` | `Complaint.svelte` | 58 | Banner prioritas pengaduan gangguan (merah) | Low | Organism | Keep (colocated) | Low |
| `04-coverage` | `Screen.svelte` | 14 | Wrapper section `#work-region` | Low | Section Wrapper | Keep/Simplify | Low |
| `04-coverage` | `WorkRegion.svelte` | 216 | Editorial peta Riau, toggle peta/infografis, spectrum | High | Organism | Split map & spectrum parts | Medium |
| `04-coverage` | `RiauMap.svelte` | 268 | Peta interaktif SVG `d3-geo` + daftar 12 kab/kota | High | Organism | Keep (feature-specific) | Medium |
| `04-coverage` | `SpectrumCard.svelte` | 86 | Kartu pemanfaatan spektrum + badge kritikalitas | Medium | Molecule / Organism | Keep / Align card pattern | Low |
| `04-coverage` | `StatCard.svelte` | 16 | Kartu angka statistik kecil | Low | Molecule | Consolidate with `MetricCard` | Low |
| `05-performance` | `Screen.svelte` | 16 | Wrapper section `#performance` | Low | Section Wrapper | Keep/Simplify | Low |
| `05-performance` | `Statistics.svelte` | 56 | Container statistik kinerja + chart | Low | Organism | Keep (colocated) | Low |
| `05-performance` | `MetricCard.svelte` | 41 | Kartu KPI dengan icon + meta label | Low | Molecule | Keep / Align with `StatCard` | Low |
| `05-performance` | `SlaChart.svelte` | 74 | Area/line SVG chart kesiapan operasional | Medium | Organism | Keep (colocated) | Low |
| `05-performance` | `DistributionChart.svelte` | 66 | Donut chart CSS `conic-gradient` + legenda | Medium | Organism | Keep (colocated) | Low |
| `05-performance` | `PublicInformation.svelte` | 65 | 4 kartu jalur dokumen informasi publik | Low | Organism | Keep (colocated) | Low |
| `06-updates` | `Screen.svelte` | 22 | Wrapper section `#organization-news` | Low | Section Wrapper | Keep/Simplify | Low |
| `06-updates` | `Organization.svelte` | 40 | Editorial pengenalan tim organisasi | Low | Organism | Keep (colocated) | Low |
| `06-updates` | `News.svelte` | 70 | Grid video profil + 3 `NewsCard` | Low | Organism | Keep (colocated) | Low |
| `06-updates` | `NewsCard.svelte` | 61 | Kartu berita horizontal/vertikal | Low | Molecule | Keep / Align card pattern | Low |
| `06-updates` | `ProfileVideo.svelte` | 74 | Facade YouTube embed (`youtube-nocookie.com`) | Medium | Molecule / Organism | Candidate shared Molecule | Low |
| `07-connect` | `Screen.svelte` | 20 | Wrapper section `#education-contact` | Low | Section Wrapper | Keep/Simplify | Low |
| `07-connect` | `Education.svelte` | 42 | Editorial ajakan literasi spektrum | Low | Organism | Keep (colocated) | Low |
| `07-connect` | `Contact.svelte` | 199 | 4 aksi cepat, alamat, facade Google Maps, jam & kontak | High | Organism | Review (large, cohesive) | Medium |
| `07-connect` | `FinalCTA.svelte` | 33 | Banner CTA gelap (**0 consumers — DEAD**) | Low | Dead Component | **REMOVE_CANDIDATE** | Low |

### 11.4 Route Pages & Root (`src/routes/` — 13 komponen)

| Component | Path | LOC | Responsibility | Complexity | Atomic Class | Recommendation | Risk |
|---|---|---:|---|---|---|---|---|
| `+layout.svelte` | `routes/+layout.svelte` | 159 | Root shell, providers, Lenis, transitions, observer | High | Template / App Shell | Keep (clean up if needed) | High |
| `+error.svelte` | `routes/+error.svelte` | 24 | Error boundary | Low | Page | Keep | Low |
| `(beranda)/+page.svelte` | `routes/(beranda)/+page.svelte` | 38 | Orchestrator 7 section beranda + preload hero | Low | Page | Keep | Low |
| `profil/+page.svelte` | `routes/profil/+page.svelte` | 340 | Halaman profil, visi misi, tupoksi, SOTK, wilayah | High | Page | Extract repeated sections/patterns | Medium |
| `layanan/+page.svelte` | `routes/layanan/+page.svelte` | 184 | Katalog layanan, portal resmi, FAQ | Medium | Page | Keep / Use shared layout | Low |
| `pengaduan-gangguan/+page.svelte` | `routes/layanan/pengaduan-gangguan/+page.svelte` | 131 | Alur & kanal pengaduan gangguan | Low | Page | Keep | Low |
| `informasi-publik/+page.svelte` | `routes/informasi-publik/+page.svelte` | 218 | Daftar dokumen publik + filter kategori + search | Medium | Page | Keep / Extract filter bar if reused | Low |
| `ppid/+page.svelte` | `routes/informasi-publik/ppid/+page.svelte` | 179 | Informasi PPID, prosedur, hak pemohon, kontak | Medium | Page | Keep | Low |
| `publikasi/+page.svelte` | `routes/publikasi/+page.svelte` | 185 | Portal publikasi (berita terbaru + topik edukasi) | Medium | Page | Keep | Low |
| `berita/+page.svelte` | `routes/publikasi/berita/+page.svelte` | 142 | Daftar seluruh berita | Low | Page | Keep | Low |
| `berita/[slug]/+page.svelte` | `routes/publikasi/berita/[slug]/+page.svelte` | 143 | Detail artikel berita + SEO OG tags | Medium | Page | Keep | Low |
| `edukasi/+page.svelte` | `routes/edukasi/+page.svelte` | 196 | Materi edukasi spektrum + sticky topic rail | Medium | Page | Keep | Low |
| `kontak/+page.svelte` | `routes/kontak/+page.svelte` | 123 | Halaman kontak & facade Google Maps | Low | Page | Reuse map facade with `07-connect` | Low |

---

## 12. Atomic Design Classification Matrix

Klasifikasi berikut didasarkan pada **tanggung jawab dan tingkat komposisi aktual**, bukan nama file:

- **Foundations / Design Tokens (Non-komponen):** `src/app.css` (CSS variables, typography, high-contrast tokens), `src/lib/internal.css`, `src/lib/motion/config.ts`, `src/lib/accessibility/text-size.ts`.
- **UI Primitives / Atoms (`src/lib/components/ui/` + atom lokal):** `Button`, `Badge`, `Separator`, `Card.*`, `Accordion.*`, `Eyebrow.svelte`, `ComplaintCTA.svelte`.
- **Molecules (Komposisi kecil, single-purpose):** `Brand.svelte`, `MediaPlaceholder.svelte`, `MainVisual.svelte`, `ServiceMedia.svelte`, `StatCard.svelte`, `MetricCard.svelte`, `Quote.svelte`, `ObjectCard.svelte`, `NewsCard.svelte`, `ProfileVideo.svelte`.
- **Organisms (Komposisi kompleks / section bermakna):** `Navbar`, `MobileNav`, `MegaMenu`, `Footer`, `AccessibilityPanel`, `PageTransitionOverlay`, `Hero`, `QuickAccess`, `About`, `Functions`, `Measurement`, `ServiceCard`, `Complaint`, `WorkRegion`, `RiauMap`, `SpectrumCard`, `Statistics`, `SlaChart`, `DistributionChart`, `PublicInformation`, `Organization`, `News`, `Education`, `Contact`, serta `02-role/Screen`, `03-services/Screen`.
- **Templates:** `+layout.svelte` (App Shell Template), `UnderMaintenance.svelte` (Error/Maintenance Template), serta pola layout `.internal-page` di `src/lib/internal.css` (saat ini masih berupa CSS class, belum menjadi Svelte Template component).
- **Pages:** Seluruh `11` file `+page.svelte` dan `+error.svelte`.
- **Out of Atomic Hierarchy (Infrastructure / Data Layer):** `src/lib/api/`, `src/lib/config/`, `src/lib/contracts/`, `src/lib/data/`, `src/lib/mappers/`, `src/lib/repositories/`, `src/lib/actions/`, `src/lib/accessibility/preferences.svelte.ts`, `src/lib/motion/page-transition.ts`.

---

## 13. Design System and Styling Audit

### Temuan Sistem Visual (`VERIFIED_BY_SOURCE`)
1. **Tidak Ada Single Source of Truth untuk Token Warna:**
   - `src/app.css:L61-L69` mendefinisikan 7 institutional tokens: `--color-primary-navy: #102f46`, `--color-komdigi-blue: #006fb4`, `--color-bright-cyan: #01afee`, `--color-institutional-gold: #c7942f`, `--color-section-bg: #f8fbfd`, `--color-border-subtle: #dce7ee`, `--color-muted-text: #526977`.
   - Namun, komponen beranda (`ServiceCard`, `SpectrumCard`, `NewsCard`, `Contact`, `Navbar`) dan `src/lib/internal.css` tetap menulis **hex literal hardcoded** (`#102F46`, `#006FB4`, `#174F82`, `#123F69`, `#1761A0`, `#DCE7EE`, `#526977`, `#607482`, `#9B0010`) alih-alih memakai token Tailwind `@theme` (`text-primary-navy`, `bg-section-bg`, dll.).
   - Akibatnya, mode **High Contrast** (`src/app.css:L224-L266`) harus melakukan *override* manual terhadap utility class tertentu (`.border-\[\#E3EBF0\]`, `.border-\[\#DCE7EE\]`, `.border-\[\#E2E8F0\]`).
2. **Dual Styling Convention:**
   - **Beranda (`/`):** 100% Tailwind v4 utility classes.
   - **Halaman Internal (10 routes):** Mengimpor `src/lib/internal.css` (253 LOC CSS klasik dengan class `.internal-page`, `.page-header`, `.eyebrow`, `.split`, `.section-link`, `.primary-action`) yang dicampur dengan Tailwind utility classes dan modifier `!important` (mis. `!max-w-[1120px]`, `!text-xl`, `!mt-4`).
3. **Typography & Spacing:**
   - Font utama: `@fontsource-variable/noto-sans` (`--font-primary: 'Noto Sans Variable', ui-sans-serif, system-ui, sans-serif`).
   - Skala teks terintegrasi dengan `--reading-scale` (`html { font-size: calc(100% * var(--reading-scale, 1)); }`) dan fluid `clamp()` untuk heading.
   - Radius dominan: `0.5rem` (`rounded-lg`), `0.75rem` (`rounded-xl`), `1rem` (`rounded-2xl`).
   - Motion tokens di `src/app.css:L70-L83` (`--duration-fast: 160ms`, `--ease-standard: cubic-bezier(0.2, 0, 0, 1)`) konsisten dengan `src/lib/motion/config.ts`, namun banyak komponen menulis `duration-160 ease-[cubic-bezier(.2,0,0,1)]` secara inline.

---

## 14. Existing UI Primitives

Inspeksi pada `src/lib/components/ui/` (`VERIFIED_BY_SOURCE`):
- **Asal Library:** `shadcn-svelte` (`style: sera`, `baseColor: taupe`, `bits-ui` `^2.19.2`, `tailwind-variants` `^3.3.1`).
- **Penggunaan Aktual:**
  - `button`: Digunakan luas di beranda (`Hero`, `QuickAccess`, `Screen`, `ServiceCard`, `WorkRegion`, `Statistics`, `News`, `Organization`, `Education`, `Contact`), `_shell/ComplaintCTA`, dan seluruh halaman internal.
  - `card`: Digunakan di beranda (`Complaint`, `Measurement`, `ServiceCard`, `SpectrumCard`, `StatCard`, `DistributionChart`, `MetricCard`, `PublicInformation`, `SlaChart`, `NewsCard`, `ProfileVideo`, `WorkRegion`, `Contact`) dan `publikasi/+page.svelte`.
  - `separator`: Digunakan di `News`, `Contact`, `MobileNav`, dan halaman internal (`profil`, `publikasi`, `edukasi`, `berita/[slug]`).
  - `badge` & `accordion`: Digunakan di halaman internal (e.g., `layanan/+page.svelte` / `publikasi/+page.svelte`).
- **Rekomendasi:** Pertahankan direktori `src/lib/components/ui/` sebagai lapisan primitives/atoms pihak ketiga (`shadcn-svelte`) dan konsolidasikan gaya import (saat ini tercampur antara `$lib/components/ui/button` dan `$lib/components/ui/button/index.js`).

---

## 15. Component Duplication Analysis

Perbandingan komponen kartu dan media (`VERIFIED_BY_SOURCE`):

| Pasangan / Kelompok | Jenis Duplikasi | Analisis Perbedaan & Struktur | Rekomendasi Sederhana |
|---|---|---|---|
| `MediaCard.svelte` vs `MediaPlaceholder.svelte` | **Exact / Unnecessary Wrapper** | `MediaCard` (12 LOC) hanya meneruskan prop `{ratio} {label}` ke `MediaPlaceholder` dan tidak dipakai di mana pun. | **Hapus `MediaCard.svelte`** |
| `MainVisual.svelte` vs `ServiceMedia.svelte` vs `SpectrumCard` image fallback | **Structural & Styling Duplication** | Ketiganya merender `<img loading="lazy" decoding="async">` di dalam container `bg-[#EAF2F8]` dengan fallback error `ImageOff` / `MediaPlaceholder`. | Ekstrak 1 shared Molecule `MediaFrame.svelte` (dengan slot/fallback). |
| `StatCard.svelte` (16 LOC) vs `MetricCard.svelte` (41 LOC) | **Structural Duplication** | Keduanya membungkus `Card.Root` dengan angka `tabular-nums` + label + keterangan; `MetricCard` hanya menambah header icon + `meta`. | Gabung menjadi 1 Molecule `MetricCard.svelte` dengan `icon?` & `meta?` opsional. |
| `ServiceCard`, `SpectrumCard`, `ObjectCard`, `NewsCard` | **Intentional Domain Variation** (dengan styling border/hover mirip) | `ServiceCard` punya SLA + mobile `<details>` + `Button`; `SpectrumCard` punya badge kritikalitas + 3 metadata spektrum; `ObjectCard` punya pita frekuensi horizontal/vertikal; `NewsCard` punya layout `5fr_8fr` di `xl:`. | **Jangan digabung** menjadi 1 God Card. Gunakan `Card.Root` + shared CSS/surface token + tetap pisahkan sebagai komponen domain. |
| Facade Google Maps di `07-connect/Contact.svelte` vs `routes/kontak/+page.svelte` | **Structural & Behavioral Duplication** | Keduanya mengimplementasikan tombol "Muat peta interaktif" + `<iframe>` on-demand untuk koordinat kantor yang sama. | Ekstrak 1 shared Molecule/Organism `OfficeMapFacade.svelte`. |

---

## 16. Asset Management Audit

Hasil hashing SHA-256 dan pelacakan referensi pada `src/` dan `static/` (`VERIFIED_BY_SOURCE`):

### Temuan Aset Tidak Terpakai & Duplikat (Deadweight)
1. **`src/routes/(beranda)/sections/01-intro/asset/backup/`** (4 file: `Photo 02.webp`, `Photo 04.webp`, `Photo 05.webp` **2.85 MB**, `Portrait 03.webp`) — **0 referensi**.
2. **`src/routes/(beranda)/sections/01-intro/asset/`** non-aktif: `backround1.png` (**1.77 MB**), `backroundmobile1.png` (**1.71 MB**), `backround.png` (510 KB), `backround.webp` (48 KB), `Photo 02.webp`, `Photo 04.webp`, `Photo 05.webp`, `Portrait 03.webp` — **0 referensi** (hanya `backround-1.webp` dan `backroundmobile-1.webp` yang dipakai `asset-registry.ts`, itu pun dengan typo `backround`).
3. **`src/routes/(beranda)/sections/02-role/asset/`**: `fungsi.png` (**705.6 KB**) dan `MainVisual.webp` (189.4 KB) — **0 referensi** (`MainVisual1.webp` 35.8 KB yang dipakai).
4. **`src/routes/(beranda)/assets/`**: `hero.webp` (195.8 KB), `mobile_hero.webp` (182 KB), `mobile_hero.optimized.webp` (97.4 KB), `pexels-microwave.webp` (37 KB), `postel-complaint.webp` (42.7 KB) — tersisa dari versi sebelumnya; yang aktif di `asset-registry.ts` hanya `Peta Infografis Provinsi Riau.webp` (463 KB).
5. **`static/`**:
   - `funny-two-ducks-*.webp` (15.8 KB) — **0 referensi**.
   - `svg/transisi.svg` (**0 byte**) dan `svg/transisi.html` (21.6 KB) — **0 referensi**.
   - `maintanance.mp4` (**2.91 MB**) — aktif di `UnderMaintenance.svelte:L103` (penamaan typo, preload berat).
6. **External Hotlinks:** Beberapa artikel di `articles.json` dan item spektrum di `spectrum-applications.json` masih mengandalkan URL eksternal (Pexels, Komdigi, YouTube thumbnail) yang rentan broken link atau third-party cookies.
7. **Ownership Aset:** Aset lokal yang seharusnya bersifat shared (`asset-registry.ts`) tersebar di dalam `src/routes/(beranda)/sections/**/asset/`. Untuk solo developer, aset yang diregistrasikan di `src/lib/` sebaiknya dipindahkan ke `src/lib/assets/` agar tidak ada import `lib -> routes`.

---

## 17. State Management, Accessibility and Motion

- **State Management (`VERIFIED_BY_SOURCE`):**
  - Aplikasi menggunakan Svelte 5 Runes secara murni tanpa store eksternal (Redux/Zustand/writable stores).
  - Global shared state hanya ada pada `AccessibilityPreferencesState` (`src/lib/accessibility/preferences.svelte.ts:L30-L199`) yang di-provide via `setContext`/`getContext` di `+layout.svelte`, SSR-safe (tidak menyentuh `window`/`localStorage` di constructor, hanya di `init()` via `onMount`).
  - State lain bersifat lokal komponen (`heroMode` di `+layout.svelte`, `menuOpen`/`openSection` di `MobileNav.svelte`, `selectedKey`/`status` di `RiauMap.svelte`, `imageFailed` di `SpectrumCard.svelte`, `showMap` di `Contact.svelte`).
  - **Penilaian:** Sudah sangat tepat; **tidak diperlukan** global state management tambahan.
- **Motion (`VERIFIED_BY_SOURCE`):**
  - `reveal.ts` memakai `IntersectionObserver` + dynamic `import('motion')` (bagus untuk initial bundle) dan mendukung `focusin` + `prefers-reduced-motion`.
  - `stagger.ts` masih memakai **static** `import { animate, inView } from 'motion'` dan langsung mengeset `opacity: 0` saat action mount (berbeda dengan `reveal.ts` yang sudah dioptimasi).
  - `page-transition.ts` (408 LOC) mengimplementasikan transisi tirai SVG spektral menggunakan `gsap` yang di-lazy-load dengan safety timeout `4000ms` dan fallback CSS reset.

---

## 18. Naming and Import Architecture

| Konvensi / Pola | Temuan Aktual | Penilaian |
|---|---|---|
| `Screen.svelte` berulang | 7 file dengan nama sama di `01-intro/`..`07-connect/` | Wajar untuk colocation section, tapi membingungkan di tab editor; lebih jelas jika dinamai per domain atau disatukan jika hanya wrapper tipis. |
| `asset/` vs `assets/` | `01-intro/asset/`, `02-role/asset/`, `03-services/asset/`, `06-updates/asset/` vs `(beranda)/assets/` | Tidak konsisten (singular vs plural). |
| `public_information` vs `public-information` & `site_content` vs `site-content` | Snake_case pada folder `src/lib/data/` dan `DOMAIN_KEYS`, kebab-case pada `schemas/`, `types/`, `mappers/`, `repositories/` | Disengaja untuk membedakan key JSON/env contract dengan nama file TS, masih dapat ditoleransi, namun sebaiknya diseragamkan atau didokumentasikan jelas. |
| `src/routes/_shell/` | Komponen global berada di dalam `routes/` | Berfungsi di SvelteKit, tetapi secara konseptual komponen shell aplikasi lebih bersih jika berada di `src/lib/components/layout/` atau `src/lib/shell/`. |
| Deep relative imports | `asset-registry.ts` dan mappers memakai `../../routes/(beranda)/...` | **Harus diperbaiki** (melanggar dependency direction). |
| Barrel files (`index.ts`) | Ada di `contracts/`, `mappers/`, `repositories/`, `ui/*/` | Proporsional, kecuali `src/lib/mappers/index.ts` & `src/lib/content/` yang memicu circular type imports. |

---

## 19. Solo Developer Maintainability Assessment

Berdasarkan prinsip **KISS, YAGNI, Locality of Behavior, dan Low Coupling**:

1. **Hambatan Terbesar Solo Developer:**
   - **Dua jalur data di Beranda:** Developer harus mengecek `+page.ts` sekaligus `data/02-role.ts`..`05-performance.ts` untuk tahu dari mana data beranda berasal.
   - **Reverse Dependency & Circular Graph:** Mengubah tipe di `routes/(beranda)/data/` dapat memengaruhi `src/lib/mappers/`, sehingga sulit diprediksi oleh developer maupun AI Agent.
   - **Aset Duplikat & File Deadweight:** ~8.5 MB gambar/backup tidak terpakai di `sections/**/asset/` memperlambat navigasi folder dan membingungkan mana aset yang aktif.
   - **Dual Styling (`app.css` tokens vs hardcoded hex + `internal.css`):** Mengubah warna atau spacing global mengharuskan pencarian string hex di puluhan file.
2. **Hal yang Sudah Sangat Baik untuk Solo Developer:**
   - Tidak ada overengineering state management (murni Svelte 5 Runes).
   - Validasi JSON Schema (`validate.js` + `Ajv`) mencegah data rusak masuk ke UI.
   - Komponen internal page ditulis lugas tanpa abstraksi wrapper berlebihan.

---

## 20. Performance and Accessibility Findings

### Performance (`VERIFIED_BY_SOURCE` + Konteks Historis `task18`)
- **Static Inspection:**
  - Seluruh 11 route memakai `prerender = true` (zero SSR latency saat runtime static/CDN).
  - `gsap`, `lenis`, `d3-geo`, dan `motion` (`reveal.ts`) di-lazy-load.
  - Hero images menggunakan `<link rel="preload" fetchpriority="high">` dan `decoding="async"`.
  - Facade pattern diterapkan pada YouTube (`ProfileVideo.svelte`) dan Google Maps (`Contact.svelte`, `kontak/+page.svelte`).
  - **Temuan Negatif:** `stagger.ts` masih mengimpor `motion` secara statis; `maintanance.mp4` (2.91 MB) memakai `preload="auto"` di `UnderMaintenance.svelte`; `static/` dan `sections/**/asset/` masih menyimpan aset mentah/backup yang tidak terpakai (meski aset tidak diimpor tidak masuk bundle JS, tetap membebani repo).
- **Laporan Lighthouse Historis (`docs/architecture/task18-performance-lighthouse-report.md`, tanggal 2026-10-19):**
  - Melaporkan skor Desktop Performance **98.7/100**, Mobile Performance **63–80/100**, Accessibility **96–100/100**, Best Practices **100/100**, SEO **100/100**.
  - *Catatan:* Data ini adalah hasil historis Task 18 (`NOT_VERIFIED` pada runtime sesi audit M0 ini).

### Accessibility (`VERIFIED_BY_SOURCE`)
- **Kekuatan:** Skip link ke `#main-content` (`+layout.svelte:L169-L174`), semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), `aria-live="polite"` di `AccessibilityPanel.svelte`, kontrol text-size (100%–150%) dan High Contrast mode (`WCAG 2.2 AA/AAA`), dukungan `prefers-reduced-motion`, dan `focusin` cancel pada animasi `reveal`/`stagger`.
- **Temuan Perbaikan:** `aria-hidden="true"` digunakan konsisten pada ikon dekoratif, namun warna kontras pada beberapa teks kecil (`text-[#607482]`, `text-[#9AA6AD]`) di atas surface `#F8FBFD` perlu terus diverifikasi terhadap `--reading-scale` dan high-contrast overrides.

---

## 21. Testing and Quality Baseline

Seluruh perintah dijalankan secara non-destruktif terhadap source code aktual (`VERIFIED_BY_TEST` / `VERIFIED_BY_RUNTIME`):

| Check / Test Command | Status | Scope & Detail Hasil | Exit Code |
|---|---|---|---|
| `node scripts/data/validate.js` | **PASS** | Gates T2, T13-SCHEMA (22/22 JSON), T4, T5, T6, T10 semua PASS | `0` |
| `node scripts/data/test-provider-switching.js` | **PASS** | 14/14 Task 12 verification gates PASS | `0` |
| `pnpm run check` (`svelte-kit sync && svelte-check`) | **PASS** | `0 errors and 0 warnings` | `0` |
| `pnpm exec eslint .` | **PASS** | 0 errors, 0 warnings | `0` |
| `pnpm run lint` (`prettier --check . && eslint .`) | **FAIL** | `prettier --check .` melaporkan formatting/line-ending warnings pada **378 file** (termasuk `.trail/`, `docs/`, `src/`, `task/`) sehingga `eslint .` ter-short-circuit | `1` |
| `pnpm run test:unit -- --run` (`vitest --run`) | **PASS** | **7/7 test files, 108/108 tests PASS** di project `server` (`accessibility`: 13, `client.task13`: 3, `content.task13`: 57, `validator`: 7, `page-transition`: 9, `provider`: 14, `navigation.task16.1`: 5). Project `client` tidak memiliki file `*.svelte.test.ts`. | `0` |
| `pnpm run build` (`validate.js --schema-only && vite build`) | **PASS** | 22/22 schema valid + production SSR/client bundle selesai dalam `17.85s` | `0` |
| `pnpm run test:e2e` (`playwright test`) | **NOT_VERIFIED / SKIPPED** | Tidak dijalankan karena skrip `package.json` memanggil `playwright install` (berpotensi mengubah state browser/sistem) dan memerlukan preview server penuh | `N/A` |

---

## 22. Current Architecture Scoring

Formula Overall Score: Rata-rata aritmetika tertimbang sama (*unweighted mean*) dari 16 kategori di bawah (skala 0–100).

| Category | Score | Confidence | Bukti & Alasan Utama |
|---|---:|---|---|
| Project structure | 72 | High | Struktur SvelteKit rapi, namun `_shell` di `routes/` dan aset tersebar di `sections/` |
| Code readability | 80 | High | Kode Svelte 5 bersih dan lugas, komentar section terstruktur |
| Maintainability | 70 | High | Terbebani dua alur data beranda (sync vs async) dan 5 grup circular import |
| Component reusability | 68 | High | Primitives `ui/` baik, tetapi map facade, media frame, dan metric cards terduplikasi |
| Atomic Design readiness | 65 | High | Fondasi `ui/` sudah ada, namun belum ada pemisahan jelas atoms/molecules/organisms & tokens |
| Separation of concerns | 66 | High | Mapper mengandung hardcoded UI copy & route links; `lib/` mengimpor dari `routes/` |
| Naming consistency | 72 | High | `Screen.svelte` berulang, `asset/` vs `assets/`, typo `backround` & `maintanance.mp4` |
| Styling consistency | 64 | High | Token CSS di `app.css` tidak dipakai konsisten (banyak hex literal + `internal.css` terpisah) |
| Data architecture | 78 | High | Repository + Ajv schema + `ApiClient` sangat solid, hanya beranda belum 100% termigrasi |
| Type safety | 92 | High | `strict: true`, `svelte-check` 0 errors, DTO & contract types lengkap |
| Asset management | 52 | High | Banyak aset backup/unused (~8.5 MB) dan hotlink eksternal tanpa pipeline terpadu |
| Testing readiness | 78 | High | 108 unit tests + Ajv contract validation lulus; belum ada `*.svelte.test.ts` component tests |
| Performance readiness | 84 | Medium | Prerender penuh, lazy-load GSAP/Lenis/d3-geo, facade maps/video; `stagger.ts` masih static |
| Accessibility readiness | 90 | High | Skip link, landmarks, `AccessibilityPanel` (text-size + high-contrast), reduced motion |
| Solo developer friendliness | 74 | High | Tidak overengineered di state, tapi perlu penyederhanaan aset, styling, dan data flow beranda |
| AI Agent friendliness | 76 | High | Terindeks CodeGraph & Trail-Code, namun circular imports & README usang dapat mengecoh |
| **Overall Architecture Score** | **73.8 / 100** | **High** | Rata-rata dari 16 kategori (`1181 / 16 = 73.81`) |

---

## 23. Technical Debt Register

| ID | Finding | Evidence | Severity | Impact | Recommendation | Effort | Priority |
|---|---|---|---|---|---|---|---|
| TD-01 | Circular imports (5 grup, 25 file) & reverse dependency `src/lib/` -> `src/routes/` | `codegraph cycles --json`; `site-content.mapper.ts:L6`, `coverage.mapper.ts:L7-L11`, `asset-registry.ts:L6-L22` | **HIGH** | Melanggar dependency direction, mempersulit refactoring & tree-shaking | Pindahkan view-model types ke `src/lib/types/` (atau `contracts/`) dan aset ke `src/lib/assets/` | M | **P0** |
| TD-02 | Homepage half-migrated: 4 section masih load data sinkron bypass `Provider` | `src/routes/(beranda)/+page.ts:L22-L25`, `02-role.ts`..`05-performance.ts` | **HIGH** | Mode `api` tidak bekerja penuh untuk beranda; dua pola data flow | Migrasikan 4 domain beranda ke `get*Repository({ fetch })` di `+page.ts` | M | **P0** |
| TD-03 | Aset unused & backup berukuran besar (~8.5 MB) di `sections/**/asset/` & `static/` | `01-intro/asset/backup/`, `backround1.png`, `fungsi.png`, `funny-two-ducks-*.webp`, `transisi.svg` (0B) | **MEDIUM** | Mengotori repositori, membingungkan developer/AI Agent | Audit final & hapus aset mati setelah konfirmasi user | S | **P1** |
| TD-04 | Dual styling & hardcoded hex colors mengabaikan CSS tokens `app.css` | `src/app.css:L61-L69`, `src/lib/internal.css`, komponen beranda | **MEDIUM** | Perubahan tema/kontras membutuhkan edit di puluhan file | Konsolidasikan ke `@theme` Tailwind v4 tokens & semantic utilities | M | **P1** |
| TD-05 | Hardcoded UI copy & route links di dalam mappers | `coverage.mapper.ts:L61-L102`, `performance.mapper.ts:L49-L80`, `institution.mapper.ts:L61-L65` | **MEDIUM** | Mapper terikat ke copy halaman & URL tertentu | Pisahkan transformasi DTO murni dari copy/navigasi UI | S | **P1** |
| TD-06 | Dead components (`FinalCTA.svelte`, `MediaCard.svelte`) | `07-connect/FinalCTA.svelte` (0 consumers), `02-role/MediaCard.svelte` (0 consumers) | **LOW** | Menambah noise inventaris komponen | Hapus atau putuskan pemakaian `FinalCTA` dengan user | XS | **P2** |
| TD-07 | Prettier check gagal (378 file) pada `pnpm run lint` | `pnpm run lint` output (exit code 1) | **MEDIUM** | CI lint script gagal sebelum menjalankan ESLint | Perbaiki `.prettierignore` (`.trail/`, `docs/`) & format konsisten pada milestone khusus | XS | **P1** |
| TD-08 | Duplikasi komponen kecil (`StatCard` vs `MetricCard`, `MainVisual` vs `ServiceMedia`, Google Maps facade) | `04-coverage/StatCard.svelte`, `05-performance/MetricCard.svelte`, `Contact.svelte` vs `kontak/+page.svelte` | **LOW** | Duplikasi markup & maintenance ganda | Konsolidasikan ke shared molecules saat M4 | S | **P2** |
| TD-09 | `stagger.ts` masih static import `motion` & set `opacity: 0` saat mount | `src/lib/actions/stagger.ts:L1, L45-L49` | **LOW** | Berisiko menambah initial bundle & TBT dibanding `reveal.ts` | Samakan pola lazy-import `motion` dengan `reveal.ts` | XS | **P2** |
| TD-10 | Unused dependencies (`web-vitals`, `svelte-icons-pack`, `@tailwindcss/forms`, `@tailwindcss/typography`) | `package.json:L28-L29, L50, L69` | **LOW** | Menambah dependency footprint tanpa fungsi aktif | Konfirmasi dengan user lalu bersihkan di `package.json` | XS | **P3** |
| TD-11 | `README.md` usang (masih menyebut `src/lib/api/` 0 byte) | `README.md:L92-L95, L277-L295` | **INFO** | Menyesatkan developer baru & AI Agent | Perbarui dokumentasi setelah refactoring selesai | S | **P3** |

---

## 24. Architecture Options Comparison

Perbandingan 3 opsi arsitektur dengan skala **1–5** (untuk *Migration Effort* dan *Regression Risk*, skor **5 = usaha paling rendah / risiko paling kecil**):

| Criteria | Weight | Option A: Pure Atomic Design | Option B: Hybrid Atomic + Feature-Based | Option C: SvelteKit Native + Lightweight Atomic |
|---|---:|---:|---:|---:|
| Maintainability for solo developer | 25% | 3 (struktur kaku, banyak folder) | 4 (rapi tapi ekstra layer `features/`) | **5** (paling ringan & langsung ke route) |
| Code readability | 20% | 3 (sering lompat antar 5 folder) | 4 (jelas batas shared vs feature) | **4** (jelas & idiomatik SvelteKit) |
| SvelteKit compatibility | 15% | 2 (melawan route colocation) | 4 (kompatibel) | **5** (100% mengikuti konvensi SvelteKit) |
| Component reusability | 10% | **5** (maksimal di `atoms..organisms`) | 4 (reusable di `components/`) | 4 (reusable di `lib/components/`) |
| Migration effort (5 = termudah) | 10% | 2 (rewrite besar semua file) | 3 (pindah banyak file ke `features/`) | **5** (migrasi bertahap tanpa big-bang) |
| Regression risk (5 = risiko terkecil) | 10% | 2 (risiko tinggi putus path/props) | 3 (risiko sedang) | **4** (perubahan terlokalisasi) |
| Scalability | 5% | 4 | **5** | 4 |
| AI Agent friendliness | 5% | 3 | 4 | **5** (pola standar SvelteKit) |
| **Weighted Score** | **100%** | **2.95 / 5.00** | **3.85 / 5.00** | **4.50 / 5.00** |

**Rekomendasi Utama:** **Option C — SvelteKit Native + Lightweight Atomic Design** (`4.50 / 5.00`). Opsi ini paling cocok untuk *solo developer* karena memaksimalkan *route colocation* bawaan SvelteKit, menerapkan Atomic Design hanya pada komponen yang benar-benar *reusable* dan *design system* (`atoms`, `molecules`, `organisms`, `ui`, `layout`), serta memiliki risiko regresi terendah.

---

## 25. Recommended Architecture

Preview struktur yang diusulkan (**[USULAN — Menunggu Persetujuan M1]**):

```text
src/
├── app.html
├── app.d.ts
├── app.css                         # Foundations: Tailwind v4 @theme tokens, base, high-contrast
└── lib/
    ├── assets/                     # [BARU] Aset lokal terkurasi yang direferensikan oleh lib/mappers
    ├── styles/                     # [BARU] internal-editorial.css (hasil konsolidasi internal.css)
    ├── components/
    │   ├── ui/                     # Atoms/Primitives pihak ketiga (shadcn-svelte: button, card, badge, dll.)
    │   ├── atoms/                  # Atoms kustom ringan (Eyebrow, ComplaintCTA)
    │   ├── molecules/              # Molecules reusable (Brand, MediaFrame, MetricCard, OfficeMapFacade, ProfileVideo)
    │   ├── organisms/              # Organisms shared (AccessibilityPanel, PageTransitionOverlay)
    │   └── layout/                 # Shell organisms (Navbar, MobileNav, MegaMenu, Footer, MaintenanceView)
    ├── accessibility/              # State aksesibilitas (preferences.svelte.ts, text-size.ts)
    ├── actions/                    # Svelte actions (reveal.ts, stagger.ts)
    ├── motion/                     # Motion config & PageTransitionController
    ├── api/                        # ApiClient & errors
    ├── config/                     # data-source.ts
    ├── contracts/                  # JSON Schemas, DTO types, Ajv validator
    ├── data/                       # 22 modular JSON canonical
    ├── mappers/                    # Pure DTO -> ViewModel mappers (tanpa import dari routes/)
    ├── repositories/               # Interfaces, Static, API, Provider selector
    └── types/                      # [BARU] Shared ViewModel & Media types (memutus cycle lib <-> routes)
└── routes/
    ├── +layout.svelte              # Root template
    ├── +error.svelte               # Error page
    ├── (beranda)/                  # Route beranda + colocated section organisms (01-intro..07-connect)
    └── [internal routes]/          # +page.ts & +page.svelte colocated
```

```mermaid
flowchart TD
    subgraph Proposed["[USULAN] Dependency Direction — Option C"]
        Routes["src/routes/** (+page.ts, +page.svelte, colocated sections)"]
        Components["src/lib/components/ (layout, organisms, molecules, atoms, ui)"]
        DataLayer["src/lib/repositories/ -> mappers/ -> contracts/ & data/"]
        Foundations["src/app.css + src/lib/types/ + src/lib/assets/"]

        Routes --> Components
        Routes --> DataLayer
        Components --> Foundations
        DataLayer --> Foundations
    end
```

---

## 26. Preliminary Migration Mapping

Pemetaan awal sampel aset & komponen utama (**[USULAN]**):

| Existing Path | Proposed Path | Action | Reason | Risk |
|---|---|---|---|---|
| `src/routes/_shell/*` | `src/lib/components/layout/*` | **MOVE** | Shell global lebih tepat di `lib/components/layout` | Low |
| `src/routes/(beranda)/sections/**/asset/*` (aktif) | `src/lib/assets/**` | **MOVE** | Memutus import `asset-registry.ts` dari `lib/` ke `routes/` | Low |
| `src/routes/(beranda)/sections/01-intro/asset/backup/*` | *(dihapus)* | **REMOVE_CANDIDATE** | 0 referensi, ~3.8 MB deadweight | Low |
| `src/routes/(beranda)/sections/02-role/MediaCard.svelte` | *(dihapus)* | **REMOVE_CANDIDATE** | Wrapper kosong, 0 consumers | Low |
| `src/routes/(beranda)/sections/07-connect/FinalCTA.svelte` | *(review / hapus)* | **REVIEW_REQUIRED** | 0 consumers, perlu konfirmasi apakah dipakai | Low |
| `src/routes/(beranda)/sections/02-role/Eyebrow.svelte` | `src/lib/components/atoms/Eyebrow.svelte` | **MOVE** | Atom tipografi yang layak dipakai ulang | Low |
| `src/routes/(beranda)/sections/04-coverage/StatCard.svelte` & `05-performance/MetricCard.svelte` | `src/lib/components/molecules/MetricCard.svelte` | **MERGE** | Duplikasi struktural kartu metrik | Low |
| `src/routes/(beranda)/sections/07-connect/Contact.svelte` (bagian peta) & `kontak/+page.svelte` | `src/lib/components/molecules/OfficeMapFacade.svelte` | **SPLIT** | Menghilangkan duplikasi facade Google Maps | Low |
| `src/routes/(beranda)/+page.ts` + `data/02..05.ts` | `src/routes/(beranda)/+page.ts` (full async repo) | **REWRITE** | Menyatukan alur data beranda agar 100% via Provider | Medium |
| `src/lib/mappers/*.mapper.ts` & `src/lib/content/*.ts` | `src/lib/mappers/` + `src/lib/types/` | **SPLIT** | Memutus 5 grup circular imports & `lib -> routes` | Medium |

---

## 27. Dependency and Component Ownership Rules

1. **Strict Downward Dependency (`routes -> lib/components -> lib/types & foundations`):**
   - `src/lib/**` **DILARANG KERAS** mengimpor apa pun (termasuk `import type` maupun aset) dari `src/routes/**`.
2. **Data Layer Isolation:**
   - `contracts/` dan `types/` tidak boleh bergantung pada `repositories/` atau `mappers/`.
   - `mappers/` hanya boleh melakukan transformasi murni DTO -> ViewModel tanpa menyimpan teks UI hardcoded atau path route internal.
3. **Atomic Ownership:**
   - `ui/` hanya untuk komponen *headless/primitive* (`shadcn-svelte`).
   - `atoms/` & `molecules/` hanya untuk komponen UI murni (*presentational*, bebas dari pemanggilan repository/API).
   - Komponen yang hanya dipakai di satu halaman/section tetap berada di `src/routes/<route>/` (*colocated*), tidak dipaksa masuk ke `src/lib/components/`.

---

## 28. Proposed Refactoring Roadmap

```mermaid
flowchart LR
    M0["M0: Discovery & Audit (Selesai)"] --> M1["M1: Blueprint & Decisions"]
    M1 --> M2["M2: Migration Plan"]
    M2 --> M3["M3: Foundations, Types, Assets & Data Layer"]
    M3 --> M4["M4: Component & Page Refactoring"]
    M4 --> M5["M5: Integration & Regression Testing"]
    M5 --> M6["M6: Final Architecture Audit"]
```

- **M1 — Atomic Design Architecture Blueprint:** Mengunci keputusan arsitektur (Opsi C), aturan kepemilikan folder, dan konvensi token CSS.
- **M2 — Migration Planning:** Menyusun daftar file per batch migrasi dengan rollback checkpoint per PR/commit.
- **M3 — Foundation & Design System (Aman dikerjakan lebih dulu):**
  - Memindahkan shared types ke `src/lib/types/` dan aset aktif ke `src/lib/assets/` (memutus 5 circular imports).
  - Menyatukan CSS tokens di `src/app.css` agar siap dipakai komponen.
  - Menyelesaikan migrasi 4 domain beranda di `(beranda)/+page.ts` ke async Repository Provider.
  - **Validasi:** `validate.js`, `test-provider-switching.js`, `svelte-check`, `vitest --run`, `vite build`.
- **M4 — Component and Page Refactoring (Bertahap per area):**
  - Memindahkan `_shell/` ke `src/lib/components/layout/`.
  - Mengekstrak shared molecules (`MetricCard`, `MediaFrame`, `OfficeMapFacade`) dan menghapus dead components/assets yang disetujui.
  - Menyelaraskan komponen section beranda & internal pages ke token CSS.
- **M5 — Integration & Regression Testing:** Menjalankan penuh `vitest`, Playwright E2E (`task13`, `task14`, `task14.1`, `task15`), `task14.1-matrix.js`, dan audit Lighthouse desktop/mobile.
- **M6 — Final Architecture Audit:** Verifikasi nol circular imports, skor arsitektur akhir, dan pembaruan `README.md`.

---

## 29. Risks and Regression Prevention

1. **Risiko Breakage pada `prerender = true` & `placeholderRoutes` (`vite.config.ts:L8-L54`):** Jangan mengubah daftar `placeholderRoutes` sebelum route target benar-benar dibuat.
2. **Risiko LCP & Performance Mobile:** Penyatuan CSS atau pemindahan aset ke `src/lib/assets/` tidak boleh menghilangkan `<link rel="preload" fetchpriority="high">` pada hero dan berita detail, serta tidak boleh memuat `gsap`, `lenis`, atau `d3-geo` secara sinkron.
3. **Risiko Aksesibilitas & High Contrast:** Refactoring class Tailwind (mengganti hex literal dengan CSS tokens) wajib memverifikasi bahwa `html[data-high-contrast="true"]` tetap memiliki kontras WCAG AA/AAA dan tidak memicu warning LightningCSS.
4. **Risiko `pageTransitionController` & `heroMode`:** Pemindahan `_shell/` ke `src/lib/components/layout/` harus mempertahankan `#hero` selector dan timing `getNavHeight()` di `+layout.svelte`.

---

## 30. Decisions Requiring User Approval

Sebelum memulai **M1**, keputusan berikut memerlukan persetujuan pengguna:
1. **Pemilihan Opsi Arsitektur:** Menyetujui **Option C (SvelteKit Native + Lightweight Atomic Design)** sebagai target arsitektur.
2. **Penghapusan Aset Mati (~8.5 MB):** Persetujuan menghapus `01-intro/asset/backup/*`, `backround1.png`, `backroundmobile1.png`, `fungsi.png`, `funny-two-ducks-*.webp`, dan `transisi.svg` (0B).
3. **Status `FinalCTA.svelte`:** Apakah komponen `FinalCTA.svelte` di `07-connect/` ingin diaktifkan kembali di beranda atau dihapus?
4. **Pembersihan Dependensi:** Persetujuan menghapus `web-vitals` dan `svelte-icons-pack` (serta memeriksa `@tailwindcss/forms` & `@tailwindcss/typography`).
5. **Penamaan File Typo:** Persetujuan mengganti nama `maintanance.mp4` -> `maintenance.mp4` dan `backround-*.webp` -> `hero-desktop.webp` / `hero-mobile.webp`.
6. **Cakupan `.prettierignore`:** Apakah folder `.trail/` dan `docs/` perlu ditambahkan ke `.prettierignore` agar `pnpm run lint` fokus ke source code aplikasi?

---

## 31. Audit Coverage and Evidence Register

- **Cakupan Pemeriksaan:** 100% file konfigurasi root, 11/11 route `+page.ts`, seluruh layer `api/`, `config/`, `repositories/provider.ts`, seluruh `mappers/`, `contracts/validator.ts`, `accessibility/`, `motion/`, `actions/`, `app.css`, `internal.css`, `+layout.svelte`, `+error.svelte`, seluruh `Screen.svelte` dan card components di `(beranda)`, serta `_shell/` utama.
- **Bagian yang Tidak Dijalankan (Blocker / Scope):**
  - `pnpm run test:e2e` (Playwright E2E) tidak dijalankan pada M0 karena skrip memanggil `playwright install`.
  - Lighthouse live audit tidak dijalankan ulang (menggunakan konteks laporan historis `task18-performance-lighthouse-report.md` sebagai referensi non-runtime).
- **Integritas Repository:** `git status -s` sebelum dan sesudah audit identik (hanya `?? .codex/` yang sudah ada sebelum audit, ditambah file laporan ini `docs/M0_FRONTEND_DISCOVERY_AND_ATOMIC_DESIGN_AUDIT.md`).

---

## 32. Final Assessment and Readiness Status

**Status Akhir:** `M0_FRONTEND_DISCOVERY_COMPLETE_READY_FOR_ARCHITECTURE_DISCUSSION`

Codebase **Balmon Pekanbaru 2.0** berada dalam kondisi **sehat secara fungsional dan type-safe** (108/108 unit tests lulus, `svelte-check` 0 errors, `eslint` 0 errors, `vite build` sukses), dengan fondasi data layer (`Repository` + `Ajv` + `ApiClient`) dan aksesibilitas (`WCAG 2.2 AA/AAA` controls) yang sudah matang. Utang teknis utama bersifat struktural (5 circular import groups, reverse dependency `lib -> routes`, beranda yang baru setengah termigrasi ke async provider, dual styling, dan ~8.5 MB aset mati). Seluruh temuan telah terdokumentasi berbasis bukti dan sistem **siap memasuki M1 (Architecture Blueprint)** setelah keputusan pada Bagian 30 disetujui.
