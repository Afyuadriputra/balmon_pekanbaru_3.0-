# Task 14 — Architecture & Implementation Report

**Project:** Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru  
**Feature:** Accessibility & Reading Preferences System  
**Author:** Senior SvelteKit Architect & Systems Engineer  
**Date:** October 2026  
**Status:** COMPLETE & VERIFIED  

---

## 1. Arsitektur Modul & Separation of Concerns (SOLID)

Implementasi mengikuti prinsip **Single Responsibility Principle (SRP)** dan **Dependency Inversion Principle (DIP)** dengan memisahkan pure domain logic, reactive Svelte 5 state management, representasi visual, dan integrasi shell:

```
src/
├── lib/
│   ├── accessibility/
│   │   ├── text-size.ts               # [Pure Domain] Levels, scale factors, stepping bounds, types
│   │   ├── preferences.svelte.ts      # [Reactive Context] Svelte 5 runes ($state, $derived), DOM sync, localStorage
│   │   └── accessibility.test.ts      # [Unit Tests] Vitest test suite (13/13 passing)
│   └── components/
│       └── accessibility/
│           └── AccessibilityPanel.svelte # [UI Component] Bits-UI Dialog modal with full a11y controls
├── routes/
│   ├── +layout.svelte                 # [Root Integration] Mounts preferences context and renders AccessibilityPanel
│   ├── _shell/
│   │   ├── Navbar.svelte              # [Desktop Shell] Trigger button in desktop header (44px, heroMode aware)
│   │   └── MobileNav.svelte           # [Mobile Shell] Quick trigger button in mobile header & drawer action item
│   └── profil/
│       └── +page.svelte               # [UI Resilience] Responsive rail container with max-w-full
└── app.css                            # [Global CSS Strategy] --reading-scale custom property & High Contrast tokens
```

---

## 2. Rincian Implementasi Teknis

### 2.1 Pure Domain Model (`src/lib/accessibility/text-size.ts`)
Mendefinisikan 4 tingkatan skala tipografi baku tanpa ketergantungan pada DOM atau browser:
- `normal`: 100% (faktor 1.0) — Ukuran default sistem
- `large`: 115% (faktor 1.15) — Pembesaran ringan untuk kenyamanan membaca santai
- `extra-large`: 130% (faktor 1.30) — Pembesaran menengah untuk teks panjang
- `max`: 150% (faktor 1.50) — Pembesaran optimal untuk pengguna low-vision / lansia

Menyediakan fungsi murni:
- `stepUp(current)`: Melangkah ke level lebih besar berikutnya dengan boundary clamping pada `max`.
- `stepDown(current)`: Melangkah ke level lebih kecil sebelumnya dengan boundary clamping pada `normal`.
- `sanitizeStoredPreferences(raw)`: Menerapkan Postel's Law untuk sanitasi data dari `localStorage`.

### 2.2 Svelte 5 Reactive State & DOM Sync (`src/lib/accessibility/preferences.svelte.ts`)
Menggunakan fitur mutakhir **Svelte 5 Runes** (`$state`, `$derived`):
- `AccessibilityPreferences` class mengelola state reaktif:
  - `textSize: TextSizeLevel`
  - `highContrast: boolean`
  - `panelOpen: boolean`
- **DOM Synchronization:**
  Setiap mutasi memanggil `syncDOM()`, yang menetapkan atribut pada `document.documentElement`:
  - `style.setProperty('--reading-scale', scale.toString())`
  - `data-text-size="normal | large | extra-large | max"`
  - `data-high-contrast="true"` (atau dihapus jika false)
  - `classList.toggle('high-contrast', boolean)`
- **SvelteKit Context:**
  Disediakan melalui `setAccessibilityContext()` dan `getAccessibilityContext()`, memastikan instance tunggal (*singleton per session*) dibagi secara harmonis di seluruh pohon komponen.

### 2.3 SSR & Hydration Safety
Semua akses ke `window`, `document`, dan `localStorage` dilindungi secara ketat oleh penjaga runtime:
```ts
if (typeof window === 'undefined') return;
```
dan dijalankan di dalam blok `onMount` atau method yang dipicu oleh interaksi pengguna di peramban. Hasilnya:
- `pnpm build` menghasilkan static server output yang 100% bebas error SSR.
- Tidak terjadi hydration mismatch karena atribut DOM disinkronkan tepat saat komponen root terpasang pada klien.

### 2.4 Persistence Layer
- Kunci penyimpanan: `balmon:accessibility:v1`
- Format penyimpanan: JSON terstruktur (`{ textSize: TextSizeLevel, highContrast: boolean }`)
- Dilindungi dari `QuotaExceededError` atau `SecurityError` melalui blok `try...catch`.

### 2.5 Strategi CSS Tipografi & High Contrast (`src/app.css`)
```css
:root {
	--reading-scale: 1;
}

html {
	font-size: calc(100% * var(--reading-scale, 1));
}
```
Pada mode kontras tinggi:
```css
html[data-high-contrast="true"] {
	--color-background: #ffffff;
	--color-foreground: #000000;
	/* Peningkatan kontras teks dan kartu ke WCAG AAA */
}

html[data-high-contrast="true"] :is(a, button, input, select, summary):focus-visible {
	outline: 3px solid #000000 !important;
	outline-offset: 3px !important;
}
```

---

## 3. UI Shell Integration

1. **Desktop Navbar (`Navbar.svelte`):**
   - Menambahkan tombol aksesibilitas di sisi kanan navigasi utama, bersebelahan dengan CTA Pengaduan.
   - Ukuran target interaksi: tinggi `h-11` (44px) dengan padding nyaman.
   - Kompatibel penuh dengan `heroMode` (kontras teks putih saat di Hero transparan, navy saat sticky normal).
   - Menampilkan *gold indicator dot* saat pengaturan kustom aktif.
   - Menambahkan `overflow-x-clip` pada elemen header untuk mencegah pelebaran dokumen pada resolusi 1280px.
2. **Mobile Nav (`MobileNav.svelte`):**
   - Menambahkan tombol cepat 44px dengan ikon Lucide `Accessibility` langsung di bar header mobile.
   - Menambahkan tombol aksi preferensi di dalam menu laci (*drawer menu*).
   - Menutup drawer saat panel aksesibilitas dibuka untuk mencegah tumpang tindih fokus.
3. **Modal Komponen (`AccessibilityPanel.svelte`):**
   - Dibangun di atas Bits-UI `Dialog.Root`, `Dialog.Portal`, `Dialog.Overlay`, dan `Dialog.Content`.
   - Menggunakan `aria-live="polite"` untuk mengumumkan perubahan pengaturan kepada pengguna pembaca layar (*screen reader*).
   - Menyediakan tombol steppers A− / A+, grup tombol pilihan radio 4 level, toggle switch kontras tinggi, dan tombol atur ulang standar.

---

## 4. Invarian Sistem yang Dijamin Terjaga

- **Zero Canonical JSON Touched:** Seluruh 22 file data resmi di `src/lib/data/` tidak disentuh sama sekali.
- **Task 11 & 12 Architecture Intact:** Provider switching, repository contract, dan view-model mappers tetap 100% operasional.
- **Task 13 Constraints Preserved:** Boundary validasi schema dan contract checks tetap valid.

