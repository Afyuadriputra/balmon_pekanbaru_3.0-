
# BALMON PEKANBARU — SKILL-DRIVEN UI/UX & PERFORMANCE REFINEMENT

## ROLE

Berperanlah sebagai Principal Frontend Engineer, Senior SvelteKit Architect, UI/UX Design Systems Specialist, Interaction Engineer, Accessibility Specialist, dan Web Performance Engineer.

Project:

`D:\KERJA\magang hub\batch2\Balaimonitor\balmon-pekanbaru`

Tugas kamu adalah melakukan **skill-driven engineering refinement** pada website Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru.

**TUJUAN UTAMA: MEMPERBAIKI KUALITAS IMPLEMENTASI TANPA MENGUBAH DESAIN YANG SUDAH ADA.**

Ini bukan redesign, rebranding, atau pengembangan fitur baru.

---

## 1. MANDATORY SKILL DISCOVERY

Saya sudah memasang skill berikut pada environment Antigravity:

- `anti-prose-slop`
- `antislop-layoutmobile`
- `antislop-ui`
- `caveman`
- `doubt-driven-development`
- `lighthouse`
- `microinteractions`
- `ui-ux-pro-max`

Temukan lokasi direktori skill aktual dari konfigurasi Antigravity. Jangan mengarang lokasinya.

**WAJIB membaca `SKILL.md` asli dari setiap skill sebelum memutuskan penggunaannya.**

Jika tersedia, baca referensi tambahan yang relevan.

Khusus `ui-ux-pro-max`, prioritaskan referensi:

- `data/stacks/svelte.csv`
- `data/stacks/shadcn.csv`
- `data/stacks/html-tailwind.csv`
- `data/ux-guidelines.csv`
- `data/ui-reasoning.csv`
- `data/motion.csv`
- `data/typography.csv`
- `references/pro-rules.md`
- `references/quick-reference.md`

Khusus `microinteractions`, baca referensi mengenai:

- Feedback patterns.
- Rules and states.
- Trigger design.
- Interaction loops.
- Case studies yang sesuai.

Gunakan script pencarian atau validasi resmi milik skill jika memang didokumentasikan dan relevan.

Jangan mengeksekusi script hanya berdasarkan nama file tanpa memahami instruksi dan efeknya.

Jangan memaksakan semua skill digunakan pada setiap komponen.

Jika terdapat rekomendasi antarskill yang bertentangan, prioritaskan preservasi desain, aksesibilitas, performa terukur, dan kestabilan fungsi existing.

---

## 2. DESIGN FREEZE — ABSOLUTE PRESERVATION

**DESAIN UI/UX EXISTING ADALAH BASELINE FINAL.**

Pertahankan:

- Apple-like Minimalism.
- Swiss Editorial Style.
- Institutional Government Design.
- Seluruh warna dan visual identity.
- Noto Sans Variable.
- Existing Golden Ratio compositions.
- Existing section layout.
- Existing card layout.
- Existing navigation structure.
- Existing border radius.
- Existing spacing hierarchy yang sudah benar.
- Existing images dan komposisinya.
- Existing animations dan micro-interactions yang fungsional.
- Editorial justify dan first-line indentation.
- Semua konten resmi.
- Semua statistik.
- Semua API.
- Semua routing.
- Seluruh business logic.

Warna identitas:

- Navy: `#102F46`
- Blue: `#006FB4`
- Cyan: `#01AFEE`
- Gold: `#C7942F`
- Background: `#F8FBFD`

**DILARANG:**

- Mengganti tema.
- Mengubah website menjadi gaya dashboard atau SaaS generik.
- Mengubah layout tanpa bukti masalah UX.
- Mengganti warna, font, atau bahasa visual.
- Mengubah seluruh card menjadi glassmorphism atau neumorphism.
- Menambah gradient dan shadow dekoratif.
- Menambah animasi hanya untuk memperindah.
- Mengubah isi tulisan resmi.
- Menghapus komponen interaktif.
- Mengubah perilaku navigasi.
- Menambah library tanpa kebutuhan teknis yang jelas.
- Melakukan rewrite arsitektur SvelteKit.

Perubahan visual hanya boleh berupa **perbaikan lokal yang terukur**, misalnya mencegah clipping, memperbaiki touch target, wrapping, atau focus visibility.

---

## 3. BASELINE & REPOSITORY AUDIT

Audit repository terbaru secara menyeluruh.

Periksa:

- `src/app.css`
- `src/lib/internal.css`
- `src/routes/+layout.svelte`
- `src/lib/actions/`
- `src/lib/motion/`
- `src/lib/components/ui/`
- `src/routes/_shell/`
- Homepage Section 01–07.
- Seluruh halaman internal.
- `package.json`
- Build configuration.
- Performance reports yang tersedia.
- Git status dan uncommitted changes.

Jangan menggunakan laporan lama sebagai kebenaran mutlak.

Baseline Phase 2 sebelumnya:

- Mobile Performance: 82.
- Desktop Performance: 99.
- Mobile FCP: 2852 ms.
- Mobile LCP: 3500 ms.
- Mobile TBT: 221 ms.
- Mobile CLS: 0.
- Accessibility: 96.
- Best Practices: 100.
- SEO: 100.

Setelah typography refinement pernah tercatat Mobile Performance 76 pada satu run.

Karena itu, lakukan pengukuran baseline terbaru sebelum mengimplementasikan perubahan.

Catat hasil median dari minimal tiga run dan kondisi pengujian.

---

## 4. PHASE A — MOBILE UX REFINEMENT

Gunakan skill:

- `antislop-layoutmobile`
- `antislop-ui`
- `ui-ux-pro-max`

Audit viewport:
360, 375, 390, 414, 430, 768, 1024, dan 1440px.

Fokus:

- Text wrapping.
- Readability.
- Touch target.
- Mobile grid composition.
- Horizontal overflow.
- Vertical rhythm.
- Heading hierarchy.
- Card alignment.
- Long role/job title handling.
- Button ergonomics.
- Mobile menu experience.
- Form usability.
- Content density.

Jangan mendesain ulang komponen yang sudah benar.

Identifikasi masalah aktual melalui browser inspection dan screenshot.

Perbaiki hanya masalah yang ditemukan.

---

## 5. PHASE B — COMPONENT & DESIGN SYSTEM CONSISTENCY

Gunakan skill:

- `ui-ux-pro-max`
- `antislop-ui`

Audit:

- Button variants.
- Card variants.
- Input.
- Badge.
- Accordion.
- Link.
- Navbar.
- Dropdown.
- Breadcrumb.
- Typography.
- Spacing.
- Border.
- Shadows.
- Focus states.

Pastikan seluruh komponen menggunakan design tokens existing secara konsisten.

Jangan mengubah karakter visual website.

Utamakan pengurangan duplikasi CSS dan perilaku yang tidak konsisten.

Jangan melakukan perubahan massal pada shadcn-svelte tanpa memahami dependency dan seluruh pemakaiannya.

---

## 6. PHASE C — PURPOSEFUL MICROINTERACTIONS

Gunakan skill:

- `microinteractions`
- `ui-ux-pro-max`

Audit seluruh interaction states:

- Default.
- Hover.
- Focus-visible.
- Active/pressed.
- Disabled.
- Expanded/collapsed.
- Selected.
- Loading, jika benar-benar dibutuhkan.
- Success/error feedback pada operasi nyata.

Komponen utama:

### Navbar

Pastikan Adaptive Transparent Navbar:

- Transparan pada Hero.
- Normal setelah meninggalkan Hero.
- Normal pada halaman internal.
- Tidak flicker.
- Tetap memiliki kontras yang memadai.
- Mobile menu dan MegaMenu tetap solid ketika terbuka.

### Section 03

Pastikan interaksi ServiceCard, accordion, dan CTA jelas.

Tidak boleh ada nested interactive elements yang tidak valid.

### Section 04

Pertahankan GeoJSON interactive map, dropdown wilayah, fallback kabupaten yang belum mempunyai poligon, dan selected state.

Tidak boleh ada forced scrolling saat memilih wilayah.

### Section 05

Pertahankan chart dan metrik sebagai visualisasi yang stabil.

Jangan menambahkan fake counter animation.

### Section 06

Berikan feedback yang jelas pada kartu berita dan video.

### Section 07

Pertahankan contact actions serta strategi click-to-load peta.

Gunakan native CSS transition jika cukup.

Hormati `prefers-reduced-motion`.

Jangan menambahkan autoplay animation atau decorative infinite motion.

---

## 7. PHASE D — PERFORMANCE ENGINEERING

Gunakan skill:

- `lighthouse`
- `doubt-driven-development`

**Setiap perubahan performance wajib mengikuti pola:**

Hypothesis → Evidence → Minimal Change → Measurement → Regression Check.

Investigasi:

- Critical rendering path.
- FCP bottlenecks.
- LCP Hero.
- TBT dan long tasks.
- SvelteKit hydration.
- Main thread activity.
- CSS style recalculation.
- Layout work.
- Font delivery.
- Image priority.
- Bundle size.
- Dynamic imports.
- Motion initialization.

Pertahankan optimasi sebelumnya jika terbukti bermanfaat.

Periksa risiko dari `content-visibility: auto`, terutama scroll jumping dan anchor navigation.

Jangan menghilangkan fitur atau interaksi untuk meningkatkan angka Lighthouse.

Jangan menonaktifkan SSR atau CSR secara global.

Jangan membuat arsitektur partial hydration baru tanpa persetujuan eksplisit.

Jangan mengejar skor dengan membuat konten penting tidak tampil.

---

## 8. PHASE E — EDITORIAL TYPOGRAPHY QA

Gunakan:

- `ui-ux-pro-max`
- `anti-prose-slop` hanya untuk evaluasi penyajian tulisan, jika sesuai SKILL.md.

Pertahankan seluruh konten resmi tanpa perubahan satu kata pun.

Audit implementasi:

- `.editorial-copy`
- `.editorial-paragraph`

Pastikan:

- Justify desktop hanya pada paragraf formal yang sesuai.
- Mobile tetap mudah dibaca.
- First-line indent tidak berlebihan.
- Heading, button, badge, card descriptions, dan captions tidak terdampak.
- Tidak ada word-spacing rivers atau hyphenation yang janggal.
- Jarak antarparagraf konsisten.

Jika skill merekomendasikan perubahan isi atau gaya bahasa, catat sebagai saran saja.

Jangan otomatis menulis ulang konten resmi.

---

## 9. PHASE F — REGRESSION & VISUAL FIDELITY

Gunakan browser automation jika tersedia.

Bandingkan screenshot sebelum dan sesudah pada viewport yang relevan.

Audit:

- Hero composition.
- Navbar transitions.
- Text hierarchy.
- Section spacing.
- Cards.
- GeoJSON map.
- Statistics.
- News.
- Footer.
- Internal pages.

Tidak boleh terjadi:

- Unintended layout redesign.
- Content overlap.
- Text clipping.
- Horizontal overflow.
- Missing content.
- Broken links.
- Unexpected scroll jumps.
- Visual regressions.
- Broken keyboard interactions.

Periksa pula:

- Accessibility.
- Focus indicators.
- Reduced motion.
- Color contrast.
- Navigation keyboard behavior.

Lakukan `pnpm check`, `pnpm build`, dan lint sesuai konfigurasi repository.

Jangan mengklaim PASS tanpa exit code atau hasil pemeriksaan yang nyata.

---

## 10. PERFORMANCE ACCEPTANCE

Target optimasi, bukan hasil yang boleh diasumsikan:

- Mobile Performance ≥90.
- Desktop Performance tetap ≥95.
- FCP ≤1800ms.
- LCP ≤2500ms.
- TBT ≤200ms.
- CLS ≤0.1.
- Accessibility ≥95.

Bandingkan nilai median minimal tiga Lighthouse run dengan kondisi yang konsisten.

Jika terjadi regresi, identifikasi penyebabnya dan evaluasi rollback hanya terhadap perubahan yang dibuat dalam fase ini. Jangan menimpa pekerjaan existing pengguna.

Jika seluruh fungsi dan UX sudah optimal tetapi target skor belum tercapai, laporkan keterbatasan secara jujur.

---

## 11. CHANGE CONTROL

Untuk setiap perubahan, buat catatan:

- Issue.
- Evidence.
- Skill yang digunakan.
- File yang diubah.
- Before state.
- After state.
- Performance impact.
- UX impact.
- Regression test.

Terapkan perubahan seminimal mungkin.

Tidak perlu mengubah komponen yang telah lulus audit.

Jangan melakukan git reset, git checkout, atau tindakan destruktif terhadap perubahan pengguna.

---

## 12. EXECUTION ORDER

Kerjakan dalam urutan berikut:

1. Baca dan pahami seluruh `SKILL.md`.
2. Pilih referensi skill yang relevan dengan stack aktual.
3. Audit repository dan ukur baseline.
4. Temukan masalah konkret.
5. Urutkan berdasarkan dampak serta risiko.
6. Terapkan perbaikan kecil secara bertahap.
7. Jalankan regression check setelah setiap kelompok perubahan.
8. Bandingkan screenshot sebelum/sesudah.
9. Ukur performance setelah implementasi.
10. Buat laporan final.

Jangan mengubah banyak area sekaligus sebelum dampak setiap perubahan dapat dievaluasi.

## FINAL REPORT

Berikan:

1. Skill yang digunakan dan alasannya.
2. Skill yang tidak digunakan dan alasannya.
3. Hasil audit UI/UX.
4. Hasil audit performance.
5. File yang berubah.
6. Perbaikan nyata yang berhasil diterapkan.
7. Before/after Lighthouse.
8. Before/after visual comparison.
9. Responsive dan accessibility test results.
10. Regression results.
11. Remaining issues.
12. Rekomendasi lanjutan yang didukung bukti.

**FINAL GOAL**

Meningkatkan kualitas engineering website Balmon Pekanbaru tanpa mengubah karakter desain yang sudah dibangun.

**Same Design. Better Engineering. Better Performance. Better Accessibility. Better Interaction.**

Jangan membuat website terlihat berbeda. Buat website yang sama menjadi lebih cepat, konsisten, mudah digunakan, dan stabil.
