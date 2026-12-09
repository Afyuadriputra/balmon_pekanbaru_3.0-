# Balai Monitor Pekanbaru 2.0 — Design System

## Product Identity

Website resmi **Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru** — Unit Pelaksana Teknis di bawah Direktorat Jenderal Infrastruktur Digital, Kementerian Komunikasi dan Digital Republik Indonesia (KOMDIGI).

## Design Philosophy

**Modern Institutional × Premium Editorial Government × Mobile-First**: berwibawa, informatif, mudah dipindai, bebas dekorasi generik (anti-AI slop), serta mengutamakan keterbacaan dan aksesibilitas pelayanan publik.

## Target Users

- Masyarakat umum & pelapor gangguan spektrum frekuensi radio.
- Pemohon layanan perizinan ISR, sertifikasi perangkat, dan konsultasi teknis.
- Pemohon informasi publik (PPID), pelajar/mahasiswa, serta pengguna dengan kebutuhan aksesibilitas.

## Existing Brand Identity

- Mempertahankan identitas resmi KOMDIGI & Balmon Pekanbaru (`Noto Sans Variable`, logo resmi KOMDIGI, banner resmi, dan skema warna kelembagaan).

## Color System

| Token                        | Hex       | Role                                      |
| ---------------------------- | --------- | ----------------------------------------- |
| `--color-primary-navy`       | `#102F46` | Institutional identity & primary headings |
| `--color-komdigi-blue`       | `#006FB4` | Primary action & interactive focus        |
| `--color-institutional-gold` | `#C7942F` | Restrained institutional accent           |
| `--color-bright-cyan`        | `#01AFEE` | Supporting highlight accent               |
| `--color-alert-red`          | `#9B0010` | Complaint priority (`Pengaduan`)          |
| `--color-section-bg`         | `#F8FBFD` | Secondary section surface                 |
| `--color-muted-text`         | `#526977` | Supporting metadata & secondary copy      |
| `--color-border-subtle`      | `#DCE7EE` | Card & section separation                 |
| `--background`               | `#FFFFFF` | Primary surface                           |

Mode Kontras Tinggi (`html[data-high-contrast='true']`) harus tetap dipertahankan dan diuji pada seluruh komponen.

## Typography

- **Font Family:** `'Noto Sans Variable', ui-sans-serif, system-ui, sans-serif` (skala dinamis melalui `--reading-scale`).
- **Minimum Readability Floor:** `>= 12px` (`0.75rem`) untuk metadata/eyebrow, `14–16px` untuk navigasi & body, `60–75ch` reading measure pada artikel/halaman internal.
- **Scale Ratio:** `1.200` (Minor Third) pada mobile, `1.250` (Major Third) pada desktop.

## Spacing System

Berbasis skala 4px / 8px (`4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96 px`) untuk menjaga ritme antar-bagian yang jelas tanpa ruang kosong berlebihan.

## Layout & Grid

- **Desktop:** 12-column conceptual grid, Golden Ratio split `5fr : 8fr` (`38.5% : 61.5%`) pada area editorial (`Hero`, `About`, `MegaMenu`, `NewsCard`, `.internal-page .split`), max-width `1200–1440px`.
- **Tablet:** 8-column conceptual grid (`24–32px` horizontal padding).
- **Mobile:** 4-column conceptual grid / single-column flow (`16–20px` horizontal padding).

## Responsive Design & Mobile-First Principles

- Pendekatan mobile-first dimulai dari `320px`, tanpa horizontal overflow (`scrollWidth <= innerWidth`), tanpa fixed height yang memotong konten.
- Target sentuh ergonomis: **`44 × 44 CSS px`** (`--size-touch-min: 2.75rem`) pada tombol utama, ikon aksi, dan tautan navigasi.

## Components, Navigation & Hero Section

- UI primitives menggunakan `bits-ui` + `shadcn-svelte` (`Button`, `Card`, `Badge`, `Accordion`, `Separator`) dan ikon tunggal `@lucide/svelte`.
- **Navigation:** `Navbar` + `MegaMenu` (desktop `xl:`) dan `MobileNav` drawer + tombol aksesibilitas + akses cepat `Pengaduan` (mobile `<1280px`).
- **Full-Screen Mobile Hero Constraint:** Pada initial mobile viewport (`scroll = 0`), Hero Section (`100svh`/`100dvh`) beserta header mobile, konten utama, slogan 3T, dan 4 `QuickAccess` harus tampil utuh sebagai satu kesatuan visual; section berikutnya (`#about`) tidak muncul sebelum pengguna melakukan scroll, dengan tetap menjaga aksesibilitas, safe-area, dan pertumbuhan tinggi adaptif tanpa clipping (`overflow-x-clip`) saat teks diperbesar (`200%`) atau mode landscape.

## Accessibility

- Target kepatuhan: **WCAG 2.2 Level AA** (kontras normal `>= 4.5:1`, large text & UI `>= 3:1`, skip link, keyboard navigation, focus restoration, `prefers-reduced-motion`).
- Fitur bawaan: `AccessibilityPanel.svelte` (`--reading-scale` 100%–130% + High Contrast Mode).

## Motion & Interaction

- Immediate feedback `0–100ms`, microinteraction `100–180ms`, component & route transition `150–250ms` (`--duration-route: 180ms`), editorial reveal `250–400ms`.

## Content Design

- Bahasa Indonesia resmi, informatif, jelas bagi masyarakat umum, tanpa jargon SaaS atau data fiktif.

## Design Tokens

Didefinisikan pada `src/app.css` (`:root`, `@theme inline`, `html[data-high-contrast='true']`) dan `src/lib/internal.css`.

## Do & Don't

- **Do:** Gunakan token semantik `app.css`, pertahankan `width`/`height` eksplisit pada `<img>`, dan verifikasi via browser nyata.
- **Don't:** Jangan gunakan teks mikro `<12px` pada konten yang dibaca pengguna, jangan gunakan `href="#"` mati, dan jangan ubah kontrak data CMS.

## External References

Lihat [DESIGN_REFERENCE_INDEX.md](file:///D:/KERJA/magang%20hub/batch2/Balaimonitor/backup/balmon_pekanbaru_2.0/docs/design-system/DESIGN_REFERENCE_INDEX.md) (`ibm`, `deloitte`, `aljazeera` dari `VoltAgent/awesome-design-md`).

## Implementation Boundaries

- Seluruh perubahan UI harus mematuhi arsitektur SvelteKit + Atomic Design dan dilarang mengubah `src/lib/api/**`, `src/lib/contracts/**`, `src/lib/data/**`, `src/lib/repositories/**`, `docs/api/openapi.yaml`, atau `CMS_API_CONTRACT_MASTER.md`.
