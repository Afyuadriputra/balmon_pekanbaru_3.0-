# UI/UX AUDIT & DESIGN IMPROVEMENT MASTER BLUEPRINT — BALMON PEKANBARU 2.0

## 1. Document Metadata

| Field | Value |
|---|---|
| **Document ID** | `UX-M1-BALMON-PKU-001` |
| **Document Version** | `1.0.0` |
| **Milestone** | `UX-M1` — Comprehensive UI/UX Audit, Evaluation & Design Improvement Blueprint |
| **Project Name** | Website Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru (Balmon Pekanbaru 2.0) |
| **Institution** | Kementerian Komunikasi dan Digital Republik Indonesia (KOMDIGI) |
| **Frontend Root** | `D:\KERJA\magang hub\batch2\Balaimonitor\backup\balmon_pekanbaru_2.0` |
| **Reference API Contract** | `D:\KERJA\magang hub\batch2\Balaimonitor\backup\BE FE\dokumentasi global\CMS_API_CONTRACT_MASTER.md` (v1.1.0, Read-Only) |
| **Audit Date** | `2026-12-02` |
| **Audit Status** | `UIUX_AUDIT_CONDITIONALLY_COMPLETE` |
| **Source Code Changes** | `0` (Strict Read-Only Audit) |

---

## Daftar Isi

1. [Document Metadata](#1-document-metadata)
2. [Executive Summary](#2-executive-summary)
3. [Scope & Audit Objectives](#3-scope--audit-objectives)
4. [Methodology & Evidence](#4-methodology--evidence)
5. [Agent Skills Application Matrix](#5-agent-skills-application-matrix)
6. [Current Frontend Architecture](#6-current-frontend-architecture)
7. [Complete UI Inventory](#7-complete-ui-inventory)
8. [Current Design System](#8-current-design-system)
9. [Real Browser Visual Audit](#9-real-browser-visual-audit)
10. [Desktop UI/UX Evaluation](#10-desktop-uiux-evaluation)
11. [Tablet UI/UX Evaluation](#11-tablet-uiux-evaluation)
12. [Mobile-First UI/UX Evaluation](#12-mobile-first-uiux-evaluation)
13. [Professional UI/UX Laws Audit](#13-professional-uiux-laws-audit)
14. [Nielsen Usability Heuristics](#14-nielsen-usability-heuristics)
15. [Golden Ratio & Layout Composition](#15-golden-ratio--layout-composition)
16. [Visual Design & Anti-Slop Evaluation](#16-visual-design--anti-slop-evaluation)
17. [Information Architecture](#17-information-architecture)
18. [Public User Journey Analysis](#18-public-user-journey-analysis)
19. [Global Component Evaluation](#19-global-component-evaluation)
20. [Homepage Section Evaluation](#20-homepage-section-evaluation)
21. [Internal Page Evaluation](#21-internal-page-evaluation)
22. [Typography & Color System](#22-typography--color-system)
23. [Iconography & Visual Assets](#23-iconography--visual-assets)
24. [Motion & Microinteractions](#24-motion--microinteractions)
25. [Accessibility Audit](#25-accessibility-audit)
26. [Performance-Oriented UI/UX Audit](#26-performance-oriented-uiux-audit)
27. [UI Copywriting Audit](#27-ui-copywriting-audit)
28. [UI/UX Quantitative Scorecards](#28-uiux-quantitative-scorecards)
29. [Alternative Design Directions](#29-alternative-design-directions)
30. [Recommended Design Direction](#30-recommended-design-direction)
31. [Proposed Design System & Tokens](#31-proposed-design-system--tokens)
32. [Desktop Improvement Blueprint](#32-desktop-improvement-blueprint)
33. [Mobile-First Improvement Blueprint](#33-mobile-first-improvement-blueprint)
34. [Page-by-Page Improvement Recommendations](#34-page-by-page-improvement-recommendations)
35. [API Contract & CMS Compatibility](#35-api-contract--cms-compatibility)
36. [Prioritized Findings](#36-prioritized-findings)
37. [Improvement Backlog](#37-improvement-backlog)
38. [Redesign Implementation Roadmap](#38-redesign-implementation-roadmap)
39. [Acceptance Criteria & Test Strategy](#39-acceptance-criteria--test-strategy)
40. [Risks, Limitations & Open Decisions](#40-risks-limitations--open-decisions)
41. [Final Audit Status & Recommendation](#41-final-audit-status--recommendation)

---

## 2. Executive Summary

Website **Balmon Pekanbaru 2.0** telah memiliki fondasi teknis dan identitas instansi yang solid: arsitektur SvelteKit 2 + Svelte 5 Runes + Tailwind CSS v4 + Bits UI yang rapi, zero horizontal overflow di seluruh 10 viewport (`320px` hingga `1920px`), zero broken images, mode aksesibilitas terintegrasi (`--reading-scale` dan `data-high-contrast="true"`), serta penerapan Golden Ratio (`5fr : 8fr`) yang sudah mulai terlihat pada beberapa komponen (`About.svelte`, `MegaMenu.svelte`, `internal.css`).

Namun, audit browser aktual dan inspeksi source code mengungkap kesenjangan signifikan antara kualitas **halaman internal** (`internal.css` dengan body `16px` yang nyaman dibaca) dan **beranda serta shell navigasi** yang masih menggunakan ukuran teks mikro sub-12px (`7px–11px`), panjang scroll beranda yang sangat tinggi (`9.365 px` desktop; `9.588–9.724 px` mobile), serta beberapa friksi performa dan interaksi:
- **Overall UI/UX Score:** `73.3 / 100` (*Good, improvement required*).
- **Desktop vs Mobile Gap:** Desktop `78.5 / 100`, Tablet `74.0 / 100`, Mobile `66.0 / 100`.
- **Temuan Utama:** `0` Critical, `5` High, `6` Medium, `3` Low, dan `4` Improvement Opportunities.
- **Arah Desain Terpilih:** **Hybrid Evolutionary Redesign (Direction A Modern Institutional + Direction B Premium Editorial Government)** — mempertahankan palet resmi KOMDIGI (`#102F46`, `#006FB4`, `#C7942F`) dan struktur kontrak data CMS tanpa perubahan breaking pada backend.

---

## 3. Scope & Audit Objectives

- **Cakupan Route:** 11 route aktif (`/`, `/profil`, `/layanan`, `/layanan/pengaduan-gangguan`, `/informasi-publik`, `/informasi-publik/ppid`, `/publikasi`, `/publikasi/berita`, `/publikasi/berita/[slug]`, `/edukasi`, `/kontak`) serta halaman error 404 (`/publikasi/berita/slug-tidak-valid`).
- **Cakupan Komponen:** 70 file `.svelte` aktual (41 di `src/routes/**`, 29 di `src/lib/components/**`).
- **Batasan Ketat:** Zero perubahan pada source code, CSS, DTO, JSON Schema, OpenAPI, canonical JSON, atau API Contract CMS. Seluruh rekomendasi diarahkan untuk fase redesign berikutnya (`UX-M2`–`UX-M12`).

---

## 4. Methodology & Evidence

1. **Code Intelligence:** Verifikasi indeks CodeGraph (`193` files, `2,152` nodes, `4,370` edges, `72` components, `11` routes — `[OK] Index is up to date`) dan Trail (`713` code map nodes, `0` learnings).
2. **Source Inspection:** Audit terarah terhadap `src/app.css`, `src/lib/internal.css`, `src/routes/+layout.svelte`, `+error.svelte`, seluruh shell components, komponen beranda, dan halaman internal representatif.
3. **Real Browser Visual & DOM Audit:** Pengujian Playwright (`chromium` headless) terhadap production preview server (`http://localhost:4173`) pada 12 URL (11 route aktif + 1 slug 404) di 3 viewport representatif (`375x812`, `768x1024`, `1440x900`) serta 10 kelas perangkat (`320x568` s.d. `1920x1080`) pada `/`, `/layanan`, dan `/kontak`.
4. **Historical Lighthouse Baseline:** Evaluasi `lighthouse-desktop.report.json` & `lighthouse-mobile.report.json` (2026-10-01) sebagai baseline historis.
5. **Existing Unit Tests:** Eksekusi `pnpm run test:unit -- --run` (`8` test files, `110` tests passed).

---

## 5. Agent Skills Application Matrix

| Skill | Rules Applied | Audit Area | Evidence | Findings | Recommendations |
|---|---|---|---|---|---|
| **ui-taste** | Visual hierarchy, craft, typography, navigation & motion laws (`anti-slop-craft.md`, `audit.md`) | Visual maturity, nav transitions, color & shape lock | `Hero.svelte`, `QuickAccess.svelte`, `motion/config.ts`, `app.css` | 1.0–1.2s page transition melanggar frequency gate; ukuran font 7–11px merusak hierarki | Pangkas durasi transisi <300ms; terapkan type scale minimum `12px` meta / `16px` body |
| **ios-design** | Clarity, deference, touch targets, readability, feedback | Interaksi sentuh, kejelasan kontrol, hierarchy | `AccessibilityPanel.svelte`, `MobileNav.svelte`, `Footer.svelte` | Tombol close `36x36px`, footer links `13px` tinggi, `MobileNav` subtitle `9px` | Standarisasi hit target `>=44x44px` dan perbaiki feedback Escape/focus |
| **design-mobile-apps** | Mobile-first hierarchy, thumb reach, content density | Mobile hero, scrolling distance, stacking | Hasil Playwright `320x568`–`430x932` | Scroll beranda `9.588–9.724px`; hero `320x568` tinggi `643px` mendorong QuickAccess ke bawah fold | Ringkas tinggi section mobile dan optimalkan komposisi hero mobile |
| **antislop-ui** | Purpose test, no dead nav, no fake stats, accent discipline | Komponen beranda, footer, grafik | `Footer.svelte`, `SlaChart.svelte`, `DistributionChart.svelte` | Link YouTube/Facebook `#` mati (`R-24`); `SlaChart` hanya kurva ilustratif tanpa nilai | Hapus/lengkapi link sosial aktif; tampilkan data numerik aktual pada chart |
| **antislop-layoutmobile** | Reflow across widths, no 100vh overflow, tap targets, overflow | Grid 3-kolom mobile, 10 viewport check | `About.svelte`, `Hero.svelte`, Playwright `tenVpResults` | `territoryMetrics` `grid-cols-3` sempit di 320px; hero `min-h-svh` melampaui 568px | Ubah `grid-cols-3` mobile ke `grid-cols-1 sm:grid-cols-3` atau 2+1 |
| **antislop-copywriting** | Institutional voice, no AI/casual filler, clarity | Error page, CTA, label navigasi | `UnderMaintenance.svelte`, `MegaMenu.svelte` | 404 memakai `"Ups, Halamannya Masih Menyelam."` yang terlalu kasual untuk kementerian | Ganti copy 404 dengan bahasa instansi yang ramah namun formal |

---

## 6. Current Frontend Architecture

```mermaid
flowchart TD
    R["src/routes/** (11 Active Routes + +layout.svelte + +error.svelte)"] --> O["Homepage Sections (01-intro .. 07-connect)"]
    R --> T["InternalPageTemplate.svelte + internal.css"]
    R --> S["Global Shell (Navbar, MegaMenu, MobileNav, Footer, AccessibilityPanel, PageTransitionOverlay)"]
    O --> M["Molecules & Atoms (Brand, MediaFrame, MetricCard, OfficeMapFacade, Eyebrow, ComplaintCTA)"]
    S --> U["UI Primitives (Button, Card, Badge, Accordion, Separator — Bits UI + shadcn-svelte)"]
    R --> D["Repositories & Data Layer (get*Repository({ fetch }) -> DTO + Ajv Schema)"]
```

- **Stack Aktual:** Svelte `5.56.1` (Runes), SvelteKit `2.63.0`, TypeScript `6.0.3`, Tailwind CSS `v4.3.0`, Vite `8.0.16`, Bits UI `2.19.2`, shadcn-svelte `1.7.0`, `@lucide/svelte` `1.52.0`, `d3-geo` `3.1.1`, `gsap` `3.15.0`, `lenis` `1.3.26`, `motion` `13.4.6`, `@fontsource-variable/noto-sans` `5.3.0`.
- **Ketergantungan:** Aturan `src/lib/**` tidak boleh mengimpor dari `src/routes/**` terverifikasi lulus pada `architecture.test.ts`.

---

## 7. Complete UI Inventory

Inventarisasi terverifikasi dari source code (`70` file `.svelte`: `41` di `src/routes/**`, `29` di `src/lib/components/**`):

| Component | Route / Scope | Purpose | Current Layout | Responsive Behavior | Interaction | Reusability | Issues |
|---|---|---|---|---|---|---|---|
| `Navbar.svelte` | Global (`xl:block`) | Navigasi desktop + mega menu + aksesibilitas + CTA pengaduan | Flex horizontal `h-[78px]`, `max-w-[1680px]` | Tersembunyi di `<1280px` | Hover/click mega menu, dialog trigger | Global | Teks link `0.8125rem` pada `<2xl`; duplikasi mount bersama `MobileNav` |
| `MegaMenu.svelte` | Global (Desktop) | Submenu terstruktur per kategori | Grid `5fr_8fr` (Golden Ratio), `max-w-[820px]` | Desktop only | Hover/keyboard focus link | Global | Eyebrow `0.5rem` (`8px`), sub-label `0.625rem` (`10px`) |
| `MobileNav.svelte` | Global (`xl:hidden`) | Header sticky mobile + drawer navigasi | Flex `h-[68px]`, drawer `min(100vw,390px)` | Aktif `<1280px` | Dialog drawer + accordion submenu | Global | Subtitle `0.5625rem` (`9px`); Escape test mengembalikan `mobileNavEscaped: false` dalam 300ms |
| `Footer.svelte` | Global (Non-error) | Banner instansi + navigasi + sosial + back to top | Banner `6.4:1` + flex row `min-h-[92px]` | Wrap nav di mobile | Link + scroll-to-top | Global | Link YouTube/Facebook `#` mati; teks nav `9–10px`; "Ikuti Kami" `8px`; ikon sosial `40x40px` (<44px) |
| `AccessibilityPanel.svelte` | Global | Pengaturan `--reading-scale` & `data-high-contrast` | Centered modal `max-w-[460px]` | `w-[calc(100%-2rem)]` | Radio group 4-tier, stepper, switch | Global | Tombol close `size-9` (`36x36px` <44px) |
| `PageTransitionOverlay.svelte` | Global | Transisi rute antarhalaman | Fixed fullscreen overlay | Fullscreen | Otomatis saat `onNavigate` | Global | Total siklus `1.0–1.2s` memperlambat navigasi rutin |
| `UnderMaintenance.svelte` | `+error.svelte` | Tampilan 404 / error / maintenance | Grid `0.82fr_1.18fr` | Stack 1 kolom di mobile | Tombol Beranda & Kembali | Global | Copy `"Ups, Halamannya Masih Menyelam."` terlalu kasual; brand label `8px` |
| `Hero.svelte` | `/` (`01-intro`) | Hero visual, headline, CTA utama, slogan 3T | `min-h-svh`, grid `5fr_8fr` di `lg:` | 1 kolom + `QuickAccess` di bawah | CTA button + link | Route | Eyebrow `7px` (mobile), deskripsi `11px`, CTA `10px`; tinggi `643px` di `320x568` |
| `QuickAccess.svelte` | `/` (`01-intro`) | 4 akses cepat layanan prioritas | `grid-cols-2 xl:grid-cols-4` | 2x2 mobile, 4x1 desktop | Link cards | Route | Label `8.5px` (mobile)–`11px` (desktop), deskripsi `8px` |
| `About.svelte` | `/` (`02-role`) | Profil ringkas & 3 metrik wilayah kerja | Grid `5fr_8fr` + bg image `w-[63%]` | Stack 1 kolom | CTA ke `/profil` | Route | `territoryMetrics` `grid-cols-3` terlalu sempit di `320px` |
| `ServiceCard.svelte` | `/` (`03-services`) | Kartu layanan publik + SLA | Horizontal grid mobile `96px_1fr`, flex col `sm:` | Progressive disclosure `<details>` di mobile | Link button `44x44px` | Route | Badge & SLA `10px` (`0.625rem`) |
| `RiauMap.svelte` | `/` (`04-coverage`) | Peta interaktif D3 GeoJSON 12 kab/kota Riau | SVG `960x540` + panel detail | Stack di mobile | Klik wilayah (`111` SVG paths) | Route | Perlu verifikasi keyboard selection per kabupaten/kota |
| `SlaChart.svelte` | `/` (`05-performance`) | Kurva kesiapan operasional SLA | Card + SVG `700x180` | 6 bulan mobile, 12 bulan `sm:` | Statis (ilustratif) | Route | Tidak menampilkan nilai numerik aktual per bulan |
| `DistributionChart.svelte` | `/` (`05-performance`) | Donut chart output layanan LAKIP | CSS `conic-gradient` + legend | Flex col/row adaptif | Statis | Route | Legend tanpa angka/persentase per kategori |
| `NewsCard.svelte` | `/` (`06-updates`) | Kartu berita terbaru | `grid-cols-[5fr_8fr]` di `xl:` | Stack vertical `<1280px` | Card link | Route | Metadata `9px` (`0.5625rem`), ikon panah `36x36px` |
| `ProfileVideo.svelte` | `/` (`06-updates`) | Card tautan video profil YouTube | Aspect `16/10` / `min-h-[390px]` | Responsive aspect | External link YouTube | Route | Label YouTube/eyebrow `10px` |
| `OfficeMapFacade.svelte` | `/`, `/kontak` | Lazy-load Google Maps facade | Card `min-h-[280px]` / `4:3` | Responsive | Klik untuk memuat iframe | Shared | Efektif mencegah third-party cookie/LCP impact sebelum interaksi |
| `Contact.svelte` & `Education.svelte` | `/` (`07-connect`) | Kanal kontak cepat & ajakan edukasi | `grid-cols-2 md:grid-cols-4` + editorial split | Stack di mobile | External/internal links | Route | `Education.svelte` eyebrow `8px`, body `11px`, CTA `10px` |
| `InternalPageTemplate.svelte` | Internal routes | Wrapper `.internal-page` (`max-w-[1200px]`) | `internal.css` (`16px` body, `5fr_8fr` split) | Stack -> `5fr_8fr` di `1024px` | Anchor links & accordions | Shared | Sangat baik; hanya perlu breadcrumb konsisten di semua sub-halaman |

---

## 8. Current Design System

- **Palet Resmi (`src/app.css`):** Primary Navy `--color-primary-navy: #102f46`, Navy Deep `#07345c`, Royal `#174f82`, Komdigi Blue `#006fb4`, Bright Cyan `#01afee`, Institutional Gold `#c7942f`, Alert Red `#9b0010`, Section BG `#f8fbfd`, Border Subtle `#dce7ee`, Muted Text `#526977`.
- **Tipografi:** `--font-primary: 'Noto Sans Variable', ui-sans-serif, system-ui, sans-serif`, diskalakan via `--reading-scale` (`1`, `1.075`, `1.15`, `1.25`).
- **Radius & Motion:** `--radius: 0.5rem` (`8px`), `--duration-instant: 100ms`, `--duration-fast: 160ms`, `--duration-base: 220ms`, `--duration-smooth: 400ms`, easing `--ease-standard: cubic-bezier(0.2, 0, 0, 1)`.
- **Inkonsistensi Terdeteksi:** Banyak komponen beranda dan shell menggunakan nilai hex hardcoded di luar token (`#052F5A`, `#052D52`, `#17344A`, `#4E6573`, `#607482`, `#E3EBF0`) serta arbitrary text sizes (`0.4375rem` s.d. `0.6875rem`).

---

## 9. Real Browser Visual Audit

Pengujian aktual dijalankan pada `2026-12-02` terhadap production preview server (`http://localhost:4173`) menggunakan Playwright `chromium` (catatan: `firefox` dan `webkit` tidak terpasang pada environment lokal).

| Viewport Class | Size | Route `/` OverflowX | Route `/` Height | Route `/` Hero Height | Route `/layanan` OverflowX | Route `/kontak` OverflowX |
|---|---|---:|---:|---:|---:|---:|
| Small Mobile | `320 x 568` | `0` | `8,733 px` | `643 px` | `0` | `0` |
| Compact Mobile | `360 x 800` | `0` | `9,724 px` | `800 px` | `0` | `0` |
| Standard Mobile | `375 x 812` | `0` | `9,588 px` | `812 px` | `0` | `0` |
| Modern Mobile | `390 x 844` | `0` | `9,603 px` | `844 px` | `0` | `0` |
| Large Mobile | `430 x 932` | `0` | `9,603 px` | `932 px` | `0` | `0` |
| Tablet Portrait | `768 x 1024` | `0` | `10,111 px` | `1,024 px` | `0` | `0` |
| Tablet Landscape | `1024 x 768` | `0` | `8,837 px` | `817 px` | `0` | `0` |
| Laptop | `1280 x 800` | `0` | `8,883 px` | `800 px` | `0` | `0` |
| Desktop | `1440 x 900` | `0` | `9,365 px` | `900 px` | `0` | `0` |
| Large Desktop | `1920 x 1080` | `0` | `9,571 px` | `1,080 px` | `0` | `0` |

**Audit Lintas 12 URL (`375x812`, `768x1024`, `1440x900`):**
- Seluruh 11 route aktif mengembalikan HTTP `200`, `0` console/page errors, `0` horizontal overflow, dan `0` broken images.
- Route `/publikasi/berita/slug-tidak-valid` mengembalikan HTTP `404` dengan halaman `UnderMaintenance` (`43.2px` H1 mobile/tablet, `72px` H1 desktop).
- Ditemukan `23` dari `26` gambar di `/`, `9` dari `11` di `/edukasi`, dan `1` di halaman internal belum memiliki atribut `width` & `height` eksplisit.
- **Uji Interaktif (`375x812` & `1440x900`):** `MobileNav` terbuka (`true`), `AccessibilityPanel` terbuka (`true`), `data-high-contrast="true"` aktif, `--reading-scale` berubah ke `1.15`, `RiauMap` merender `111` path SVG; namun `Escape` pada `MobileNav` belum menutup dialog dalam 300ms (`mobileNavEscaped: false`).

---

## 10. Desktop UI/UX Evaluation

- **Kekuatan:** Hierarki editorial pada halaman internal (`max-w-[1200px]`, `5fr_8fr` split, `65ch` measure) sangat matang. `Navbar` sticky dengan transisi `heroMode` transparan -> putih solid terlihat bersih.
- **Kelemahan:** Beranda sangat panjang (`9,365 px` di `1440x900`, dengan section `about` mencapai `2,003 px` dan `services` `1,539 px`). Teks mikro pada `MegaMenu` (`8px`/`10px`), `Footer` (`8px`/`10px`), dan `NewsCard` (`9px`) terasa jomplang dibandingkan kenyamanan baca `16px` di halaman internal.

---

## 11. Tablet UI/UX Evaluation

- **Temuan (`768x1024` & `1024x768`):** Di `768x1024`, beranda membengkak menjadi `10,111 px` (tertinggi di semua viewport) karena beberapa komponen masih menggunakan stack mobile hingga `lg:` (`1024px`) atau `xl:` (`1280px`). Di `1024x768`, `Navbar` desktop belum muncul (`xl:block` baru aktif di `1280px`), sehingga pengguna laptop kecil/tablet landscape masih memakai `MobileNav` hamburger.

---

## 12. Mobile-First UI/UX Evaluation

- **Temuan Kritis:**
  1. **Sub-12px Micro-Typography:** `Hero.svelte` eyebrow `7px`, `QuickAccess.svelte` label `8.5px` & deskripsi `8px`, `NewsCard.svelte` meta `9px`, `Footer.svelte` link `9px`. Sangat menyulitkan pembacaan di layar ponsel di luar ruangan.
  2. **Panjang Scroll & Hero 320px:** Total tinggi `9,588–9,724 px` di ponsel standar. Pada `320x568`, `Hero` setinggi `643 px` melampaui tinggi viewport (`568 px`), mendorong `QuickAccess` keluar dari area above-the-fold.
  3. **Grid 3-Kolom Sempit (`About.svelte`):** `territoryMetrics` menggunakan `grid-cols-3` pada layar `320px`, menyisakan lebar kartu hanya ~80px per kolom.
  4. **Touch Target:** Link navigasi footer (`13px` tinggi), ikon sosial (`40x40px`), dan tombol close `AccessibilityPanel` (`36x36px`) berada di bawah rekomendasi ergonomis `44x44px`.

---

## 13. Professional UI/UX Laws Audit

| Law | Applicability | Existing Evidence | Strength | Violation | User Impact | Recommendation | Score |
|---|---|---|---|---|---|---|---|
| 1. Jakob's Law | Tinggi | `Navbar`, `MegaMenu`, `Footer`, `internal.css` | Pola navigasi instansi & layout 2-kolom sangat familiar | Footer tanpa kolom terstruktur & link `#` mati | Sedikit kebingungan saat mencari ikon sosial | Pertahankan pola navbar; rapikan grup link footer & hapus link `#` | 82 |
| 2. Fitts's Law | Tinggi | `ServiceCard` (`size-11`), `MobileNav` (`size-11`) | Mayoritas CTA utama sudah `>=44px` | Footer links `h=13px`, social `40x40px`, close a11y `36x36px` | Sulit diklik dengan ibu jari di mobile | Naikkan seluruh target interaktif ke min `44x44px` | 70 |
| 3. Hick's Law | Tinggi | `QuickAccess` (4 item), `Navbar` (6 menu) | Pilihan utama dibatasi 4 akses cepat & 6 item nav | MegaMenu menampilkan hingga 7 item seragam | Beban pilih sedang di submenu Layanan | Kelompokkan submenu Layanan menjadi Prioritas vs Informasi | 80 |
| 4. Miller's Law | Tinggi | `QuickAccess`, `ServiceCard`, `RiauMap` | Pengelompokan 3–4 metrik per blok mudah dipindai | Homepage memiliki 7 section besar (~9.500px) | Kelelahan kognitif saat scroll panjang | Ringkas padding & gunakan progressive disclosure di beranda | 74 |
| 5. Law of Proximity | Tinggi | `About.svelte`, `Contact.svelte`, `kontak/+page.svelte` | Jarak label-nilai pada `dl` kontak sangat jelas | Jarak antar-section beranda seragam `80px` | Batas antar topik kurang berirama | Variasikan spacing antar grup terkait vs antar section | 78 |
| 6. Law of Similarity | Tinggi | `ServiceCard`, `NewsCard`, `internal.css` | Kartu layanan & berita konsisten | Ukuran font beranda (`7–11px`) berbeda jauh dari internal (`16px`) | Persepsi desain terasa terpisah antara beranda & dalam | Seragamkan skala tipografi global | 70 |
| 7. Law of Common Region | Tinggi | `About`, `QuickAccess`, `SlaChart`, `DistributionChart` | Batas kartu `#DCE7EE` & surface `#F8FBFD` rapi | Terlalu banyak card nested di beberapa section | Sedikit visual clutter di mobile | Kurangi card bersarang di mobile | 76 |
| 8. Law of Uniform Connectedness | Sedang | `RiauMap`, `SlaChart`, `About` | Garis pemisah & indikator warna menghubungkan label | Legend `DistributionChart` terpisah tanpa angka langsung | Pengguna harus mencocokkan warna secara manual | Tambahkan persentase langsung pada legend donut | 74 |
| 9. Law of Prägnanz | Tinggi | `Hero`, `InternalPageTemplate` | Bentuk bersih tanpa dekorasi berlebihan | Teks mikro 7–9px mengurangi kejelasan bentuk huruf | Konten meta sulit terbaca sekilas | Naikkan minimum font-size ke `12px` | 75 |
| 10. Aesthetic-Usability Effect | Tinggi | Palet KOMDIGI, foto lokal WebP, layout `5fr_8fr` | Kesan instansi modern dan kredibel kuat | Teks 7–10px dan kurva SLA tanpa angka menurunkan trust | Persepsi ketelitian berkurang saat diperiksa detail | Perbaiki proporsi teks & data visualisasi | 76 |
| 11. Von Restorff Effect | Tinggi | `ComplaintCTA` (`#9B0010`), `QuickAccess` priority icon | Tombol Pengaduan merah menonjol sebagai prioritas | Beberapa badge layanan memakai warna lembut serupa | CTA sekunder kadang bersaing | Pertahankan merah khusus pengaduan & biru royal untuk aksi utama | 84 |
| 12. Serial Position Effect | Tinggi | `Navbar`, `QuickAccess`, `Footer` | Beranda di awal, Pengaduan di akhir kanan | Footer nav datar tanpa penekanan item prioritas | Pencarian kontak di footer butuh scan ulang | Tempatkan kontak & pengaduan di posisi jangkar footer | 78 |
| 13. Peak-End Rule | Tinggi | `Footer`, `kontak/+page.svelte`, `pengaduan-gangguan` | Alur pengaduan jelas & ada tombol kembali ke atas | `UnderMaintenance` 404 bernada kasual (`Menyelam`) | Kesan akhir saat 404 terasa kurang resmi | Ubah copy 404 menjadi formal & solutif | 74 |
| 14. Tesler's Law | Tinggi | `pengaduan-gangguan/+page.svelte`, `OfficeMapFacade` | Kompleksitas pelaporan dipecah jadi 3 langkah jelas | `RiauMap` memuat 12 kab/kota sekaligus tanpa pencarian cepat | Pemilihan wilayah di mobile perlu tap berulang | Tambahkan dropdown/chip cepat wilayah di mobile | 78 |
| 15. Doherty Threshold | Tinggi | `PageTransitionOverlay`, `RiauMap` | Micro-interaction `160ms` responsif | `pageTransitionConfig` total `1.0–1.2s` tiap pindah rute | Navigasi terasa lambat secara artifisial | Turunkan transisi rute menjadi `150–250ms` atau native cross-fade | 60 |
| 16. Postel's Law | Sedang | `/publikasi/berita/[slug]`, `RiauMap` normalize | Normalisasi nama kab/kota & fallback 404 aman | Tidak ada fitur pencarian di halaman berita tanpa query | Pengguna sulit mencari berita spesifik | Pastikan filter/pencarian berita toleran huruf besar/kecil | 76 |
| 17. Goal-Gradient Effect | Sedang | `pengaduan-gangguan/+page.svelte` | Penomoran `01 / Persiapan`, `02 / Pelaporan`, `03 / Kanal resmi` jelas | Tidak ada indikator progres/estimasi waktu di awal | Pemohon tidak langsung tahu total langkah | Tambahkan ringkasan "3 Langkah Pelaporan" di header | 80 |
| 18. Zeigarnik Effect | N/A | Website informasi publik stateless | — | — | — | `N/A` (tidak ada form multi-step stateful di FE saat ini) | N/A |
| 19. Parkinson's Law | Tinggi | `QuickAccess`, `ServiceCard` `<details>` | Akses cepat memotong waktu ke pengaduan | Scroll beranda `9.588px` memperlama penemuan kontak di bawah | Pengguna harus scroll jauh untuk info bawah | Ringkas beranda & jaga `QuickAccess` tetap di fold awal | 72 |
| 20. Occam's Razor | Tinggi | `internal.css`, `OfficeMapFacade` | Halaman internal sangat bersih & bebas ornamen | `PageTransitionOverlay` terlalu kompleks untuk situs informasi | Overhead animasi tanpa nilai fungsional | Sederhanakan transisi halaman | 74 |
| 21. Pareto Principle | Tinggi | `QuickAccess`, `ServicesSection` | 4 layanan utama langsung terlihat di atas | Semua 7 section beranda diberi bobot visual hampir setara | Konten terpenting tidak langsung mendominasi | Prioritaskan tinggi & visibilitas layanan + pengaduan | 76 |
| 22. Cognitive Load Theory | Tinggi | `internal.css` (`65ch`), `ServiceCard` `<details>` | `measure 65ch` & `<details>` menjaga beban baca rendah | Kepadatan teks mikro 7–10px di beranda memaksa fokus ekstra | Lelah mata pada mobile | Terapkan minimum `14–16px` body & `12px` caption | 72 |
| 23. Progressive Disclosure | Tinggi | `ServiceCard` (`sm:hidden <details>`), `OfficeMapFacade`, `MegaMenu` | Implementasi sangat baik pada card layanan & facade peta | Kurang diterapkan pada panjang section beranda | Halaman beranda terlalu panjang | Terapkan accordion/tab ringkas untuk section sekunder | 82 |
| 24. Visibility of System Status | Tinggi | `AccessibilityPanel` (`aria-live`), `RiauMap` (`loading/ready/error`), `Navbar` active bar | Indikator aktif & status loading peta jelas | `SlaChart` memakai placeholder kurva tanpa status angka | Pengguna mengira grafik menunjukkan data riil | Beri label status data yang jelas atau tampilkan angka asli | 76 |
| 25. Error Prevention & Recovery | Tinggi | `+error.svelte`, `RiauMap` error fallback | Fallback error 404 & GeoJSON tersedia dengan tombol kembali | `UnderMaintenance` hanya menyediakan Beranda/Back tanpa link Layanan | Pengguna tersesat di 404 harus ke Beranda dulu | Tambahkan shortcut Layanan & Pengaduan di halaman 404 | 75 |

---

## 14. Nielsen Usability Heuristics

1. **Visibility of system status:** Baik (`AccessibilityPanel` live region, active nav underline `#E5A93C`/`#9E6910`), kecuali `SlaChart` yang bersifat ilustratif.
2. **Match between system & real world:** Baik pada istilah layanan Indonesia; perlu perbaikan pada copy 404 `"Menyelam"` dan nama teknis grafik.
3. **User control & freedom:** `MobileNav` & `AccessibilityPanel` menyediakan tombol tutup, namun `Escape` pada `MobileNav` perlu verifikasi ulang karena test mengembalikan `false` pada 300ms.
4. **Consistency & standards:** Terjadi dikotomi antara `internal.css` (16px editorial) dan komponen beranda (7–11px mikro).
5. **Error prevention:** Baik via facade peta & konfirmasi eksternal `(tab baru)`.
6. **Recognition rather than recall:** `MegaMenu` dengan ikon Lucide membantu pemindaian.
7. **Flexibility & efficiency of use:** `QuickAccess` dan skip link sangat membantu, namun transisi rute `1.0–1.2s` menghambat pengguna berulang.
8. **Aesthetic & minimalist design:** Bersih dari AI slop berat, namun teks terlalu kecil mengurangi keterbacaan.
9. **Help users recognize, diagnose, recover from errors:** Halaman 404 jelas, perlu nada lebih resmi dan tautan layanan langsung.
10. **Help & documentation:** Halaman `/layanan/pengaduan-gangguan` dan `/informasi-publik/ppid` terstruktur sangat baik.

---

## 15. Golden Ratio & Layout Composition

$\varphi = \frac{1 + \sqrt{5}}{2} \approx 1.618$ (rasio proporsional `61.8% : 38.2%` atau aproksimasi grid `5fr : 8fr` = `38.46% : 61.54%`).

| Area | Current Composition | Measured Ratio | Proposed Ratio | UX Benefit | Mobile Adaptation |
|---|---|---|---|---|---|
| `Hero.svelte` (`lg:`) | `grid-cols-[5fr_8fr]` + bottom `QuickAccess` | `38.5% : 61.5%` | Pertahankan `5fr : 8fr` (atau `8fr : 5fr` agar editorial dominan `61.8%`) | Memberi ruang baca headline lebih lapang | 1 kolom penuh; tinggi hero `auto` (`min-h-[520px]`) agar `QuickAccess` masuk fold `568px` |
| `About.svelte` (`lg:`) | `grid-cols-[5fr_8fr]` + visual `w-[63%]` | `38.5% : 61.5%` | `5fr : 8fr` (pertahankan) | Seimbang antara narasi & visual stasiun | 1 kolom; `territoryMetrics` ubah dari `grid-cols-3` menjadi `grid-cols-1 sm:grid-cols-3` |
| `MegaMenu.svelte` | `grid-cols-[5fr_8fr]` | `38.5% : 61.5%` | `5fr : 8fr` (pertahankan) | Kontras panel intro dan daftar tautan | Gunakan `MobileNav` accordion |
| `NewsCard.svelte` (`xl:`) | `grid-cols-[5fr_8fr]` | `38.5% : 61.5%` | `5fr : 8fr` (pertahankan) | Rasio thumbnail vs judul berita seimbang | Stack vertikal `16:9` di `<1280px` |
| `internal.css` `.split` | `grid-cols-[5fr_8fr]` (`>=1024px`) | `38.5% : 61.5%` | `5fr : 8fr` (pertahankan) | Ideal untuk judul section (kiri) & isi `65ch` (kanan) | Stack 1 kolom `<1024px` |
| **Typography Scale** | Beranda: `7px–100px`; Internal: `12px–52px` | Tidak seragam (`1:10+`) | **Desktop `1.250` (Major Third)** / **Mobile `1.200` (Minor Third)** dengan floor `12px` | Menjaga hierarki H1–Body tanpa teks mikro tak terbaca | `body: 16px`, `meta: 12–13px`, `h1: clamp(2rem, 5vw, 3.75rem)` |

```text
[BEFORE — Hero 320x568]                  [AFTER — Hero 320x568]
+------------------------------+         +------------------------------+
| Navbar (68px)                |         | Navbar (68px)                |
| Eyebrow (7px!)               |         | Eyebrow (12px)               |
| H1 Besar                     |         | H1 Proporsional (34px)       |
| Desc (11px)                  |         | Desc (14px)                  |
| CTA Button (10px)            |         | CTA Button (14px, h=44px)    |
| (Terpotong di 568px!)        |         | QuickAccess 2x2 (12px label) |
+------------------------------+         +------------------------------+
| QuickAccess (di bawah fold)  |         (Semua elemen inti masuk fold!)
```

---

## 16. Visual Design & Anti-Slop Evaluation

- **Penilaian Anti-Slop (`antislop-ui`):** Balmon Pekanbaru 2.0 **berhasil menghindari** jebakan AI slop paling umum: tidak ada gradient biru-ungu neon, tidak ada glassmorphism berlebihan di semua kartu, tidak ada emoji dekoratif di UI chrome, tidak ada fake terminal atau logo bar palsu, dan menggunakan palet resmi KOMDIGI (`#102F46`, `#006FB4`, `#C7942F`).
- **Pola yang Perlu Diperbaiki:**
  1. **Dead Navigation (`R-24`):** Tautan YouTube dan Facebook di `Footer.svelte` masih memakai `href="#"`.
  2. **Illustrative Chart (`R-17`, `C-5`):** `SlaChart.svelte` menampilkan kurva SVG tanpa nilai persentase per bulan.
  3. **Lucide Uniformity & Small Arrows:** Ikon konsisten memakai Lucide (baik untuk konsistensi), namun panah kecil pada `NewsCard` (`36x36px`) dan label `0.4375rem–0.5625rem` memberi kesan padat berlebihan.

---

## 17. Information Architecture

- **Struktur Menu Utama (6 Top-Level):** `Beranda` (`/`), `Profil` (`/profil` + 6 submenu anchor), `Layanan` (`/layanan` + 7 submenu), `Informasi Publik` (`/informasi-publik` + 5 submenu), `Publikasi` (`/publikasi` + 3 submenu termasuk `/edukasi`), `Kontak` (`/kontak`), ditambah CTA prioritas `Pengaduan` (`/layanan/pengaduan-gangguan`).
- **Catatan Arsitektur Penting:** Pada `vite.config.ts` (`placeholderRoutes`), sebagian besar sub-route pada `MegaMenu` (seperti `/profil/tentang`, `/layanan/perizinan`, `/informasi-publik/regulasi`) masih berupa anchor/placeholder yang diarahkan ke halaman induk atau 404 saat prerender. Perlu dipastikan setiap tautan aktif di `navigation.ts` mengarah ke halaman/anchor yang benar-benar ada (`R-24`).

---

## 18. Public User Journey Analysis

*(Catatan: Persona di bawah ini berstatus **Hypothesis** karena belum tersedia data riset pengguna lapangan).*

| Journey | Entry Point | Depth | Clarity | Friction / Dead End | Mobile vs Desktop |
|---|---|---|---|---|---|
| 1. Melaporkan gangguan frekuensi | CTA `Pengaduan` Navbar / `QuickAccess` | 1 klik | Tinggi (`#9B0010` kontras) | Di `320x568`, `QuickAccess` terdorong ke bawah fold; di `<1280px` CTA `Pengaduan` tersembunyi di dalam drawer `MobileNav` | Desktop lebih cepat 1 tap; mobile butuh buka drawer jika melewati Hero |
| 2. Mencari layanan perizinan/sertifikasi | `QuickAccess` / Menu `Layanan` | 1–2 klik | Baik (`ServiceCard` + `/layanan`) | Teks SLA & rincian di beranda terlalu kecil (`10px`) | Mobile terbantu oleh `<details>` |
| 3. Mengakses PPID & dokumen publik | Menu `Informasi Publik` | 1–2 klik | Sangat baik (`/informasi-publik/ppid`) | Kurang breadcrumb di beberapa sub-halaman | Seimbang |
| 4. Kontak & lokasi kantor | Menu `Kontak` / Section 7 Beranda | 1 klik | Tinggi (`OfficeMapFacade`, `tel:`, `wa.me`) | Di beranda berada di posisi terbawah (`~8.500px` scroll) | Mobile butuh scroll sangat panjang jika dari beranda |
| 5. Membaca berita & edukasi | Section 6–7 Beranda / Menu `Publikasi` | 1–2 klik | Baik (`/publikasi/berita/[slug]`) | Metadata `NewsCard` `9px` sulit dibaca | Seimbang |

---

## 19. Global Component Evaluation

- **`Navbar.svelte` & `MegaMenu.svelte`:** Transisi `heroMode` solid, namun `hidden xl:block` membuat layar `1024px–1279px` kehilangan desktop navbar. `MegaMenu` perlu minimum font `12px`.
- **`MobileNav.svelte`:** Drawer `bits-ui` rapi dan memakai `size-11` (`44px`) untuk tombol trigger dan close, tetapi CTA `Pengaduan` hanya ada di dalam drawer, subtitle `9px`, dan penutupan via `Escape` perlu dipastikan responsif.
- **`Footer.svelte`:** Visual banner `6.4:1` (`115.96 kB`) kuat, namun tautan `#` pada YouTube/Facebook harus diperbaiki atau disembunyikan jika belum tersedia, teks `8–10px` wajib dinaikkan ke `>=12px`, dan target link/ikon dinaikkan ke `>=44px`.
- **`AccessibilityPanel.svelte`:** Fitur unggulan (`100–130%` scale + High Contrast WCAG AAA + `aria-live`), hanya perlu memperbesar tombol close dari `size-9` (`36px`) menjadi `size-11` (`44px`).

---

## 20. Homepage Section Evaluation

| Section | ID | Height (`1440x900`) | Strengths | Key Issues |
|---|---|---|---|---|
| 01 Intro | `#hero` | `900 px` | Visual kuat, `QuickAccess` langsung tersedia, focal gradient menjaga kontras putih | Eyebrow `7px`, desc `11px`, CTA `10px`, `QuickAccess` `8–11px`; di `320x568` tinggi `643px` |
| 02 Role | `#about` | `2,003 px` | Golden Ratio `5fr:8fr`, foto stasiun terintegrasi halus | Tinggi total section `2,003 px` terlalu panjang; `territoryMetrics` `grid-cols-3` sempit di `320px` |
| 03 Services | `#services` | `1,539 px` | `ServiceCard` rapi, mobile memakai `<details>` | Badge/SLA `10px`; 5 layanan membuat grid tinggi |
| 04 Coverage | `#work-region` | `1,360 px` | `RiauMap` interaktif D3 (`111` paths) + `SpectrumCard` | Belum ada pemilih cepat daftar kabupaten/kota untuk layar sentuh/keyboard |
| 05 Performance | `#performance` | `1,060 px` | Ringkas menampilkan metrik LAKIP & informasi publik | `SlaChart` hanya kurva ilustratif tanpa nilai bulanan; `DistributionChart` tanpa persentase di legend |
| 06 Updates | `#organization-news` | `1,060 px` | Video profil YouTube + kartu berita `5fr:8fr` | Metadata `NewsCard` `9px`, ikon panah `36px` |
| 07 Connect | `#education-contact` | `1,092 px` | `OfficeMapFacade` hemat resource + 4 quick actions | `Education.svelte` eyebrow `8px`, copy `11px`, CTA `10px` |

---

## 21. Internal Page Evaluation

Halaman internal (`/profil`, `/layanan`, `/layanan/pengaduan-gangguan`, `/informasi-publik`, `/informasi-publik/ppid`, `/publikasi`, `/publikasi/berita`, `/publikasi/berita/[slug]`, `/edukasi`, `/kontak`) menggunakan `InternalPageTemplate.svelte` + `internal.css` yang **jauh lebih matang secara tipografi dan keterbacaan** (`1rem` / `16px` body, `1.75` line-height, `65ch` measure, `5fr:8fr` split, `min-h-11` pada tombol/link). Perbaikan utama yang dibutuhkan pada halaman internal:
1. Menambahkan **breadcrumb navigation** konsisten di semua halaman anak (saat ini baru terlihat di `/layanan/pengaduan-gangguan`).
2. Menambahkan atribut `width` & `height` eksplisit pada gambar artikel/edukasi (`9` unsized images di `/edukasi`, `1` di halaman lain).
3. Memperbaiki nada copy pada `+error.svelte` (`UnderMaintenance.svelte`).

---

## 22. Typography & Color System

- **Typography Diagnosis:** Terjadi dua standar yang bertabrakan: `internal.css` (`16px` body, `12px` eyebrow, `13px` meta) vs komponen beranda/shell (`7px–11px` via arbitrary rem `text-[0.4375rem]` s.d. `text-[0.6875rem]`).
- **Font Bundle Issue:** `@fontsource-variable/noto-sans` mengimpor seluruh subset (`devanagari` 99.23 kB, `cyrillic-ext` 70.68 kB, `latin-ext` 167.96 kB, `greek` 21.77 kB, `vietnamese` 14.45 kB) padahal website berbahasa Indonesia hanya membutuhkan `latin` (35.82 kB) dan `latin-ext` bila perlu.
- **Color Diagnosis:** Palet resmi `#102F46` (Navy), `#006FB4` (Blue), `#C7942F` (Gold), `#9B0010` (Alert Red) sudah kuat dan terjaga di `app.css`, termasuk varian High Contrast. Namun banyak hex hardcoded di komponen beranda/shell perlu dikonsolidasikan ke token semantik.

---

## 23. Iconography & Visual Assets

| Asset | Current Usage | Visual Quality | Aspect Ratio | Mobile Crop | Accessibility | Recommendation |
|---|---|---|---|---|---|---|
| `hero-desktop.webp` (80.64 kB) | Hero `>=768px` | Baik | Landscape | Diganti `hero-mobile.webp` | `aria-hidden="true"` | Pertahankan; tambahkan preload `<link rel="preload">` jika perlu untuk LCP |
| `hero-mobile.webp` (47.65 kB) | Hero `<768px` | Baik | Portrait/Crop | `object-cover object-center` | `aria-hidden="true"` | Beri dimensi `width`/`height` eksplisit; optimasi ukuran <35 kB untuk Mobile LCP |
| `peta-riau.webp` (463.23 kB) | Coverage fallback/visual | Tajam namun **terlalu besar** | Landscape | `object-cover` | Perlu `alt` deskriptif | Kompres ulang ke <100 kB atau gunakan SVG `RiauMap` sebagai visual utama |
| `footer-banner.webp` (115.96 kB) | Banner `Footer.svelte` | Baik | `6.4:1` | `object-contain` | `alt` lengkap | Beri `width`/`height` eksplisit & optimasi kompresi <60 kB |
| `services/*.webp` (35–82 kB) | `ServiceCard` | Baik | `MediaFrame` | `96x130px` mobile | `alt` dari label | Tambahkan `width`/`height` eksplisit |
| `Lucide Icons` (`1.52.0`) | `navigation-icons.ts`, cards | Konsisten | `1:1` | Baik | `aria-hidden="true"` | Pertahankan Lucide sebagai single icon library; hindari SVG manual duplikat (seperti di Footer jika tersedia) |

---

## 24. Motion & Microinteractions

- **Temuan Positif:** `app.css` mendefinisikan token `100ms`, `160ms`, `220ms`, `400ms` dan menghormati `prefers-reduced-motion: reduce`. Lenis smooth scroll hanya dimuat di desktop `>=1024px` dengan `prefers-reduced-motion: no-preference`.
- **Temuan Negatif:** `pageTransitionConfig` (`src/lib/motion/config.ts`) mengatur durasi total siklus `1.0–1.2 detik` (`coverDuration: 0.26` + `drawDuration: 0.42` + `echoGlowDuration: 0.18` + `undrawDuration: 0.36` + `revealDuration: 0.32`). Untuk navigasi halaman rutin pada website pelayanan publik, jeda >1 detik memperlambat pengguna dan melanggar Doherty Threshold (`<=400ms`) serta Motion Frequency Gate.
- **Rekomendasi:** Pangkas transisi rute menjadi cross-fade ringan `150–220ms` atau gunakan View Transitions API native tanpa blocking overlay 1.2 detik.

---

## 25. Accessibility Audit

| Finding | WCAG Criterion | Component | Evidence | Severity | Recommendation | Verification Method |
|---|---|---|---|---|---|---|
| Teks mikro `7px–11px` pada beranda & shell | 1.4.4 Resize Text / Readability | `Hero`, `QuickAccess`, `NewsCard`, `Footer`, `Education` | `text-[0.4375rem]` (7px), `0.5rem` (8px), `0.5625rem` (9px) | High | Tetapkan floor minimum `12px` (`0.75rem`) untuk caption/eyebrow dan `14–16px` untuk body | Computed style check + zoom 200% |
| Touch target `<44x44px` | 2.5.8 Target Size (Min) / Mobile Ergonomics | `Footer.svelte`, `AccessibilityPanel.svelte`, `NewsCard.svelte` | Playwright: Footer link `h=13px`, social `40x40px`, close button `36x36px` | High | Ubah ke `min-h-11 min-w-11` (`>=44x44px`) dengan jarak antar target `>=8px` | Playwright bounding box check |
| `MobileNav` tidak menutup dalam 300ms saat `Escape` | 2.1.2 No Keyboard Trap / 4.1.2 | `MobileNav.svelte` | Playwright test `mobileNavEscaped: false` | High | Pastikan `Dialog.Content` menerima fokus awal dan `Escape` langsung menutup drawer | Playwright keyboard `Escape` test |
| `23/26` gambar di `/` tanpa `width`/`height` | Best Practices / Visual Stability | `Hero`, `About`, `ServiceCard`, `NewsCard`, `Footer` | Playwright `unsizedImgs: 23` + Lighthouse `unsized-images` | Medium | Tambahkan atribut `width` & `height` eksplisit pada seluruh `<img>` | DOM attribute check + Lighthouse |
| `RiauMap` SVG interaktif perlu verifikasi fokus keyboard | 2.1.1 Keyboard | `RiauMap.svelte` | 111 SVG paths dinamis | Medium | Pastikan setiap kab/kota dapat dipilih via daftar/select/tombol keyboard | Manual keyboard tab test |

*Catatan Positif:* Skip link (`Lewati ke konten utama`), `AccessibilityPanel` (`100–130%` + High Contrast `data-high-contrast="true"` + `aria-live="polite"`), serta `OfficeMapFacade` sudah memenuhi praktik aksesibilitas yang kuat.

---

## 26. Performance-Oriented UI/UX Audit

- **Historical Lighthouse Baseline (`2026-10-01`, `http://localhost:4173/`):**
  - **Desktop:** Performance `99`, Accessibility `100`, Best Practices `73`, SEO `100` | LCP `0.8 s`, CLS `0`, TBT `10 ms`, FCP `0.5 s`, SI `0.9 s`.
  - **Mobile:** Performance `77`, Accessibility `100`, Best Practices `73`, SEO `100` | **LCP `5.2 s`** (melampaui batas baik `<= 2.5 s`), CLS `0`, TBT `160 ms`, FCP `2.0 s`, SI `2.5 s`.
  - **Best Practices (`73`):** Gagal pada `errors-in-console`, `third-party-cookies`, `unsized-images`, dan `inspector-issues`.
  - **Field Data:** `FIELD_DATA_NOT_AVAILABLE`.
- **Root Cause Bottleneck (dari hasil `vite build` aktual):**
  1. `peta-riau.webp` berukuran **463.23 kB** (sangat besar untuk satu gambar peta).
  2. `@fontsource-variable/noto-sans` membundel subset non-Latin (`devanagari` 99.23 kB, `cyrillic-ext` 70.68 kB, `latin-ext` 167.96 kB).
  3. `footer-banner.webp` (`115.96 kB`) dan `complaint.webp` (`82.24 kB`) masih dapat dikompresi lebih lanjut.
  4. `PageTransitionOverlay` dan `lenis` menambah bobot JS awal jika tidak di-defer sepenuhnya.

---

## 27. UI Copywriting Audit

| Component | Current Copy | Issue | Proposed Institutional Copy (Usulan) |
|---|---|---|---|
| `UnderMaintenance.svelte` (404) | `"Ups, Halamannya Masih Menyelam."` | Terlalu kasual/playful untuk situs kementerian | `"Halaman Belum Tersedia"` (dengan subteks informatif + tautan Layanan & Pengaduan) |
| `MegaMenu.svelte` | `"Buka informasi {child.label.toLowerCase()}"` | Repetitif di semua item menu | Deskripsi singkat spesifik per item atau hilangkan sub-label redundan |
| `SlaChart.svelte` | `"Ilustrasi visual kurva operasional. Nilai persentase masing-masing bulan belum tersedia..."` | Mengurangi kepercayaan publik pada halaman Kinerja | Tampilkan data real bulanan atau ringkasan angka capaian resmi LAKIP |
| `ServiceCard.svelte` | `"Lihat rincian layanan"` | Sudah baik dan jelas | Pertahankan |

---

## 28. UI/UX Quantitative Scorecards

### Weighted Overall Score Calculation

| Evaluation Category | Weight | Score (0–100) | Weighted Score | Confidence | Evidence Basis |
|---|---:|---:|---:|---|---|
| Visual Design & Aesthetic Maturity | 15% | 74.0 | 11.10 | HIGH | Source + Playwright 10 viewports |
| Mobile-First Experience | 20% | 66.0 | 13.20 | HIGH | Playwright `320px–430px` + source |
| Information Architecture & Navigation | 10% | 80.0 | 8.00 | HIGH | Route map + MegaMenu + MobileNav |
| Professional UI/UX Principles | 10% | 73.0 | 7.30 | HIGH | 25 Laws & Nielsen audit |
| Accessibility & Inclusive Design | 15% | 78.0 | 11.70 | HIGH | Source + Playwright + Lighthouse A11y |
| Layout, Typography & Golden Ratio | 10% | 72.0 | 7.20 | HIGH | Computed CSS + Golden Ratio measure |
| Design System & Consistency | 5% | 70.0 | 3.50 | HIGH | `app.css` vs arbitrary classes |
| Motion & Interaction | 5% | 71.0 | 3.55 | HIGH | `motion/config.ts` + interactive test |
| Performance-Oriented UX | 5% | 76.0 | 3.80 | MEDIUM | Build sizes + historical Lighthouse |
| Content Clarity & Public Service Usability | 5% | 78.0 | 3.90 | HIGH | Copywriting & user journey audit |
| **Total** | **100%** | — | **73.25** | **HIGH** | **Rounded: `73.3 / 100` (Good, improvement required)** |

### Summary Scorecards
- **Overall UI/UX Score:** `73.3 / 100` (Target post-redesign: `>= 88 / 100`)
- **Desktop UX Score:** `78.5 / 100`
- **Tablet UX Score:** `74.0 / 100`
- **Mobile UX Score:** `66.0 / 100`
- **Visual Maturity Score:** `74.0 / 100`
- **Design System Score:** `70.0 / 100`
- **Accessibility Evaluation Score:** `78.0 / 100`

### Individual Route & Homepage Section Scores
- `/` (Beranda): Desktop `75`, Mobile `63` (Scroll `9,588px`, micro-typography, LCP `5.2s`)
- `/profil`: Desktop `82`, Mobile `76`
- `/layanan`: Desktop `82`, Mobile `76`
- `/layanan/pengaduan-gangguan`: Desktop `86`, Mobile `82` (Terbaik secara kejelasan alur)
- `/informasi-publik` & `/informasi-publik/ppid`: Desktop `83`, Mobile `77`
- `/publikasi`, `/publikasi/berita`, `/publikasi/berita/[slug]`: Desktop `81`, Mobile `75`
- `/edukasi`: Desktop `79`, Mobile `72` (`9` unsized images, `8,427px` scroll)
- `/kontak`: Desktop `85`, Mobile `80`

---

## 29. Alternative Design Directions

| Criteria | Direction A — Modern Institutional | Direction B — Premium Editorial Government | Direction C — Minimal Digital Public Service |
|---|---|---|---|
| Institutional credibility | Tinggi | Tinggi | Tinggi |
| Visual maturity | Tinggi | Sangat Tinggi | Sedang |
| Mobile usability | Tinggi | Sedang-Tinggi | Sangat Tinggi |
| Accessibility | Tinggi | Tinggi | Sangat Tinggi |
| Performance | Tinggi | Sedang-Tinggi | Sangat Tinggi |
| Brand compatibility | Sangat Tinggi | Tinggi | Sedang |
| Information clarity | Tinggi | Tinggi | Sangat Tinggi |
| Implementation complexity | Rendah | Sedang | Rendah |
| Compatibility with existing frontend | Sangat Tinggi | Tinggi | Sedang |
| CMS compatibility | Sangat Tinggi | Sangat Tinggi | Sangat Tinggi |

---

## 30. Recommended Design Direction

**Pilihan Utama:** **Hybrid Evolutionary Redesign — Direction A (Modern Institutional) + Direction B (Premium Editorial Government)** dengan prinsip eksekusi mobile dari **Direction C**.

- **Filosofi Desain:** Mempertahankan karakter resmi KOMDIGI/Balmon Pekanbaru (`#102F46`, `#006FB4`, `#C7942F`) dan struktur `internal.css` yang sudah matang, lalu menyelaraskan beranda dan shell navigasi ke standar tipografi, proporsi Golden Ratio, dan ergonomi mobile-first yang sama.

---

## 31. Proposed Design System & Tokens

| Token Category | Existing Value | Problem | Proposed Value | Usage | Impact |
|---|---|---|---|---|---|
| **Body & Meta Type** | `0.4375rem`–`0.6875rem` di beranda | Di bawah batas nyaman baca (`<12px`) | `--text-caption: 0.75rem` (12px), `--text-sm: 0.875rem` (14px), `--text-base: 1rem` (16px) | Seluruh label, meta, eyebrow, body | Menghapus teks mikro tak terbaca |
| **Hardcoded Colors** | `#052F5A`, `#17344A`, `#4E6573`, `#E3EBF0` | Bypass CSS tokens | Konsolidasi ke `--color-primary-navy`, `--color-ink-secondary: #17344A`, `--color-border-subtle` | Komponen beranda & shell | Konsistensi tema & High Contrast |
| **Touch Target** | `size-9` (36px), `size-10` (40px), `h=13px` | Gagal target ergonomis `44px` | `--size-touch-min: 2.75rem` (`44px`) | Seluruh tombol, link footer, ikon aksi | Aksesibilitas & ergonomi mobile |
| **Page Transition** | `1.0–1.2s` siklus overlay | Melanggar Doherty Threshold | `--duration-route: 180ms` (cross-fade ringan) | `PageTransitionOverlay.svelte` | Navigasi terasa instan |
| **Section Spacing** | Seragam `80px` | Kurang ritme & terlalu tinggi di mobile | Mobile `py-10` (`40px`), Desktop `py-16` (`64px`) s.d. `py-20` (`80px`) | Beranda sections | Mengurangi panjang scroll ~25–30% |

---

## 32. Desktop Improvement Blueprint

1. **Navbar & Breakpoint Menengah (`1024px–1279px`):** Pertimbangkan mengaktifkan `Navbar` ringkas mulai `lg:` (`1024px`) atau menjaga `MobileNav` tetap cepat diakses dengan tombol `Pengaduan` terlihat di top bar.
2. **Komposisi Beranda:** Pertahankan `5fr : 8fr` pada `Hero`, `About`, dan `NewsCard`, namun batasi tinggi section `About` (`2,003px` -> `~1,300px`) dan `Services` (`1,539px` -> `~1,150px`) melalui spacing lebih padat dan kartu yang proporsional.
3. **Data Visualization:** Lengkapi `SlaChart` dengan nilai persentase per bulan atau ringkasan angka capaian resmi, dan tambahkan angka/persentase pada legend `DistributionChart`.

---

## 33. Mobile-First Improvement Blueprint

| Component | Current Mobile Behavior | Problem | Proposed Mobile-First Behavior | Desktop Adaptation |
|---|---|---|---|---|
| `Hero.svelte` | `min-h-svh` (`643px` di `320x568`), eyebrow `7px`, desc `11px` | Menekan `QuickAccess` ke bawah fold di `320px`; teks terlalu kecil | `min-h-fit` (`pt-6 pb-4`), eyebrow `12px`, H1 `clamp(2rem,8vw,3.25rem)`, desc `14px`, CTA `14px min-h-11` | `min-h-[calc(100svh-78px)]` dengan `5fr:8fr` |
| `QuickAccess.svelte` | Label `8.5px`, desc `8px` | Sulit dibaca tanpa zoom | Label `12px–13px` (`font-semibold`), sembunyikan desc di `<640px` agar tetap 2x2 ringkas | Tampilkan desc `12px` pada `xl:grid-cols-4` |
| `About.svelte` | `territoryMetrics` `grid-cols-3` | Kolom ~80px terlalu sempit di `320px` | `grid-cols-1 min-[420px]:grid-cols-3` atau `grid-cols-2` + full-width item ke-3 | `grid-cols-3` |
| `MobileNav.svelte` | CTA Pengaduan di dalam drawer; Escape perlu fix | Pengguna darurat gangguan harus buka drawer | Pertahankan trigger `44px`; tambahkan quick-icon/CTA Pengaduan di header mobile `<1280px` & pastikan Escape menutup drawer | `Navbar` penuh |
| `Footer.svelte` | Nav `9px`, `h=13px`; social `40px`; link `#` | Sulit disentuh & ada link mati | Nav `min-h-11` (`12–13px`), social `size-11` (`44px`), hapus link `#` | Layout horizontal `max-w-[1440px]` |

---

## 34. Page-by-Page Improvement Recommendations

*(Ringkasan terstruktur untuk seluruh 11 route aktif; seluruh rekomendasi menjaga `UI_ONLY` / kompatibilitas CMS).*

### Page: Beranda (`/`)
- **Purpose & User:** Pintu utama masyarakat umum, pemohon layanan, dan pelapor gangguan.
- **Current Score:** Desktop `75` | Mobile `63` | Confidence: `HIGH`.
- **Strengths:** Visual hero kuat, `QuickAccess`, `RiauMap` D3 interaktif, `OfficeMapFacade`.
- **Problems & Law Violations:** Micro-typography `7–11px` (Prägnanz, Cognitive Load), scroll `9.588px` mobile (Parkinson's Law), `SlaChart` tanpa angka (Visibility of System Status).
- **Desktop & Mobile Improvement:** Naikkan floor tipografi ke `>=12px`, rapikan tinggi section (`~6.500px`), ubah `territoryMetrics` mobile, tambahkan `width`/`height` pada `23` `<img>`, dan kompres `peta-riau.webp` (`463 kB` -> `<100 kB`).
- **Preserve:** Palet KOMDIGI, `5fr:8fr` split, `QuickAccess`, `RiauMap`, `OfficeMapFacade`.
- **Acceptance Criteria:** `0` teks `<12px`, Mobile LCP `<=2.5s`, `0` unsized images, `0` horizontal overflow.

### Page: Profil (`/profil`)
- **Purpose & User:** Informasi kelembagaan, visi-misi, tugas fungsi, struktur, wilayah kerja.
- **Current Score:** Desktop `82` | Mobile `76` | Confidence: `HIGH`.
- **Improvement:** Gunakan `internal.css` (sudah baik); tambahkan `width`/`height` pada gambar profil dan anchor jump links yang lebih kontras di mobile.

### Page: Layanan (`/layanan`) & Pengaduan Gangguan (`/layanan/pengaduan-gangguan`)
- **Purpose & User:** Pemohon izin/sertifikasi dan pelapor gangguan spektrum.
- **Current Score:** `/layanan` Desktop `82`, Mobile `76`; `/layanan/pengaduan-gangguan` Desktop `86`, Mobile `82`.
- **Improvement:** Tambahkan breadcrumb pada `/layanan`, serta ringkasan "3 Langkah Pelaporan" di header `/layanan/pengaduan-gangguan` (Goal-Gradient Effect).

### Page: Informasi Publik (`/informasi-publik`) & PPID (`/informasi-publik/ppid`)
- **Purpose & User:** Pemohon informasi publik, regulasi, SOP, laporan.
- **Current Score:** Desktop `83` | Mobile `77`.
- **Improvement:** Tambahkan breadcrumb pada `/informasi-publik` dan pastikan ikon/indikator status dokumen eksternal konsisten (`>=44px` tap target).

### Page: Publikasi (`/publikasi`), Berita (`/publikasi/berita`), Detail Berita (`/publikasi/berita/[slug]`)
- **Purpose & User:** Pembaca berita kegiatan & pengumuman resmi.
- **Current Score:** Desktop `81` | Mobile `75`.
- **Improvement:** Naikkan metadata kartu berita dari `9px` ke `12px`, perbesar tombol panah kartu ke `44px`, tambahkan `width`/`height` gambar, dan pastikan halaman detail berita memiliki breadcrumb `Publikasi > Berita`.

### Page: Edukasi (`/edukasi`)
- **Purpose & User:** Pelajar, mahasiswa, dan masyarakat umum.
- **Current Score:** Desktop `79` | Mobile `72`.
- **Improvement:** Tambahkan `width`/`height` pada `9` gambar edukasi yang belum berukuran, serta ringkas kepadatan vertikal (`8,427px` -> `<6,000px`) dengan tab/accordion topik spektrum.

### Page: Kontak (`/kontak`)
- **Purpose & User:** Masyarakat yang ingin menghubungi atau mengunjungi kantor.
- **Current Score:** Desktop `85` | Mobile `80`.
- **Improvement:** Pertahankan struktur `OfficeMapFacade` & `dl` kontak; pastikan tombol salin/klik telepon & WhatsApp memiliki jarak `>=8px` dan `width`/`height` pada asset banner.

---

## 35. API Contract & CMS Compatibility

| Recommendation | UI Files | Data Layer Impact | API Impact | CMS Impact | Risk | Mitigation |
|---|---|---|---|---|---|---|
| Naikkan floor tipografi & token warna | `app.css`, `Hero`, `QuickAccess`, `Footer`, `NewsCard`, `Education` | None (`UI_ONLY`) | None | None | Rendah | Uji visual 10 viewport |
| Tambah `width`/`height` & kompres gambar | `Hero`, `About`, `Footer`, `MediaFrame`, `assets/` | None (`UI_ONLY`) | None | None | Rendah | Pertahankan key `asset-registry.ts` |
| Hapus link `#` mati di `Footer.svelte` | `Footer.svelte` | `UI_AND_PRESENTATION_ADAPTER` | None | Opsional via `contacts` CMS | Rendah | Gunakan data `contacts` jika URL tersedia |
| Pangkas durasi `pageTransitionConfig` | `src/lib/motion/config.ts` | None (`UI_ONLY`) | None | None | Rendah | Verifikasi `page-transition.test.ts` |
| Perbaiki nilai numerik `SlaChart` & `DistributionChart` | `SlaChart.svelte`, `DistributionChart.svelte` | `DATA_CONTRACT_CHANGE_REQUIRED` (jika butuh series bulanan baru di CMS) | Minor (opsional) | Field chart di `performance` | Sedang | Gunakan angka total/persentase yang sudah ada di DTO lebih dulu |

---

## 36. Prioritized Findings

| Finding ID | Severity | Route | Component | Viewport | Evidence | UX Principle | Problem | User Impact | Recommendation | Effort | Risk | Acceptance Criteria |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `UX-001` | **HIGH** | `/`, Global | `Hero`, `QuickAccess`, `NewsCard`, `Footer`, `Education`, `MegaMenu` | Mobile–Desktop | `text-[0.4375rem]` (7px)–`0.6875rem` (11px) | Cognitive Load, Prägnanz | Teks mikro di bawah 12px di beranda & shell | Sulit dibaca, terutama di layar ponsel | Naikkan floor ke `12px` meta / `14–16px` body | Medium | Low | 0 teks `<12px` di computed styles |
| `UX-002` | **HIGH** | `/`, `/edukasi` | `Hero`, `peta-riau.webp`, `<img>` | Mobile | Lighthouse Mobile LCP `5.2s`; `peta-riau.webp` `463.23 kB`; `23` unsized imgs | Performance UX | Asset peta raksasa & `<img>` tanpa `width`/`height` | Loading lambat di jaringan seluler | Kompres `peta-riau.webp` <100 kB; tambah `width`/`height` semua `<img>` | Low | Low | Mobile LCP `<=2.5s`, `0` unsized images |
| `UX-003` | **HIGH** | Global | `PageTransitionOverlay`, `motion/config.ts` | All | `pageTransitionConfig` siklus `1.0–1.2s` | Doherty Threshold | Transisi rute memblokir layar >1 detik | Navigasi terasa lambat | Turunkan durasi ke `150–220ms` cross-fade | Low | Low | Transisi rute selesai `<250ms` |
| `UX-004` | **HIGH** | `/` | `Hero`, `About`, `ServicesSection` | `320x568`–`430x932` | Scroll `/` `9,588–9,724px`; Hero `320x568` `643px` | Parkinson's Law, Mobile-First | Halaman beranda terlalu panjang & Hero melampaui `568px` | `QuickAccess` tergeser ke bawah fold di `320px` | Gunakan tinggi hero adaptif & padatkan padding mobile | Medium | Medium | `QuickAccess` terlihat di fold `320x568`; scroll `/` `<6,800px` |
| `UX-005` | **HIGH** | Global | `Footer`, `AccessibilityPanel`, `NewsCard`, `MobileNav` | Mobile | Playwright: Footer `13px`, social `40px`, close `36px`; `mobileNavEscaped: false` | Fitts's Law, WCAG 2.1.2/2.5.8 | Target sentuh `<44px` & Escape pada drawer tidak menutup dalam 300ms | Salah ketuk & hambatan keyboard | Naikkan target `>=44x44px`; perbaiki focus/Escape `MobileNav` | Low | Low | 0 target `<44px` pada kontrol utama; Escape passes |
| `UX-006` | **MEDIUM** | Global | `Footer.svelte` | All | `href: '#'` pada YouTube & Facebook | Jakob's Law, Antislop R-24 | Tautan sosial mati | Pengguna klik namun tidak menuju kanal resmi | Isi URL resmi atau sembunyikan ikon tanpa URL | Low | Low | 0 tautan `href="#"` |
| `UX-007` | **MEDIUM** | `/` | `SlaChart`, `DistributionChart` | All | Kurva ilustratif tanpa nilai; legend tanpa angka | Visibility of System Status | Grafik kinerja tidak menampilkan angka persentase spesifik | Informasi kinerja kurang presisi | Tampilkan nilai numerik pada legend/chart | Medium | Low | Setiap segmen grafik memiliki label nilai |
| `UX-008` | **MEDIUM** | `/`, Global | `app.css` vs komponen | All | Hex hardcoded `#052F5A`, `#17344A`, `#E3EBF0` | Law of Similarity | Bypass token CSS | Sulit maintenance & inkonsistensi High Contrast | Migrasikan hex berulang ke CSS custom properties | Medium | Low | Semua warna utama merujuk token `app.css` |
| `UX-009` | **MEDIUM** | `/` | `About.svelte` | `320x568`–`375x812` | `grid-cols-3` di `territoryMetrics` | Mobile-First Layout | 3 kolom sempit (~80px) di `320px` | Teks metrik terpotong/rapat | Ubah ke `grid-cols-1 min-[420px]:grid-cols-3` | Low | Low | Metrik terbaca lega di `320px` |
| `UX-010` | **MEDIUM** | 404, Global | `UnderMaintenance`, `MobileNav` | All | `"Ups, Halamannya Masih Menyelam."`, `0.5625rem` | Peak-End Rule, Institutional Tone | Nada 404 terlalu kasual & subtitle 9px | Mengurangi wibawa instansi | Ganti copy 404 formal + tautan layanan; naikkan font | Low | Low | Copy formal disetujui; font `>=12px` |
| `UX-011` | **MEDIUM** | Global | `+layout.svelte` (`@fontsource-variable/noto-sans`) | All | Build: subset `devanagari` 99 kB, `cyrillic-ext` 71 kB | Performance UX | Bundel font memuat subset bahasa tidak terpakai | Menambah ukuran aset statis | Impor subset `latin` saja jika memadai | Low | Low | Subset non-Latin tidak dimuat |
| `UX-012` | **LOW** | Internal routes | Sub-pages (`layanan`, `publikasi`, `edukasi`, `profil`) | All | Hanya `/layanan/pengaduan-gangguan` punya breadcrumb | Information Architecture | Navigasi jejak halaman belum merata | Kurang orientasi posisi di halaman dalam | Tambahkan breadcrumb ringan konsisten | Low | Low | Semua halaman level-2+ memiliki breadcrumb |
| `UX-013` | **LOW** | Global | `+layout.svelte` (`Navbar` + `MobileNav`) | All | Kedua header selalu di-mount di DOM | Implementation Integrity | Duplikasi locator & DOM tersembunyi | Minor DOM overhead | Pertahankan atau gunakan media-matched render hati-hati | Low | Medium | Tidak ada konflik aksesibilitas/locator |
| `UX-014` | **LOW** | `/` | Lighthouse Best Practices (`73`) | All | `unsized-images`, console/cookie issues | Performance & Quality | Skor Best Practices tertahan di `73` | Sinyal kualitas teknis kurang optimal | Perbaiki unsized images & audit third-party embed | Low | Low | Lighthouse Best Practices `>= 90` |
| `UX-015` | **OPPORTUNITY** | Global | Typography tokens | All | — | Consistency | Penyatuan skala `Major Third` (Desktop) & `Minor Third` (Mobile) | Hierarki visual lebih elegan | Definisikan scale CSS tokens | Medium | Low | Konsistensi beranda & internal |
| `UX-016` | **OPPORTUNITY** | `/` | Homepage sections | Mobile | — | Progressive Disclosure | Pemadatan section beranda menjadi `<6,500px` | Mengurangi kelelahan scroll | Terapkan tab/accordion ringkas di mobile | Medium | Medium | Scroll mobile turun >=25% |
| `UX-017` | **OPPORTUNITY** | `/` | `RiauMap`, `SlaChart` | All | — | Inclusive Design | Tambah pemilih daftar wilayah & tabel data alternatif | Memudahkan screen reader & pengguna sentuh | Tambah `<select>`/`listbox` pendamping peta | Medium | Low | 12 kab/kota dapat dipilih via keyboard |
| `UX-018` | **OPPORTUNITY** | Global | Design System | All | — | Visual Maturity | Dokumentasikan `DESIGN.md` resmi Balmon 2.0 | Panduan tunggal untuk dev & AI agent | Formalisasi token pasca `UX-M2` | Low | Low | Token terdokumentasi |

---

## 37. Improvement Backlog

- **P0 (Critical Usability & Accessibility):** `UX-001` (Floor tipografi `>=12px`), `UX-005` (Touch targets `>=44px` & `MobileNav` Escape).
- **P1 (High-Impact Mobile & Visual/Perf):** `UX-002` (Kompres `peta-riau.webp` + `width`/`height` gambar), `UX-003` (Pangkas page transition `<250ms`), `UX-004` (Optimasi tinggi Hero `320px` & scroll beranda), `UX-009` (`territoryMetrics` responsive).
- **P2 (Design System & Consistency):** `UX-006` (Link `#` Footer), `UX-007` (Angka pada chart), `UX-008` (Tokenisasi hex), `UX-010` (Copy 404 formal), `UX-011` (Subset font Latin).
- **P3 (Polish & Opportunities):** `UX-012`–`UX-018` (Breadcrumb merata, Best Practices `>=90`, pemilih wilayah keyboard, pemadatan section).
- **Quick Wins (`<=1–2 hari`):** `UX-002` (unsized images + kompres `peta-riau.webp`), `UX-003` (`motion/config.ts`), `UX-005` (target `44px` & Escape), `UX-006` (Footer `#`), `UX-010` (copy 404).

---

## 38. Redesign Implementation Roadmap

| Milestone | Focus | Priority | Finding IDs | Exit Gate |
|---|---|---|---|---|
| **UX-M2** | Design System Foundation (Mobile-first tokens, typography floor `>=12px`, tokenisasi warna) | P0 | `UX-001`, `UX-008`, `UX-015`, `UX-018` | `pnpm run check`, token terpasang, 0 teks `<12px` |
| **UX-M3** | Global Shell & Navigation (`Navbar`, `MobileNav` Escape, `Footer` 44px & no `#`, `AccessibilityPanel` 44px) | P0 | `UX-005`, `UX-006`, `UX-010`, `UX-013` | Keyboard Escape & target `>=44px` lulus Playwright |
| **UX-M4** | Homepage Visual Improvement (Hero fold `320px`, `QuickAccess`, `About` metrics, `SlaChart`/`DistributionChart`) | P1 | `UX-004`, `UX-007`, `UX-009`, `UX-016` | Scroll mobile `<6,800px`, `QuickAccess` masuk fold `320x568` |
| **UX-M5** | Internal Pages Improvement (Breadcrumb merata, layout consistency) | P2 | `UX-012` | Seluruh 11 route konsisten & lulus `architecture.test.ts` |
| **UX-M6** | Mobile-First Responsive Refinement Gate (`320px–1024px` verification) | P1 | `UX-004`, `UX-009` | `0` overflow, `0` clipping di 10 viewport |
| **UX-M7** | Iconography & Visual Asset Optimization (`peta-riau.webp` <100kB, `width`/`height` semua `<img>`) | P1 | `UX-002`, `UX-014` | `0` unsized images |
| **UX-M8** | Motion & Microinteractions (`PageTransitionOverlay` <250ms) | P1 | `UX-003` | `page-transition.test.ts` lulus & navigasi `<250ms` |
| **UX-M9** | Accessibility Hardening (WCAG 2.2 AA audit & keyboard `RiauMap`) | P0 | `UX-005`, `UX-017` | Keyboard & screen-reader check lulus |
| **UX-M10** | Performance Optimization (Mobile LCP `<=2.5s`, font subsetting, Lighthouse BP `>=90`) | P1 | `UX-002`, `UX-011`, `UX-014` | Lighthouse Mobile Perf `>=90`, LCP `<=2.5s` |
| **UX-M11** | Visual Regression & Functional Testing (Playwright E2E + Vitest) | P1 | All | `pnpm run test:unit`, `test:e2e`, `validate.js` 100% pass |
| **UX-M12** | Final UI/UX Acceptance Gate | P2 | All | Sign-off stakeholder & production readiness |

---

## 39. Acceptance Criteria & Test Strategy

- **Automated Gates:** `pnpm run check`, `pnpm run lint`, `pnpm run test:unit -- --run`, `node scripts/data/validate.js`, `pnpm run build`.
- **Browser & Visual Gates:** Playwright pada `320x568`, `375x812`, `768x1024`, `1024x768`, `1440x900` memverifikasi `overflowX === 0`, `brokenImgs === 0`, `unsizedImgs === 0`, minimum font-size `>= 12px`, minimum touch target `>= 44x44px`, dan penutupan `MobileNav` via `Escape`.
- **Performance Gate:** Lighthouse Mobile LCP `<= 2.5 s`, CLS `<= 0.1`, Best Practices `>= 90`.

---

## 40. Risks, Limitations & Open Decisions

- **Limitations:**
  1. Playwright hanya menguji **Chromium** (`firefox` dan `webkit` executable tidak terpasang pada host).
  2. Data Lighthouse berasal dari laporan historis (`2026-10-01`) dan ukuran aset terukur dari `vite build` (`2026-12-02`); `FIELD_DATA_NOT_AVAILABLE`.
  3. Persona pengguna berstatus *hypothesis* tanpa riset pengguna langsung.
- **Open Decisions (Memerlukan Persetujuan Stakeholder):**
  1. Persetujuan perubahan copy halaman 404 dari `"Ups, Halamannya Masih Menyelam."` menjadi bahasa resmi kementerian.
  2. Ketersediaan URL resmi YouTube dan Facebook Balmon Pekanbaru untuk `Footer.svelte` (atau penghapusan ikon yang belum aktif).
  3. Persetujuan penyediaan seri data bulanan aktual pada `SlaChart` (melibatkan penyesuaian kontrak `performance` jika diperlukan).

---

## 41. Final Audit Status & Recommendation

- **Final Status:** `UIUX_AUDIT_CONDITIONALLY_COMPLETE` (seluruh 11 route aktif, 70 file `.svelte`, 10 viewport, 25 prinsip UI/UX, Golden Ratio, aksesibilitas, dan kompatibilitas API Contract telah diaudit secara aktual; status *conditional* karena browser `firefox`/`webkit` tidak tersedia dan Lighthouse mengacu pada baseline historis + verifikasi build aktual).
- **Rekomendasi Akhir:** Segera eksekusi **UX-M2** dan **UX-M3** sebagai fondasi perbaikan tipografi minimum `>=12px`, touch target `>=44px`, perbaikan `Escape` pada `MobileNav`, kompresi `peta-riau.webp`, serta pemangkasan `pageTransitionConfig` ke `<250ms`.
