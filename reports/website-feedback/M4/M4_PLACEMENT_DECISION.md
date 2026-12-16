# M4 — Optimal Feedback Placement Decision
**Project:** Balmon Pekanbaru 3.0  
**Survey URL:** `https://forms.gle/W1W1y2ZeedUiJ5gN9`

---

## 1. Weighted Decision Matrix

Bobot kriteria:
- Discoverability: **25%**
- Accessibility: **20%**
- Non-intrusiveness: **20%**
- Mobile ergonomics: **15%**
- Design consistency: **10%**
- Performance & implementation complexity: **5%**
- Maintainability: **5%**

Skala penilaian **1–5** (berdasarkan bukti audit browser & struktur kode aktual, bukan pengujian pengguna nyata):

| Option | Discoverability (25%) | Accessibility (20%) | Non-intrusiveness (20%) | Mobile Ergonomics (15%) | Design Consistency (10%) | Perf & Complexity (5%) | Maintainability (5%) | Weighted Score |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| **A. Global Floating CTA (scroll-aware)** | 5 | 4 | 4 | 4 | 5 | 4 | 5 | **4.40** |
| **B. Global Footer** | 3 | 5 | 5 | 4 | 5 | 5 | 5 | **4.40** |
| **A + B Combined (Selected)** | **5** | **5** | **4** | **4** | **5** | **4** | **5** | **4.65** |
| **C. Mobile Navigation Drawer** | 2 | 4 | 5 | 4 | 4 | 5 | 4 | 3.75 |
| **D. ConnectSection Beranda** | 3 | 4 | 5 | 4 | 4 | 5 | 4 | 3.95 |
| **E. Halaman Kontak** | 2 | 5 | 5 | 4 | 5 | 5 | 5 | 3.85 |
| **F. Navbar Desktop** | 5 | 3 | 2 | 1 | 3 | 4 | 3 | 3.05 |
| **G. Inline Contextual per Halaman** | 3 | 4 | 3 | 4 | 4 | 3 | 2 | 3.40 |

---

## 2. Selected Placement & Rationale

**Pilihan Final:** **Option A (Scroll-aware Global Floating Feedback CTA) + Option B (Global Footer Survey Link)**

1. **Option A (`WebsiteFeedbackCTA.svelte`):**
   - Muncul di kanan bawah (`z-40`, `min-h-11`, safe-area aware) **hanya setelah pengguna melewati `#hero`** pada halaman beranda (`!heroMode`), dan langsung tersedia di halaman internal.
   - **Otomatis tersembunyi** saat `AccessibilityPanel` terbuka, saat halaman error (`page.status >= 400`), dan saat `<footer>` terlihat di viewport (sehingga tidak pernah menutupi tombol `Kembali ke atas` atau tautan footer).
   - Menggunakan `IntersectionObserver` ringan tanpa global scroll listener.
2. **Option B (`Footer.svelte`):**
   - Menyediakan jangkar permanen bertajuk **"Survei Evaluasi Website"** dengan keterangan `(4–6 menit · Tanpa identitas wajib)` di atas baris hak cipta, terpisah dari array `navigation.ts` sehingga tidak mengganggu logika active-route maupun `Navbar`/`MobileNav`.

---

## 3. Rejected Alternatives
- **Option F (Navbar Desktop):** Ditolak karena navbar sudah memuat 6 tautan utama, tombol Aksesibilitas, dan `ComplaintCTA` (`Pengaduan`); penambahan item akan memperpadat breakpoint `1280 px`.
- **Option C (Mobile Drawer) & Option E (Kontak) & Option D (ConnectSection) & Option G (Inline per Halaman):** Ditolak untuk menghindari duplikasi CTA yang berlebihan karena kombinasi **A + B** sudah mencakup seluruh rute di desktop, tablet, dan mobile.
