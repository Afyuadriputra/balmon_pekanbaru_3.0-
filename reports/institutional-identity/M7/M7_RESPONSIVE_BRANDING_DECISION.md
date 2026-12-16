# M7 — Responsive Institutional Branding Decision
**Project:** Balmon Pekanbaru 3.0  
**Date:** 2026-12-16

---

## 1. Weighted Decision Matrix (Representasi Branding Navbar)

| Strategy | Readability (25%) | Responsive Adaptability (20%) | Identity Clarity (20%) | Navigation Integrity (15%) | Accessibility (10%) | Visual Consistency (5%) | Maintainability (5%) | Weighted Score |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| **1. Variant A Everywhere** (Nama lengkap di semua ukuran) | 1 | 1 | 5 | 1 | 3 | 3 | 5 | **2.25** |
| **2. Variant C Everywhere** (`Balmon Pekanbaru` di semua ukuran) | 5 | 5 | 2 | 5 | 4 | 4 | 5 | **4.25** |
| **3. Two-Tier (C mobile + A wide)** | 4 | 4 | 4 | 3 | 5 | 4 | 5 | **4.00** |
| **4. Three-Tier Progressive (C `<640px`, B `640–1535px`, A `>=1536px`) [Selected]** | **5** | **5** | **5** | **5** | **5** | **5** | **5** | **5.00** |

---

## 2. Selected Strategy
- **Variant C (`< 640 px`):** `KOMDIGI` + `Balmon Pekanbaru` (mengurangi tinggi header `320 px` dari `115 px` menjadi `73 px`).
- **Variant B (`640 px–1535 px`):** `KOMDIGI` + `Balmon Pekanbaru` + `Spektrum Radio & Infrastruktur Digital` (memberi konteks nomenklatur baru tanpa memadatkan navbar `1280 px–1440 px`).
- **Variant A (`>= 1536 px` / `2xl:`):** `KOMDIGI` + `Balai Monitor Spektrum Frekuensi Radio dan Infrastruktur Digital` + `Kelas I Pekanbaru` pada container `w-[360px]`.
- **Accessibility:** Satu `aria-label` lengkap pada `<a href="/">` (`INSTITUTION_IDENTITY.accessibleBrandLabel`) dan `aria-hidden="true"` pada container teks visual responsif agar screen reader tidak membaca teks ganda.
