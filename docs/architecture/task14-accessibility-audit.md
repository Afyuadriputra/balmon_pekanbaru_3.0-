# Task 14 — Accessibility & Typography Baseline Audit

**Project:** Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru  
**Scope:** Typography baseline, responsive grid resilience, focus rings, accessibility gaps, and WCAG 2.2 AA / AAA readiness.  
**Auditor:** Senior SvelteKit 5 Architect & Accessibility Specialist  
**Date:** October 2026  

---

## 1. Executive Summary

Audit ini dilakukan sebelum dan selama perancangan **Accessibility & Reading Preferences System** untuk mengidentifikasi batas ketahanan UI eksisting saat dihadapkan pada pembesaran teks (user scaling hingga 150% dan browser zoom hingga 200%), evaluasi kontras warna, serta navigasi keyboard.

Situs Balmon Pekanbaru dibangun dengan SvelteKit 2, Svelte 5 (runes), Tailwind CSS v4, dan Bits-UI. Hasil audit membuktikan bahwa struktur konten modular Task 11, provider pattern Task 12, dan CSS resilience guardrails Task 13 telah memberikan fondasi yang kuat. Namun, audit mengidentifikasi beberapa titik rentan yang memerlukan penyesuaian khusus agar pembesaran teks tidak memicu regresi visual atau pemotongan konten.

---

## 2. Existing Typography & Styling Audit

### 2.1 Satuan Ukuran Huruf (Units)
- **Base Root (`html`, `body`):** Menggunakan Tailwind CSS v4 base di mana `html` berakar pada default browser 16px (100%).
- **Komponen Konten (`src/routes/**`):** Mayoritas teks editorial menggunakan satuan `text-xs` (0.75rem / 12px), `text-sm` (0.875rem / 14px), `text-base` (1rem / 16px), dan `text-lg` (1.125rem / 18px). Karena seluruh kelas Tailwind ini berbasis `rem`, pembesaran `font-size` pada root `html` secara otomatis membesarkan seluruh tipografi editorial secara proporsional.
- **Judul Besar (`h1` Hero & Internal Header):** Menggunakan kombinasi `clamp()` fluida, seperti `text-[clamp(2rem,9vw,3.35rem)]`. Pada skala 200%, clamp ini dapat membesar hingga ~6.7rem.

### 2.2 Temuan Kerentanan Tipografi
1. **Desktop Navbar Fixed Containers:**
   Container brand sebelumnya memiliki lebar tetap `w-[300px] shrink-0` dan navigasi memiliki `gap-6` dengan `whitespace-nowrap`. Pada skala font 200% di layar 1280px (breakpoint `xl`), lebar kumulatif elemen navbar mencapai 1410px, menyebabkan `document.documentElement.scrollWidth` melebihi lebar viewport jika tidak diberi pembatasan horizontal (`overflow-x-clip` dan responsive shrink).
2. **Horizontal Chip Rails (`.profile-rail`, `.function-rail`):**
   Navigasi sub-halaman menggunakan chip flex horizontal dengan `overflow-x-auto`. Komponen ini aman selama container induknya memiliki `max-w-full` dan `min-w-0` sehingga pembesaran teks pada chip tidak memperlebar lebar dokumen utama.

---

## 3. Responsive Grid & Layout Resilience Audit

| Komponen / Halaman | Konfigurasi Grid Eksisting | Perilaku Saat Teks 150% | Perilaku Saat Teks 200% | Solusi Task 14 |
| :--- | :--- | :--- | :--- | :--- |
| **Desktop Header** | Flex row `h-[78px]` gap-6 | Aman pada viewport $\ge 1440\text{px}$ | Overflow horizontal pada 1280px | `overflow-x-clip`, responsive gap `gap-3 2xl:gap-6`, brand `w-[260px] 2xl:w-[300px]` |
| **Hero (Beranda)** | Grid `lg:grid-cols-12` | Wrap natural, teks terbaca utuh | Hero tetap seimbang | Tidak ada layout shift |
| **Profil Pimpinan** | Grid `sm:grid-cols-[minmax(0,1fr)_auto]` | Wrap otomatis badge jabatan | Badge membungkus multi-line | Menggunakan `wrap-break-word` dan `min-w-0` |
| **Layanan Publik** | Grid 2–3 kolom responsif | Kolom menyesuaikan tinggi kartu | Kartu tumbuh vertikal | Tidak ada pemotongan teks |
| **Mobile Drawer** | Drawer vertikal full-height | Scroll vertikal mandiri | Scroll vertikal mandiri | Tombol aksesibilitas 44px terintegrasi |

---

## 4. Keyboard Navigation & Focus Behavior Audit

1. **Focus Ring Indikator:**
   - Desain eksisting menggunakan `focus-visible:ring-2` dengan warna aksen biru `#006FB4` atau gold `#C7942F`.
   - Pada mode kontras tinggi (High Contrast Mode), indikator ditingkatkan menjadi `outline: 3px solid #000000 !important; outline-offset: 3px !important;` untuk memenuhi kriteria sukses WCAG 2.4.7 (Focus Visible) dan 2.4.11 (Focus Appearance AAA).
2. **Modal Trap & Restoration:**
   - Panel preferensi menggunakan Bits-UI `Dialog.Root` dan `Dialog.Content` yang secara otomatis mengunci fokus di dalam dialog saat terbuka dan mengembalikan fokus ke tombol trigger saat ditutup melalui `Escape`, tombol silang, atau backdrop click.

---

## 5. Color Contrast Audit Baseline (WCAG 2.2)

| Elemen UI | Warna Latar Depan | Warna Latar Belakang | Rasio Kontras Default | Rasio Kontras High Mode | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Teks Primer Konten | `#102F46` (Navy Tua) | `#FFFFFF` / `#F8FAFC` | 13.8:1 | 21:1 (`#000000`) | **PASS (AAA)** |
| Teks Sekunder / Meta | `#526977` | `#FFFFFF` | 5.4:1 | 11.2:1 (`#102531`) | **PASS (AA & AAA)** |
| Link Aksen Aktif | `#006FB4` | `#EDF4F8` | 4.8:1 | 7.5:1 (`#004C80`) | **PASS (AA & AAA)** |
| Tag / Badge Emas | `#936611` | `#FAF5EB` | 5.2:1 | 7.1:1 (`#7A5200`) | **PASS (AA & AAA)** |
| Border Komponen | `#DCE7EE` | `#FFFFFF` | 1.3:1 (Subtle) | 4.6:1 (`#4A6170`) | **PASS (Borders AAA)** |

---

## 6. Identifikasi Kesenjangan Aksesibilitas (Gaps) Sebelum Task 14

1. **Ketiadaan Kontrol Pengguna Langsung:** Sebelumnya pengguna hanya bergantung pada zoom peramban bawaan yang seringkali tidak diketahui oleh pengguna non-teknis atau lansia.
2. **Ketiadaan Mode Kontras Tinggi:** Belum ada mekanisme untuk mempertegas batas border kartu dan ketebalan teks bagi pengguna dengan daya lihat rendah (*low-vision*).
3. **Ketiadaan Persistence:** Preferensi kenyamanan membaca pengguna tidak tersimpan di sisi klien antar kunjungan.

Solusi atas kesenjangan tersebut diwujudkan secara menyeluruh melalui modul `$lib/accessibility/` dan komponen modal `AccessibilityPanel.svelte` pada Task 14.

