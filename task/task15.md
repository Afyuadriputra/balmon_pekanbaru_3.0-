# TASK 15 — SELECTIVE FORMAL EDITORIAL TYPOGRAPHY IMPLEMENTATION

## Balmon Pekanbaru — Justified Text & First-Line Indentation

**Project:** `D:\KERJA\magang hub\batch2\Balaimonitor\balmon-pekanbaru`

**Mode:** Targeted Implementation, Validation & Regression Testing

### 01 — FINAL USER DESIGN DECISION

Hasil audit Task 15 sudah ditinjau.

Pengguna memutuskan untuk menerapkan gaya tipografi formal pada konten naratif panjang, dengan ketentuan berikut:

1. Paragraf menggunakan `text-align: justify`.
2. Baris pertama setiap paragraf menjorok menggunakan `text-indent`.
3. Format tersebut berlaku pada mobile dan desktop, tanpa breakpoint yang menonaktifkan justify atau indentasi.
4. Hanya diterapkan pada teks naratif panjang yang benar-benar relevan.
5. Deskripsi kartu, navigasi, hero, tombol, daftar, tabel, dan teks singkat tetap mengikuti alignment existing.
6. Konten lengkap harus tetap terbaca.
7. Kompatibilitas dengan Task 14 dan Task 14.1 wajib dipertahankan.

**Jangan mengganti keputusan desain ini secara diam-diam menjadi rata kiri pada mobile.**

Jika ditemukan konflik keterbacaan serius pada viewport tertentu, dokumentasikan masalahnya dan usulkan koreksi yang sesuai, bukan menyembunyikannya.

### 02 — MANDATORY SKILLS

Baca SKILL.md aktual yang relevan di `.agents/skills/`.

Prioritaskan:

- `ui-ux-pro-max`
- `antislop-ui`
- `antislop-layoutmobile`
- `lighthouse`
- `doubt-driven-development`
- `svelte-code-writer`
- `solid`
- `software-architecture-design`

Terapkan SOLID, KISS, WCAG 2.2, dan evidence-based development.

### 03 — USE EXISTING TASK 15 AUDIT

Gunakan laporan audit Task 15 sebagai baseline.

Audit sebelumnya mengidentifikasi:

- `.editorial-copy` pada artikel berita dan edukasi.
- `.editorial-paragraph` pada narasi tertentu.
- Penggunaan justify dan indentasi dengan paragraph spacing berlebihan.
- Risiko white-space rivers pada viewport sempit.

Jangan melakukan audit ulang seluruh aplikasi jika bukti yang tersedia sudah cukup.

Verifikasi source code terkini sebelum memodifikasi.

### 04 — TARGETED COMPONENTS

Evaluasi dan implementasikan hanya pada blok naratif panjang yang sesuai.

Prioritas:

**A. Detail Berita**

`src/routes/publikasi/berita/[slug]/+page.svelte`

Gunakan gaya formal pada isi artikel panjang.

**B. Edukasi**

`src/routes/edukasi/+page.svelte`

Terapkan pada bagian penjelasan edukasi yang memiliki narasi panjang, bukan label topik atau kartu.

**C. Profil**

`src/routes/profil/+page.svelte`

Gunakan pada narasi institusional panjang jika memang layak. Jangan otomatis menerapkan pada paragraf pengantar pendek.

**D. Beranda**

Evaluasi:

- `sections/02-role/About.svelte`
- `sections/04-coverage/WorkRegion.svelte`

Terapkan hanya jika narasinya cukup panjang dan konteks visualnya mendukung. Hindari indentasi yang mengganggu hubungan dengan heading dan komponen visual.

**E. PPID dan Layanan**

Pertahankan format existing kecuali terdapat blok penjelasan panjang yang jelas membutuhkan gaya editorial.

Jangan menggunakan jumlah kata sebagai satu-satunya penentu. Pertimbangkan jenis konten, struktur, dan panjang paragraf.

### 05 — EDITORIAL CSS POLICY

Gunakan arsitektur CSS existing di:

`src/app.css`

Pertahankan dan optimalkan kelas `.editorial-copy` jika memang sesuai.

Sebagai target awal:

```css
.editorial-copy > p {
	text-align: justify;
	text-indent: 1em;
	line-height: 1.75;
	overflow-wrap: break-word;
}

.editorial-copy > p + p {
	margin-top: 0.625em;
}
```

Ini adalah contoh kebijakan, bukan patch yang wajib diterapkan secara literal.

Sesuaikan dengan CSS existing agar tidak menciptakan duplikasi, konflik specificity, atau spacing ganda.

Gunakan aturan yang sama pada seluruh breakpoint.

Jangan menerapkan justify secara global pada seluruh `<p>`.

Untuk paragraf panjang yang berdiri sendiri, gunakan class selektif jika diperlukan.

Jangan memaksakan indentasi pada deskripsi UI pendek.

Gunakan `em` dan `rem` yang mengikuti pengaturan ukuran font.

Jangan menggunakan spasi manual untuk membuat indentasi.

Jangan menggunakan `text-justify: inter-character` untuk memaksakan distribusi karakter.

Jangan mengandalkan `hyphens: auto` sebagai jaminan pemenggalan Bahasa Indonesia. Verifikasi perilakunya pada browser yang diuji.

### 06 — MOBILE & DESKTOP CONSISTENCY

Pada mobile dan desktop, properti inti harus sama:

- `text-align: justify`
- `text-indent: 1em`
- Line-height editorial yang konsisten.
- Spacing antarparagraf yang proporsional.

Jangan membuat media query yang mengubah paragraf editorial menjadi `text-align: left` atau `text-indent: 0` pada mobile.

Namun, lebar kontainer, padding, dan susunan grid boleh tetap responsif.

Uji pada viewport:

- 320px
- 375px
- 390px
- 768px
- 1024px
- 1440px

Dan skala font:

- 100%
- 115%
- 130%
- 150%

Tambahkan pemeriksaan 200% untuk artikel dan narasi panjang.

Periksa:

- Jarak antarkata ekstrem.
- White-space rivers.
- Word wrapping.
- Clipping.
- Overflow.
- Heading collisions.
- Paragraph spacing.
- Reading measure.
- Full content visibility.

Jika justify menimbulkan masalah keterbacaan, dokumentasikan contoh, ukur dampaknya, serta ajukan mitigasi yang tetap menghormati keputusan desain pengguna.

### 07 — ACCESSIBILITY SAFEGUARDS

WCAG 2.2 AA tetap menjadi target.

Pahami bahwa WCAG 1.4.8 Visual Presentation adalah kriteria AAA yang menghendaki adanya cara menampilkan teks tanpa justified alignment.

Oleh karena itu:

- Jangan mengklaim AAA compliance tanpa mekanisme alternatif yang sesuai.
- Evaluasi kemungkinan menambahkan preferensi rata kiri sebagai opsi aksesibilitas pada fase terpisah.
- Jangan menambah kontrol atau mengubah AccessibilityPanel pada task ini tanpa persetujuan.
- Pertahankan user-controlled font scaling dan high contrast mode yang sudah berfungsi.

### 08 — PROTECT EXISTING UI

Jangan memodifikasi:

- Navbar desktop.
- MobileNav.
- MegaMenu.
- Hero visual.
- Cards.
- Buttons.
- Charts.
- Forms.
- Canonical JSON.
- API contracts.
- Repository providers.
- DTO.
- Mappers.

Kecuali terdapat alasan teknis langsung yang terbukti diperlukan untuk implementasi Task 15.

Jangan membuat shared typography framework baru.

Jangan melakukan redesign.

### 09 — VALIDATION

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

Gunakan Playwright untuk memastikan:

1. Paragraf editorial terpilih menggunakan computed `text-align: justify`.
2. `text-indent` bernilai positif dan proporsional dengan font.
3. Properti berlaku pada mobile dan desktop.
4. Teks pendek tetap mempertahankan alignment existing.
5. Artikel dan edukasi tidak mengalami clipping.
6. Semua paragraf tetap dapat dibaca sepenuhnya.
7. Text scaling Task 14 tidak mengalami regresi.

Simpan bukti before/after untuk viewport representatif.

### 10 — REPORTING

Buat:

`docs/architecture/task15-editorial-implementation-report.md`

Laporkan:

- Komponen yang diubah.
- Komponen yang sengaja tidak diubah.
- Alasan pemilihan narasi panjang.
- CSS rules yang diterapkan.
- Hasil uji mobile dan desktop.
- Hasil pembesaran font 150% dan 200%.
- Masalah word spacing jika ditemukan.
- Screenshot evidence.
- Status regression tests.
- Risiko aksesibilitas yang tersisa.

Gunakan PASS / FAIL / BLOCKED / NOT_RUN berdasarkan bukti.

### 11 — DEFINITION OF DONE

Task 15 selesai jika:

- Teks naratif panjang yang relevan menggunakan justify.
- Baris pertama paragraf menjorok secara konsisten.
- Mobile dan desktop menerapkan aturan editorial yang sama.
- UI microcopy dan teks ringkas tidak ikut berubah.
- Tidak ada layout rusak atau konten hilang.
- Pengaturan font Task 14 dan 14.1 tetap bekerja.
- Konten canonical tidak berubah.
- Regression tests lulus.
- Dokumentasi dan bukti pengujian tersedia.

Jangan melakukan commit, push, reset, clean, atau deployment.

**FINAL INSTRUCTION**

Implementasikan gaya paragraf formal secara selektif berdasarkan audit Task 15 dan keputusan desain pengguna.

Utamakan konsistensi, keterbacaan, dan integritas desain existing.

Jangan mengubah persyaratan justify + first-line indent pada mobile dan desktop tanpa melaporkan konflik atau meminta keputusan pengguna.
