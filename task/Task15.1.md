
# TASK 15.1 — FINAL EDITORIAL SCOPE CORRECTION

**Project:** Balmon Pekanbaru
**Repository:** `D:\KERJA\magang hub\batch2\Balaimonitor\balmon-pekanbaru`

**Mode:** Targeted Implementation + Verification

## OBJECTIVE

Lanjutkan Task 15 berdasarkan hasil Final Quality Review.

Keputusan desain pengguna tetap:

- Narasi panjang menggunakan `text-align: justify`.
- Baris pertama menggunakan `text-indent: 1em`.
- Format sama pada mobile dan desktop.
- Teks pengantar pendek, microcopy, kartu, dan elemen UI tidak perlu menggunakan format editorial formal.

Implementasikan hanya koreksi yang sudah dikonfirmasi oleh audit.

## 1. MANDATORY SKILLS

Baca instruksi aktual pada `.agents/skills/` yang relevan, terutama:

- solid
- svelte-code-writer
- doubt-driven-development
- antislop-ui
- antislop-layoutmobile
- lighthouse
- software-architecture-design

Gunakan SOLID, KISS, dan minimal-diff implementation.

## 2. FIX M-15-01 — SELECTIVE EDITORIAL SCOPING

Perbaiki tiga komponen:

1. `src/routes/(beranda)/sections/02-role/About.svelte`
2. `src/routes/(beranda)/sections/04-coverage/WorkRegion.svelte`
3. `src/routes/profil/+page.svelte`

Hapus pemanggilan class `editorial-paragraph` hanya dari paragraf pengantar tunggal yang ditemukan pada audit.

Pertahankan:

- Warna teks.
- Font size.
- Font weight.
- Line-height.
- Margin dan spacing existing yang relevan.
- Responsive behavior.
- Struktur HTML.
- Data binding.

Pastikan paragraf menggunakan rata kiri tanpa first-line indent.

Jangan mengubah konten teks.

Jangan melakukan perubahan massal pada elemen `<p>` lainnya.

## 3. PRESERVE LONG-FORM EDITORIAL

Jangan mengubah format:

- `/publikasi/berita/[slug]`
- `/edukasi`

Pastikan `.editorial-copy` tetap menggunakan:

- `text-align: justify`
- `text-indent: 1em`
- `text-align-last: left`
- `line-height: 1.75`
- Paragraph spacing yang sudah ditetapkan Task 15.

Aturan tersebut harus tetap berlaku pada mobile dan desktop.

Jangan menerapkan media query yang mengubah alignment menjadi rata kiri.

Jangan mengubah canonical JSON.

## 4. DOCUMENTATION ACCURACY

Perbaiki referensi historis yang sudah tidak sesuai:

`docs/architecture/task14.1-remediation-report.md`

Jika script yang aktif adalah `task14.1-matrix.js`, sesuaikan referensi perintah eksekusi dari `.cjs` ke `.js`, dengan tetap menjaga catatan sejarah bila relevan.

Periksa:

`docs/architecture/task15-editorial-implementation-report.md`

Hapus klaim kepatuhan global "100% WCAG AA compliant" apabila tidak didukung audit seluruh kriteria.

Bedakan:

- Verified in tested scenarios.
- Partially verified.
- Not evaluated.

Jangan menganggap tidak ada horizontal overflow sudah cukup membuktikan WCAG 1.4.4 atau 1.4.10 sepenuhnya.

## 5. TARGETED VERIFICATION

Gunakan Playwright untuk memastikan:

- About, WorkRegion, dan Profil pengantar menggunakan `text-align: left`.
- Ketiganya memiliki `text-indent: 0`.
- Detail Berita dan Edukasi tetap `text-align: justify`.
- Detail Berita dan Edukasi tetap menggunakan indentasi `1em`.
- Perilaku berlaku pada mobile dan desktop.
- Text scaling Task 14 tetap berjalan.
- Tidak ada clipping atau overflow baru.

Jalankan:

```powershell
pnpm check
pnpm exec eslint .
pnpm test:unit -- --run
pnpm build
node scripts/data/validate.js
node scripts/data/test-provider-switching.js
git diff --check
```

Jalankan regression tests Task 14 dan Task 15 yang relevan.

Jangan mengubah atau menonaktifkan test agar terlihat lulus.

## 6. FINAL REPORT

Laporkan:

1. File yang berubah.
2. Perubahan sebelum dan sesudah.
3. Computed CSS pada lima area editorial.
4. Hasil pengujian mobile dan desktop.
5. Status regression tests.
6. Risiko keterbacaan justify pada 320px dengan skala 200%.
7. Dokumentasi yang diperbarui.
8. Status final Task 15.

Gunakan PASS / FAIL / BLOCKED / NOT_RUN.

Jangan membuat fitur aksesibilitas baru pada task ini.

Jangan melakukan commit, push, reset, clean, atau deployment.

**FINAL INSTRUCTION**

Selesaikan koreksi scope editorial secara minimal.

Pertahankan desain formal justify + first-line indent untuk narasi panjang pada mobile dan desktop.

Jangan melakukan redesign, refactor arsitektur, atau memodifikasi konten canonical.

Setelah validasi selesai, hentikan pekerjaan dan berikan laporan final.
