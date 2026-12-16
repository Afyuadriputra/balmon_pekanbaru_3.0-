# M7 — UI/UX & Responsive Branding Audit
**Project:** Balmon Pekanbaru 3.0  
**Date:** 2026-12-16

---

## 1. Baseline UI/UX Findings (13 Viewports)
- Pada `mobile-320` (`320×568`), `textWidth` brand hanya `133 px`; nomenklatur lama sudah membungkus menjadi 4 baris (`hdrHeight: 115 px`, `brandHeight: 94 px`). Memaksa nama resmi baru (83 karakter) di `320 px` akan mempertinggi header melampaui `140 px` dan mengganggu constraint `100svh` Hero.
- Pada `640 px–1279 px`, ruang teks tersedia `355 px–967 px`, sangat memadai untuk subjudul ringkas.
- Pada `1280 px–1535 px`, kontainer brand `260 px` (`textWidth: 191 px`) sudah berada di batas tinggi `78 px` (`80.56 px`).
- Pada `>= 1536 px` (`2xl:`), memperlebar kontainer brand menjadi `360 px` memberi ruang memadai bagi nama resmi lengkap tanpa mendesak 6 menu navigasi maupun `ComplaintCTA`.

---

## 2. Evaluation of 25 UX Principles & Laws

| # | Principle | Relevance | Existing Evidence | Proposed Application | Status | Verification |
|---|---|---|---|---|---|---|
| 1 | Jakob's Law | Tinggi | Logo & nama di kiri atas navbar, copyright di footer. | Pertahankan posisi logo & tautan beranda di kiri atas. | Applicable | Visual QA |
| 2 | Fitts's Law | Tinggi | Brand link `min-h-11` (`>= 44 px`). | Pertahankan area klik minimal `44 px` di semua viewport. | Applicable | Playwright `boundingBox` |
| 3 | Hick's Law | Tinggi | Navbar memuat 6 menu + Aksesibilitas + Pengaduan. | Tidak menambah item menu baru. | Applicable | Visual QA |
| 4 | Miller's Law | Sedang | Identitas dikelompokkan dalam 1 blok brand. | Kelompokkan `KOMDIGI` + nama + lokasi secara ringkas. | Applicable | Visual QA |
| 5 | Aesthetic-Usability Effect | Tinggi | Palet `#102F46`, `#006FB4`, `#C7942F`, `Noto Sans Variable`. | Pertahankan tipografi & warna institusional. | Applicable | Visual QA |
| 6 | Law of Proximity | Tinggi | Logo, garis pemisah, dan teks berada dalam 1 flex container. | Pertahankan `gap-2.5 sm:gap-3`. | Applicable | Visual QA |
| 7 | Law of Similarity | Sedang | Warna `heroMode` vs scrolled konsisten. | Pertahankan transisi warna `heroMode` pada semua varian. | Applicable | Visual QA |
| 8 | Law of Common Region | Sedang | Brand dibatasi container header. | Jaga `brandHeight` tetap proporsional dalam header. | Applicable | Playwright geometry |
| 9 | Law of Prägnanz | Tinggi | Mobile sempit butuh identitas singkat. | Gunakan `Balmon Pekanbaru` pada `< 640 px`. | Applicable | Visual QA |
| 10 | Law of Uniform Connectedness | Sedang | Seluruh brand dibungkus satu `<a>`. | Satu `<a href="/">` dengan `aria-label` lengkap. | Applicable | Unit test |
| 11 | Von Restorff Effect | Tinggi | `ComplaintCTA` merah `#9B0010` paling menonjol. | Brand tetap netral (`#17344A` / putih) tanpa menyaingi CTA. | Applicable | Visual QA |
| 12 | Serial Position Effect | Sedang | Identitas di awal (Navbar) & akhir (Footer). | Sinkronkan identitas di Navbar & Footer. | Applicable | Visual QA |
| 13 | Peak-End Rule | Sedang | Footer menampilkan identitas penuh di akhir halaman. | Tampilkan nama resmi lengkap pada copyright footer. | Applicable | Visual QA |
| 14 | Goal-Gradient Effect | Rendah | Tidak ada alur langkah pada branding. | — | Not applicable | — |
| 15 | Zeigarnik Effect | Rendah | Tidak ada tugas parsial pada branding. | — | Not applicable | — |
| 16 | Tesler's Law | Tinggi | Nama resmi panjang (83 karakter) tidak bisa dipaksakan 1 ukuran. | Gunakan Progressive Responsive Branding (Variant C / B / A). | Applicable | Multi-viewport QA |
| 17 | Doherty Threshold | Tinggi | Tanpa JS resize listener. | Gunakan murni CSS responsive classes (`sm:`, `2xl:`). | Applicable | Code inspection |
| 18 | Parkinson's Law | Rendah | Tidak terkait batas waktu. | — | Not applicable | — |
| 19 | Postel's Law | Rendah | Tidak ada input pengguna. | — | Not applicable | — |
| 20 | Occam's Razor | Tinggi | Komponen `Brand.svelte` sudah ada. | Perbarui `Brand.svelte` & tambah `institution.ts` saja. | Applicable | Code review |
| 21 | Pareto Principle | Tinggi | Navbar & Footer adalah titik identitas paling sering dilihat. | Prioritaskan Navbar (`Brand.svelte`), Footer, dan SEO metadata. | Applicable | Inventory |
| 22 | Cognitive Load | Tinggi | Mobile `320 px` akan sesak jika nama 83 karakter dipaksakan. | Kurangi teks visual mobile ke `Balmon Pekanbaru` (`hdrHeight: 73 px`). | Applicable | Visual QA |
| 23 | Chunking | Tinggi | Pemecahan `KOMDIGI` / nama / `Kelas I Pekanbaru`. | Struktur hierarki 2–3 baris jelas. | Applicable | Visual QA |
| 24 | Mental Model | Tinggi | Masyarakat mengenal istilah `Balmon Pekanbaru`. | Pertahankan `Balmon Pekanbaru` pada mobile & desktop menengah. | Applicable | Copy inspection |
| 25 | Selective Attention | Tinggi | Fokus hero tetap pada layanan & pengaduan. | Header mobile ringkas (`73 px`) menjaga hero `100svh` utuh. | Applicable | Visual QA |
