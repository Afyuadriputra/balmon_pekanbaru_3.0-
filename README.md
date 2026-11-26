# Website Resmi Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru (Balmon Pekanbaru 2.0)

Portal informasi publik resmi **Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru**, Unit Pelaksana Teknis (UPT) di bawah **Direktorat Jenderal Infrastruktur Digital — Kementerian Komunikasi dan Digital Republik Indonesia (Komdigi)**.

---

## 1. Technology Stack

| Kategori                    | Teknologi                                                                                                 |
| --------------------------- | --------------------------------------------------------------------------------------------------------- |
| **Core Framework**          | Svelte `^5.56.1` (Runes) + SvelteKit `^2.63.0` (`prerender = true` pada 11 route)                         |
| **Language**                | TypeScript `^6.0.3` (`strict: true`, `checkJs: true`)                                                     |
| **Styling & Design System** | Tailwind CSS v4 (`@tailwindcss/vite`) + CSS Custom Properties (`src/app.css`, `src/lib/internal.css`)     |
| **UI Primitives**           | `shadcn-svelte` (`style: sera`) + `bits-ui` + `@lucide/svelte`                                            |
| **Motion & Scroll**         | `motion` (lazy-loaded), `gsap` (lazy-loaded page transition), `lenis` (lazy-loaded desktop smooth scroll) |
| **GIS / Peta**              | `d3-geo` (lazy-loaded) + `static/geojson/riau.geojson`                                                    |
| **Data & Validation**       | Repository Pattern (`static` / `api`) + JSON Schema Draft 2020-12 (`ajv`, `ajv-formats`)                  |
| **Testing & Quality**       | Vitest `^4.1.8`, Playwright `^1.60.0`, ESLint 10, Prettier 3, `svelte-check`                              |

---

## 2. Directory Structure (SvelteKit Native + Lightweight Atomic Design)

```text
src/
├── app.html                          # Shell HTML (lang="id")
├── app.d.ts                          # Global App namespace
├── app.css                           # Design tokens (@theme inline), typography, high-contrast
└── lib/
    ├── internal.css                  # Editorial styles untuk internal routes
    ├── assets/                       # Aset lokal terkurasi (branding, hero, institution, services, coverage)
    ├── components/
    │   ├── ui/                       # Primitives pihak ketiga (shadcn-svelte: accordion, badge, button, card, separator)
    │   ├── atoms/                    # Atoms kustom (Eyebrow, ComplaintCTA)
    │   ├── molecules/                # Molecules reusable (Brand, MediaFrame, MediaPlaceholder, MetricCard, OfficeMapFacade)
    │   ├── organisms/shell/          # Application shell (Navbar, MegaMenu, MobileNav, Footer, UnderMaintenance)
    │   ├── accessibility/            # AccessibilityPanel.svelte
    │   ├── motion/                   # PageTransitionOverlay.svelte
    │   └── templates/                # InternalPageTemplate.svelte
    ├── accessibility/                # AccessibilityPreferencesState (Svelte 5 Runes + localStorage)
    ├── actions/                      # Svelte actions (reveal.ts, stagger.ts)
    ├── motion/                       # Motion config & PageTransitionController
    ├── api/                          # ApiClient & structured error taxonomy
    ├── config/                       # data-source.ts (BALMON_*_SOURCE selector)
    ├── contracts/                    # JSON Schemas (8), DTO types (9), Ajv validator
    ├── data/                         # 22 file JSON kanonikal (8 domain)
    ├── mappers/                      # DTO -> ViewModel mappers & asset-registry.ts
    ├── repositories/                 # interfaces/, static/ (8), api/ (8), provider.ts
    └── types/                        # Shared ViewModel types (memutus circular & reverse imports)
└── routes/
    ├── +layout.svelte                # Root shell, Lenis, IntersectionObserver, transitions
    ├── +error.svelte                 # 404 & error boundary (noindex)
    ├── (beranda)/                    # Homepage (/) + colocated sections (01-intro .. 07-connect)
    └── [internal routes]/            # /profil, /layanan, /informasi-publik, /publikasi, /edukasi, /kontak
```

---

## 3. Data Architecture & Provider Switching

Seluruh 8 domain (`contacts`, `coverage`, `institution`, `performance`, `public_information`, `publications`, `services`, `site_content`) dimuat melalui `get*Repository({ fetch })` pada `+page.ts` dan divalidasi dengan JSON Schema Draft 2020-12:

- **Static Mode (Default):** Membaca 22 file JSON di `src/lib/data/` dan memvalidasi kontrak via `assertStaticContract()`.
- **API Mode:** Mengaktifkan per-domain melalui environment variables pada `.env` (lihat `.env.example`):

```env
BALMON_API_BASE_URL=http://localhost:8000/api/v1/public
BALMON_CONTACTS_SOURCE=api
```

_Catatan Prerender:_ Karena seluruh 11 route menggunakan `export const prerender = true`, perubahan data pada mode `api` untuk produksi statis memerlukan proses rebuild (`pnpm run build`).

---

## 4. Development, Testing & Build Commands

```powershell
# Install dependencies
pnpm install

# Development server
pnpm run dev

# Typecheck & Svelte diagnostics
pnpm run check

# Formatting & ESLint
pnpm run lint

# Static JSON contract & parity validation
node scripts/data/validate.js
node scripts/data/test-provider-switching.js

# Unit & architecture boundary tests
pnpm run test:unit -- --run

# Production build
pnpm run build

# Playwright E2E tests
pnpm exec playwright test
```

---

## 5. Developer Workflow Guide

- **Menambah Atom / Molecule:** Tambahkan ke `src/lib/components/atoms/` atau `molecules/`. Pastikan komponen bersifat _presentational_ (menerima props, tidak memanggil repository) dan memakai token warna dari `src/app.css`.
- **Menambah Page / Route:** Buat folder di `src/routes/<nama-route>/` berisi `+page.ts` (memanggil `get*Repository({ fetch })`) dan `+page.svelte` (komposisi UI). Komponen khusus satu halaman cukup diletakkan di folder route tersebut (_colocation_).
- **Menambah Domain Data:** Tambahkan DTO & Schema di `src/lib/contracts/`, JSON di `src/lib/data/`, interface di `src/lib/repositories/interfaces/`, implementasi `static/` dan `api/`, daftarkan di `src/lib/repositories/provider.ts` & `src/lib/config/data-source.ts`, lalu tambahkan test kontrak.
