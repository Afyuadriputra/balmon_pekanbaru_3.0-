# M4 — Architecture & Implementation Report
**Project:** Balmon Pekanbaru 3.0  
**Survey URL:** `https://forms.gle/W1W1y2ZeedUiJ5gN9`

---

## 1. Architecture & Design System Compliance
Implementasi mengikuti arsitektur **SvelteKit Native + Atomic Design** serta batas ketergantungan (`src/routes/** → src/lib/components/** → src/lib/config/**`):
- Tidak ada perubahan pada `src/lib/api/**`, `src/lib/contracts/**`, `src/lib/data/**`, `src/lib/repositories/**`, `docs/api/openapi.yaml`, atau `CMS_API_CONTRACT_MASTER.md`.
- Tidak ada penambahan dependency baru di `package.json`.
- Menggunakan token semantik `src/app.css` (`bg-primary-navy`, `hover:bg-komdigi-blue`, `focus-visible:ring-[#C7942F]`), yang otomatis beradaptasi pada `html[data-high-contrast='true']`.
- Tidak menggunakan warna merah pengaduan (`bg-alert-red` / `#9B0010`) sehingga hierarki `ComplaintCTA` tetap tertinggi.

---

## 2. Files Changed & Created

| File | Action | Purpose |
|---|---|---|
| `src/lib/config/feedback.ts` | Created | Konfigurasi terpusat `WEBSITE_FEEDBACK_URL` dan `WEBSITE_FEEDBACK_META` |
| `src/lib/components/atoms/WebsiteFeedbackCTA.svelte` | Created | Floating CTA global yang sadar-scroll (`IntersectionObserver` footer), safe-area aware, `min-h-11` (`44 px`), mendukung `motion-reduce` |
| `src/lib/components/organisms/shell/Footer.svelte` | Modified | Menambahkan strip tautan `Survei Evaluasi Website` beserta catatan `(4–6 menit · Tanpa identitas wajib)` di atas baris hak cipta |
| `src/routes/+layout.svelte` | Modified | Memasang `<WebsiteFeedbackCTA hidden={heroMode || isErrorPage || accessibilityPreferences.panelOpen} />` |
| `src/lib/config/feedback.test.ts` | Created | Unit test untuk memverifikasi URL HTTPS, atribut keamanan tautan eksternal, dan larangan anti-pattern |

---

## 3. Accessibility, Security & Performance Highlights
- **Accessibility (WCAG 2.2 AA pada komponen baru):**
  - Native `<a href={WEBSITE_FEEDBACK_URL} target="_blank" rel="noopener noreferrer">`.
  - Accessible name informatif: `"Beri Masukan — Survei Evaluasi Website Balmon Pekanbaru (buka di tab baru)"` dan `<span class="sr-only"> (buka di tab baru)</span>` pada footer.
  - Target sentuh terukur: `155 × 44 px` (floating CTA), `191 × 44 px` / `274 × 66 px` (footer link).
  - Keyboard `focus-visible` ring kontras tinggi (`#C7942F` / `#000000` pada High Contrast Mode).
  - Tidak ada elemen tersembunyi yang dapat menerima fokus keyboard (`{#if isVisible}`).
- **Security:**
  - URL HTTPS langsung ke Google Forms tanpa iframe, tanpa tracking baru, tanpa pengumpulan data pribadi, dan tanpa `window.open()` / `href="#"`.
  - Verifikasi keterjangkauan responden: `fetch('https://forms.gle/W1W1y2ZeedUiJ5gN9')` mengembalikan `HTTP 200` dengan judul `"Survei Evaluasi Website Balmon Pekanbaru"`.
- **Performance:**
  - Menggunakan `IntersectionObserver` tunggal pada `footer > div` dan memanfaatkan state `heroMode` yang sudah ada di `+layout.svelte` (tanpa scroll listener global, tanpa font/ikon CDN tambahan).
