# M4 — Professional UI/UX & Accessibility Audit Report
**Project:** Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru (`balmon_pekanbaru_2.0` / Balmon Pekanbaru 3.0)  
**Target Survey:** Survei Evaluasi Website Balmon Pekanbaru (`https://forms.gle/W1W1y2ZeedUiJ5gN9`, 22 pertanyaan, 6 bagian, 4–6 menit, tanpa identitas wajib)  
**Date:** 2026-12-16  

---

## 1. Executive Summary
Audit UI/UX dan aksesibilitas menyeluruh telah dilakukan terhadap website resmi Balmon Pekanbaru menggunakan inspeksi browser Playwright pada 11 viewport (320 px hingga 1920 px, termasuk titik batas 1279 px / 1280 px), 8 rute utama/internal, serta mode aksesibilitas (High Contrast Mode, Text Scaling hingga 150%, dan `prefers-reduced-motion`). Website existing telah memiliki fondasi design system yang solid (`DESIGN.md`, `src/app.css`, `Noto Sans Variable`, kontras tinggi WCAG AA/AAA, dan target sentuh `>= 44 × 44 CSS px`) serta memprioritaskan kanal pengaduan gangguan frekuensi (`ComplaintCTA` merah `#9B0010`).

---

## 2. Environment & Repository Verification
- **Workspace:** `D:\KERJA\magang hub\batch2\Balaimonitor\backup\balmon_pekanbaru_2.0`
- **Branch & Commit:** `main` (`7a28e02`)
- **Remote:** `https://github.com/Afyuadriputra/balmon_pekanbaru_3.0-.git`
- **Runtime:** Node.js `v24.21.0`, pnpm `10.12.1`
- **Baseline Checks:**
  - `pnpm run check`: 0 errors, 0 warnings.
  - `pnpm exec eslint .`: exit code 0.
  - `node scripts/data/validate.js`: PASS (T2, T13-SCHEMA, T4, T5, T6, T10).
  - `pnpm run test:unit -- --run`: 10/10 files, 117/117 tests passed.
  - `pnpm run lint` (`prettier --check .`): pre-existing formatting warning hanya pada `catatan/FRONTEND_FINAL_OPTIMIZATION_AND_QA_MASTER.md` (tidak disentuh).

---

## 3. MCP & Skill Utilization Evidence
- **CodeGraph (`codegraph_explore`):** Digunakan untuk memetakan relasi dan blast radius `Navbar`, `MobileNav`, `Footer`, `ConnectSection`, `AccessibilityPanel`, `ComplaintCTA`, `navigation.ts`, dan `page-transition.ts`.
- **Trail (`trail_repo_map`, `trail_find_code`):** Digunakan untuk orientasi 210 file / 578 simbol dan memeriksa riwayat keputusan UI/UX (`Footer.svelte`, `Navbar.svelte`, `AccessibilityPanel.svelte`).
- **Skills yang dibaca dan diterapkan:**
  - Phase A: `20_principles_of_UX_&_animation/skill.md`, `impeccable/SKILL.md`, `web-design-guidelines/SKILL.md`, `ui-taste/SKILL.md`, `antislop-ui/SKILL.md`, `antislop-layoutmobile/SKILL.md`.
  - Phase B–C: `antislop-copywriting/SKILL.md`, `antislop-code/SKILL.md`, `ponytail/SKILL.md`, `impeccable/reference/craft-floor.md`.
  - Phase D: `tdd/SKILL.md`, `ponytail-review/SKILL.md`, `security-audit/SKILL.md`.

---

## 4. Existing UI/UX Findings (Baseline Browser Audit)
- **Viewport Matrix (11/11 viewports):** `320×568`, `360×800`, `390×844`, `430×932`, `768×1024`, `1024×768`, `1279×720`, `1280×720`, `1366×768`, `1440×900`, `1920×1080` — seluruhnya `overflowX: false` (`scrollWidth === innerWidth`).
- **Breakpoint 1279 px vs 1280 px:** Transisi dari `MobileNav` (`< 1280px`) ke `Navbar` desktop (`>= 1280px`) berjalan mulus tanpa tabrakan elemen.
- **Hero Composition:** Pada viewport awal mobile maupun desktop (`scroll = 0`), Hero Section (`100svh`/`100dvh`) menampilkan headline, CTA `LIHAT LAYANAN`, dan 4 kartu `QuickAccess` secara utuh. Menempatkan tombol melayang di atas Hero saat `scroll = 0` akan menutupi kartu `Informasi & FAQ` (kanan bawah).
- **Footer Composition:** Footer (`#07345C`) memuat banner, brand statement, 6 tautan navigasi utama (`navigation.ts`), sosial media Instagram, tombol `Kembali ke atas` (`44×44 px` di kanan bawah), dan baris hak cipta.
- **Internal Routes (8/8 routes HTTP 200):** `/`, `/profil`, `/layanan`, `/informasi-publik`, `/publikasi`, `/edukasi`, `/kontak`, `/layanan/pengaduan-gangguan` — masing-masing memiliki `1` `<h1>`, `<main id="main-content">`, `<footer>`, dan 0 console/page errors.
- **Accessibility Modes:** `AccessibilityPanel` (`z-[120]`), High Contrast (`data-high-contrast="true"`), dan Text Scaling (`150%`) berfungsi tanpa horizontal overflow.

---

## 5. Evaluation of 25 UX Principles & Laws

| # | Principle | Relevance | Existing Evidence | Implementation Consideration | Status | Verification Method |
|---|---|---|---|---|---|---|
| 1 | Jakob's Law | Tinggi | Navigasi header & footer mengikuti konvensi portal layanan publik Indonesia. | Tempatkan tautan survei di footer & sudut kanan bawah (pola umum feedback web). | Applicable | Heuristic + Browser QA |
| 2 | Fitts's Law | Tinggi | Tombol aksi utama (`min-h-11`, `44×44 px`) konsisten di navbar & footer. | Pastikan CTA feedback memiliki tinggi `>= 44 px` & padding ergonomis. | Applicable | Playwright `boundingBox()` |
| 3 | Hick's Law | Tinggi | Navbar desktop sudah memuat 6 menu + Aksesibilitas + Pengaduan. | Jangan tambah menu baru di navbar agar tidak memperbesar pilihan header. | Applicable | Heuristic + Visual QA |
| 4 | Miller's Law | Sedang | `navigation.ts` memiliki 6 item utama, QuickAccess 4 kartu. | Pertahankan 6 item navigasi utama; pisahkan tautan survei di footer. | Applicable | Code inspection |
| 5 | Aesthetic-Usability Effect | Tinggi | Palet `#102F46` / `#006FB4` / `#C7942F` & `Noto Sans Variable` konsisten. | Gunakan token warna resmi `primary-navy` & `komdigi-blue`, bukan merah pengaduan. | Applicable | Visual QA |
| 6 | Law of Proximity | Tinggi | Footer mengelompokkan brand, nav, sosial+back-to-top, dan copyright. | Letakkan tautan survei pada baris tersendiri di atas copyright agar jelas terkelompok. | Applicable | Visual QA |
| 7 | Law of Similarity | Sedang | Tombol aksi memakai `rounded-xl` / `rounded-[10px]`. | Samakan gaya radius & ikon Lucide pada CTA feedback. | Applicable | Code & Visual QA |
| 8 | Law of Common Region | Sedang | Panel & kartu memakai border `#DCE7EE` dan surface terpisah. | Bungkus tautan survei footer dalam strip berbatas `border-white/[0.06]`. | Applicable | Visual QA |
| 9 | Law of Prägnanz | Tinggi | Layout bersih tanpa ornamen AI slop. | Gunakan label singkat `"Beri Masukan"` + ikon pesan & external link. | Applicable | Heuristic |
| 10 | Law of Uniform Connectedness | Sedang | Ikon + teks terhubung dalam satu `<a>` container. | Pastikan ikon `MessageSquareText`, teks, dan `ExternalLink` berada dalam satu `<a>`. | Applicable | DOM inspection |
| 11 | Von Restorff Effect | Tinggi | `ComplaintCTA` memakai `#9B0010` sebagai prioritas tertinggi. | `WebsiteFeedbackCTA` memakai `#102F46` agar menonjol namun tidak mengalahkan `#9B0010`. | Applicable | Visual QA |
| 12 | Serial Position Effect | Sedang | Awal halaman = Hero, akhir halaman = Footer. | Footer menjadi titik jangkar alami setelah pengguna selesai membaca halaman. | Applicable | Heuristic |
| 13 | Peak-End Rule | Tinggi | Akhir perjalanan membaca berakhir di `ConnectSection` dan `Footer`. | Menyediakan survei di footer & saat scroll menangkap momen evaluasi setelah interaksi. | Applicable | Heuristic |
| 14 | Goal-Gradient Effect | Rendah | Tidak ada multi-step form lokal (survei di Google Forms). | Cantumkan estimasi singkat `(4–6 menit · Tanpa identitas wajib)` di footer/title. | Applicable | Copy inspection |
| 15 | Zeigarnik Effect | Tidak langsung | Tidak ada progres parsial lokal. | Tidak memaksa pop-up atau badge pengingat yang mengganggu. | Not applicable | Heuristic |
| 16 | Tesler's Law | Sedang | Kompleksitas survei 22 pertanyaan ditangani Google Forms. | Situs cukup menyediakan tautan langsung aman tanpa iframe/form duplikat. | Applicable | Architecture check |
| 17 | Doherty Threshold | Tinggi | Interaksi lokal instan; navigasi memakai transisi 180 ms. | Gunakan `IntersectionObserver` ringan tanpa scroll listener berat; tanpa dependensi baru. | Applicable | Performance & DOM check |
| 18 | Parkinson's Law | Rendah | Estimasi 4–6 menit diinformasikan secara transparan. | Tampilkan catatan durasi di footer agar ekspektasi pengguna jelas. | Applicable | Copy inspection |
| 19 | Postel's Law | Rendah | Tidak ada input form survei lokal. | Gunakan `<a target="_blank" rel="noopener noreferrer">` standar web. | Applicable | Automated unit test |
| 20 | Occam's Razor | Tinggi | Arsitektur ringan tanpa wrapper berlebihan. | Satu config (`feedback.ts`), satu komponen atom (`WebsiteFeedbackCTA.svelte`), satu tautan footer. | Applicable | Code review |
| 21 | Pareto Principle | Tinggi | Mayoritas pengguna hanya butuh akses cepat setelah membaca/menggunakan layanan. | Kombinasi Floating CTA (pasca-hero) + Footer menjangkau seluruh rute tanpa duplikasi per halaman. | Applicable | Placement matrix |
| 22 | Cognitive Load | Tinggi | Hero mobile sudah padat dengan 4 kartu QuickAccess. | Sembunyikan Floating CTA saat `#hero` atau `AccessibilityPanel` atau `<footer>` terlihat. | Applicable | Playwright state checks |
| 23 | Chunking | Sedang | Footer memisahkan navigasi inti dan strip survei evaluasi. | Pisahkan strip survei dengan divider halus dan catatan ringkas. | Applicable | Visual QA |
| 24 | Mental Model | Tinggi | Pengguna membedakan pengaduan gangguan vs evaluasi website. | Label jelas `"Beri Masukan"` / `"Survei Evaluasi Website"`, warna navy/biru (bukan merah). | Applicable | Copy & Visual QA |
| 25 | Selective Attention | Tinggi | Fokus utama hero adalah layanan & pengaduan gangguan. | Floating CTA baru muncul setelah melewati `#hero` pada beranda. | Applicable | Playwright scroll check |

*Catatan metodologi: Evaluasi 25 prinsip di atas merupakan hasil **heuristic evaluation**, **automated inspection (Playwright)**, dan **unit testing**, bukan usability testing dengan pengguna nyata.*
