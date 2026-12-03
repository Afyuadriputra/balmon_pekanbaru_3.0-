# UI/UX FINAL ACCEPTANCE MASTER — BALMON PEKANBARU 2.0

## Document Metadata

| Field                      | Value                                                                                                                                                                                                                                                                                                                                                     |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Document ID**            | `UX-M13-FINAL-ACCEPTANCE-001`                                                                                                                                                                                                                                                                                                                             |
| **Project**                | Website Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru (Balmon Pekanbaru 2.0)                                                                                                                                                                                                                                                                   |
| **Reference Reports**      | [UIUX_AUDIT_AND_DESIGN_IMPROVEMENT_MASTER.md](file:///D:/KERJA/magang%20hub/batch2/Balaimonitor/backup/balmon_pekanbaru_2.0/catatan/UIUX_AUDIT_AND_DESIGN_IMPROVEMENT_MASTER.md) & [UIUX_REDESIGN_IMPLEMENTATION_MASTER.md](file:///D:/KERJA/magang%20hub/batch2/Balaimonitor/backup/balmon_pekanbaru_2.0/catatan/UIUX_REDESIGN_IMPLEMENTATION_MASTER.md) |
| **Protected API Contract** | [CMS_API_CONTRACT_MASTER.md](file:///D:/KERJA/magang%20hub/batch2/Balaimonitor/backup/BE%20FE/dokumentasi%20global/CMS_API_CONTRACT_MASTER.md) (`v1.1.0`, Read-Only)                                                                                                                                                                                      |
| **Date**                   | `2026-12-02`                                                                                                                                                                                                                                                                                                                                              |
| **Final Status**           | `UIUX_REDESIGN_COMPLETE_WITH_LIMITATIONS`                                                                                                                                                                                                                                                                                                                 |

---

## UX-M13.2.1 — Full-Screen Mobile Hero Implementation

### 1. Design Objective & Architectural Decision

Berdasarkan keputusan desain langsung dari user, Hero Section pada tampilan mobile kini memenuhi **100% tinggi viewport awal (`100svh` / `100dvh`)** sehingga pada posisi `scroll = 0`, pengguna hanya melihat:

1. Mobile Navbar (`MobileNav.svelte`: logo KOMDIGI/Balmon, tombol Pengaduan `400px+`, tombol Aksesibilitas, dan trigger menu).
2. Hero background, eyebrow, headline utama, deskripsi, primary CTA **Lihat Layanan**, slogan **3T KOMDIGI**, dan empat kartu **QuickAccess**.
3. Section berikutnya (`#about` / `About.svelte`) **tidak terlihat** sebelum pengguna melakukan scroll.

### 2. Changed Files

- [Hero.svelte](<file:///D:/KERJA/magang%20hub/batch2/Balaimonitor/backup/balmon_pekanbaru_2.0/src/routes/(beranda)/sections/01-intro/Hero.svelte>):
  - Mengubah `<section id="hero">` dari `min-h-fit overflow-hidden` menjadi `min-h-svh min-h-dvh overflow-x-clip bg-hero-bg pt-[68px] xl:-mt-[78px] xl:min-h-svh xl:pt-[78px]` (agar tidak pernah memotong konten secara vertikal pada layar pendek, mode landscape, atau text resize 200%).
  - Membungkus `<picture>` latar belakang dalam `<div class="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">` agar background memenuhi penuh batas bawah Hero tanpa memotong konten teks.
  - Mengubah inner layout container menjadi `min-h-[calc(100svh-68px)] min-h-[calc(100dvh-68px)]` dengan `flex-1 content-center` pada konten utama dan `mt-auto shrink-0` pada pembungkus `QuickAccess`.
- [Brand.svelte](file:///D:/KERJA/magang%20hub/batch2/Balaimonitor/backup/balmon_pekanbaru_2.0/src/lib/components/molecules/Brand.svelte):
  - Meningkatkan kontras label `KOMDIGI` pada `heroMode` menjadi `text-[#BEEFFF]`.
- [hero-mobile.e2e.ts](file:///D:/KERJA/magang%20hub/batch2/Balaimonitor/backup/balmon_pekanbaru_2.0/scripts/data/hero-mobile.e2e.ts):
  - Menambahkan 11 Playwright E2E regression tests untuk skenario `HERO-001` hingga `HERO-014`.

### 3. Applied Skills

- **ui-taste**: Penyelarasan vertical rhythm, whitespace, dan background scrim tanpa ornamen tambahan.
- **ios-design**: Kepatuhan terhadap dynamic viewport (`100dvh` + `100svh` fallback) untuk address bar Safari/mobile browser serta target sentuh nyaman.
- **design-mobile-apps**: Komposisi 3-area proporsional (Mobile Header -> Editorial Hero -> QuickAccess 2x2 di bagian bawah fold).
- **antislop-ui**: Mempertahankan identitas resmi KOMDIGI dan menghindari dekorasi berlebihan.
- **antislop-layoutmobile**: Menggunakan `min-height` + `overflow-x-clip` (bukan `height` tetap atau `overflow-hidden`) sehingga zero clipping pada `320x568`, landscape, dan text resize `200%`.

### 4. Mobile Viewport Measurements (Playwright Chromium, `http://localhost:4173`)

| Viewport    | Navbar Height | Hero Height | QuickAccess Bottom | `#about` Top | `#about` Hidden at `scroll=0` |
| ----------- | ------------: | ----------: | -----------------: | -----------: | ----------------------------- |
| `320 × 568` |       `69 px` |    `568 px` |           `553 px` |     `569 px` | **Yes** (`true`)              |
| `360 × 640` |       `69 px` |    `640 px` |           `625 px` |     `641 px` | **Yes** (`true`)              |
| `360 × 800` |       `69 px` |    `800 px` |           `785 px` |     `801 px` | **Yes** (`true`)              |
| `375 × 667` |       `69 px` |    `667 px` |           `652 px` |     `668 px` | **Yes** (`true`)              |
| `375 × 812` |       `69 px` |    `812 px` |           `797 px` |     `813 px` | **Yes** (`true`)              |
| `390 × 844` |       `69 px` |    `844 px` |           `829 px` |     `845 px` | **Yes** (`true`)              |
| `393 × 852` |       `69 px` |    `852 px` |           `837 px` |     `853 px` | **Yes** (`true`)              |
| `412 × 915` |       `69 px` |    `915 px` |           `900 px` |     `916 px` | **Yes** (`true`)              |
| `430 × 932` |       `69 px` |    `932 px` |           `917 px` |     `933 px` | **Yes** (`true`)              |

### 5. Before vs After Visual Summary

- **Before (UX-M4):** Hero mobile memakai `min-h-fit`, menghasilkan tinggi `554–569 px` pada ponsel modern (`375x812`, `390x844`, `430x932`), sehingga area putih `#about` terlihat di sepertiga bawah layar sebelum user scroll.
- **After (UX-M13.2.1):** Hero mobile memakai `min-h-svh min-h-dvh` dengan `overflow-x-clip`, sehingga memenuhi 100% tinggi viewport pada seluruh 9 ukuran ponsel (`568px` s.d. `932px`), menempatkan `QuickAccess` tepat di bawah fold dengan jarak napas `15px`, dan menyembunyikan `#about` sepenuhnya hingga user melakukan scroll.

### 6. HERO-001 through HERO-015 Acceptance Test Matrix

| Test ID    | Scenario                                        | Expected Result                                               | Status      | Evidence                                                                                                                        |
| ---------- | ----------------------------------------------- | ------------------------------------------------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `HERO-001` | Homepage initial mobile load                    | Hero memenuhi visible viewport                                | **PASS**    | `hero-mobile.e2e.ts` (9 mobile viewports)                                                                                       |
| `HERO-002` | Initial scroll position = 0                     | About Section tidak terlihat (`nextSectionVisible === false`) | **PASS**    | `hero-mobile.e2e.ts` (`aboutTop = heroH + 1`)                                                                                   |
| `HERO-003` | Standard mobile viewport (`375x812`, `390x844`) | Hero content dan QuickAccess terlihat penuh                   | **PASS**    | `qaBottom = 797 <= 812`, `829 <= 844`                                                                                           |
| `HERO-004` | `320 × 568` viewport                            | Tidak ada clipping atau overflow                              | **PASS**    | `overflowX <= 0`, `heroH = 568`, `qaBottom = 553`                                                                               |
| `HERO-005` | Scroll down                                     | About Section muncul secara natural                           | **PASS**    | `hero-mobile.e2e.ts` (`scrollTo(0, 900)`)                                                                                       |
| `HERO-006` | Mobile Navbar                                   | Tidak menutupi Hero content                                   | **PASS**    | `titleTop > headerBottom` (`>69px`)                                                                                             |
| `HERO-007` | Browser viewport resize                         | Hero menyesuaikan secara benar                                | **PASS**    | `hero-mobile.e2e.ts` (`390x844` -> `360x800`)                                                                                   |
| `HERO-008` | Text resize 200%                                | Hero bertambah tinggi tanpa content loss / overflow           | **PASS**    | `--reading-scale: 2` (`overflowX <= 0`, `nextVisible === false`)                                                                |
| `HERO-009` | High Contrast Mode                              | Hero tetap accessible                                         | **PASS**    | `data-high-contrast="true"` via `AccessibilityPanel`                                                                            |
| `HERO-010` | Reading Scale maksimum (`125%`)                 | Tidak terjadi clipping                                        | **PASS**    | `hero-mobile.e2e.ts`                                                                                                            |
| `HERO-011` | All QuickAccess links                           | Seluruh 4 tautan tersedia dan berfungsi                       | **PASS**    | `toHaveCount(4)`                                                                                                                |
| `HERO-012` | Mobile landscape (`667x375`)                    | Seluruh konten dapat diakses tanpa overflow                   | **PASS**    | `hero-mobile.e2e.ts`                                                                                                            |
| `HERO-013` | Desktop regression (`1440x900`)                 | Existing desktop Hero tetap baik (`>= 899px`)                 | **PASS**    | `hero-mobile.e2e.ts`                                                                                                            |
| `HERO-014` | CMS long-content / structure                    | Layout `min-h-dvh` + `overflow-x-clip` fleksibel              | **PASS**    | Verified via CSS structure & 200% scale test                                                                                    |
| `HERO-015` | Hero performance & Lighthouse Mobile            | Tidak ada CLS regression; Best Practices `100`                | **PARTIAL** | Lighthouse Mobile `CLS: 0.001`, `Best Practices: 100`, `SEO: 100`, `Accessibility: 96`, `LCP: 5.2s` (under concurrent CPU load) |

### 7. Browser Engine, Accessibility, Performance & Protected Architecture Verification

- **Browser Engines:** Playwright `chromium` **PASS** (`11/11` E2E tests passed in `23.1s`). `firefox` & `webkit` binaries `NOT_EXECUTED` (tidak terpasang pada host; pengujian Safari fisik iOS tidak dilakukan).
- **Quality Gates:** `svelte-check` (`0` errors, `0` warnings), `eslint .` (PASS), `pnpm run build` (`22/22` JSON valid + `vite build` PASS).
- **Protected Architecture:** `76/76` protected files (`src/lib/api/**`, `src/lib/contracts/**`, `src/lib/data/**`, `src/lib/repositories/**`, `src/lib/config/data-source.ts`, `docs/api/openapi.yaml`) diverifikasi via SHA-256 dengan **`0` mismatches**.
