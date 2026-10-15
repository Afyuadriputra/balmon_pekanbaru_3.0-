
# TASK 14.1 — TARGETED ADAPTIVE TYPOGRAPHY REMEDIATION

## Balmon Pekanbaru — Implement Verified UI/UX Audit Findings

**Mode:** Implementation + Regression Testing
**Principles:** SOLID, KISS, Doubt-Driven Development, Evidence-Based Development, WCAG 2.2 AA

**Repository:**

`D:\KERJA\magang hub\batch2\Balaimonitor\balmon-pekanbaru`

### 01 — OBJECTIVE

Lanjutkan hasil audit Task 14.1 yang telah selesai.

Jangan mengulang audit menyeluruh dari awal. Gunakan hasil audit sebagai baseline, lalu verifikasi bagian kode terdampak sebelum memperbaikinya.

Tujuan utama:

Memastikan seluruh elemen teks yang relevan mengikuti pengaturan font 100%, 115%, 130%, dan 150%, dengan layout yang tetap adaptif dan mendukung resize text 200%.

Selesaikan empat defect:

- DEF-01: Hero QuickAccess vertical clipping — P1.
- DEF-02: Fixed pixel typography bypass — P2.
- DEF-03: MegaMenu right-side clipping — P2.
- DEF-04: FinalCTA premature truncation — P3.

Jangan melakukan redesign UI/UX.

### 02 — MANDATORY LOCAL SKILLS

Baca instruksi aktual setiap skill relevan di:

`.agents/skills/`

Prioritaskan:

- `solid`
- `software-architecture-design`
- `doubt-driven-development`
- `svelte-code-writer`
- `antislop-layoutmobile`
- `antislop-ui`
- `ui-ux-pro-max`
- `lighthouse`
- `microinteractions`
- `anti-prose-slop`

Gunakan Golden Ratio dan 25 Laws of UX hanya ketika membantu keputusan desain. WCAG, keterbacaan, dan ketahanan responsif tetap menjadi prioritas.

Jangan membuat abstraction layer baru tanpa alasan.

### 03 — DEF-01: HERO VERTICAL CLIPPING

File:

`src/routes/(beranda)/sections/01-intro/Hero.svelte`

Audit menemukan:

- `xl:h-svh` mengunci tinggi Hero.
- `overflow-hidden` memotong konten.
- QuickAccess keluar dari batas Hero ketika font diperbesar.
- Masalah direproduksi pada 1280×800 dan 1440×900.

Implementasikan perbaikan minimal.

Evaluasi perubahan:

`xl:h-svh` → `xl:min-h-svh`

Namun, jangan menganggap penggantian satu kelas pasti menyelesaikan masalah.

Periksa:

- Parent `Screen.svelte`.
- Hero inner layout.
- Background positioning.
- Absolute-positioned decorative elements.
- QuickAccess bottom boundary.
- Mobile dan desktop CTA.
- Scroll behavior.
- Viewport pendek.

Acceptance criteria:

1. QuickAccess tidak terpotong.
2. Hero dapat bertambah tinggi.
3. Semua CTA tetap bisa diklik.
4. Tidak ada konten tersembunyi akibat clipping.
5. Desain Hero pada skala 100% tidak mengalami regresi visual yang tidak diperlukan.

Uji khusus:

- 1280×800 pada 150%.
- 1440×900 pada 150%.
- 1280×800 pada 200%.
- Mobile 320px pada 150%.

### 04 — DEF-02: SYSTEMIC PIXEL TYPOGRAPHY BYPASS

Audit menemukan sekitar 194 deklarasi `text-[...px]` pada 39 file Svelte.

Masalah:

Ukuran font berbasis piksel absolut tidak mengikuti pembesaran `--reading-scale` yang diterapkan pada ukuran root.

Contoh:

`text-[11px]` tetap 11px meskipun pengguna memilih 150%.

Lakukan inventory aktual terhadap seluruh deklarasi tersebut sebelum mengubahnya.

Klasifikasikan:

**A. Essential readable text**

- Navigation label.
- Card title.
- Description.
- CTA label.
- Form label.
- Footer link.
- Statistics label.
- Contact details.

Harus mengikuti reading-scale.

**B. Secondary readable text**

- Eyebrow.
- Caption.
- Metadata.
- Date.
- Category.
- Badge.

Tetap harus terbaca dan mengikuti preferensi ukuran teks ketika membawa informasi.

**C. Decorative or non-text elements**

- Decorative marks.
- Artwork.
- Non-semantic graphical details.

Tidak otomatis memerlukan aturan yang sama.

Strategi implementasi:

1. Prioritaskan token tipografi Tailwind berbasis `rem`.
2. Pertahankan proporsi visual awal jika ukuran awal sudah memadai.
3. Jika membutuhkan ukuran presisi, gunakan nilai `rem` yang sepadan dengan baseline `px`.
4. Untuk teks yang terlalu kecil pada kondisi normal, evaluasi peningkatan ukuran minimum secara terukur.
5. Jangan mengubah font-size icon, dimensi gambar, atau elemen dekoratif secara mekanis.
6. Jangan membuat komponen pembungkus `<Text>` atau `<Heading>` baru hanya untuk migrasi token.
7. Jangan membuat global CSS override yang memaksa seluruh `font-size`.

Contoh:

`text-[11px]` dapat menjadi `text-[0.6875rem]` bila memang perlu mempertahankan ukuran awal 11px.

Tetapi ukuran 11px belum tentu cukup nyaman untuk teks informasi publik. Evaluasi konteksnya dan gunakan ukuran yang lebih mudah dibaca jika diperlukan.

Audit juga:

- Inline `font-size`.
- CSS declarations dalam komponen.
- Pixel-based clamp.
- Fixed typography pada shared shell.
- Third-party components.

Hindari mengganti ukuran teks secara massal tanpa menguji komponen.

Acceptance criteria:

- Teks informasi penting tidak mengabaikan pengaturan reading-scale.
- Semua perubahan mempertahankan semantic hierarchy.
- Layout dapat bertambah tinggi.
- Card dan grid tetap responsif.
- Tidak ada clipping atau overlap baru.
- Tidak ada kebutuhan horizontal scrolling pada keseluruhan dokumen akibat perubahan.

Tambahkan automated computed-font-size tests menggunakan Playwright.

Bandingkan nilai aktual pada 100%, 115%, 130%, dan 150%.

Perhatikan bahwa fluid typography dan `clamp()` tidak selalu meningkat secara linear pada setiap ukuran layar; uji perilaku yang sesuai dengan desain dan kontraknya.

Laporkan jumlah deklarasi yang dimigrasikan, yang tetap dipertahankan, serta alasan pengecualiannya.

### 05 — DEF-03: MEGAMENU VIEWPORT CLIPPING

Files:

`src/routes/_shell/Navbar.svelte`

`src/routes/_shell/MegaMenu.svelte`

Audit menemukan sisi kanan MegaMenu melewati batas viewport sekitar 12,8px.

Periksa:

- Width 920px.
- `left-1/2`.
- `-translate-x-1/2`.
- Navigation root alignment.
- Header overflow clipping.
- Dropdown portal atau positioning mechanism jika tersedia.
- Keyboard focus indicators.
- Dropdown shadow.
- Responsivitas.

Implementasikan solusi paling sederhana yang memastikan dropdown berada di dalam viewport.

Jangan sekadar menambahkan `max-width` apabila masalah sebenarnya berasal dari horizontal anchoring.

Solusi dapat berupa:

- Penyesuaian anchor.
- Alignment responsif.
- Width berdasarkan available space.
- Positioning constraints dari primitive navigasi yang tersedia.

Jangan mengubah `overflow-x: clip` menjadi aturan lain tanpa menguji konsekuensi visual dan interaksi.

Acceptance criteria:

- Dropdown tidak melewati batas kiri/kanan.
- Border dan radius terlihat utuh.
- Konten MegaMenu tetap terbaca.
- Focus ring tidak terpotong.
- Dropdown tidak tertutup header.
- Mouse dan keyboard navigation tetap berfungsi.
- Tidak terjadi document horizontal overflow.

Uji pada:

- 1024px.
- 1280px.
- 1440px.
- Text scale 100%, 150%, dan 200%.
- Menu Layanan.
- Menu Informasi Publik.
- Interaksi hover, click, Tab, dan Escape sesuai perilaku komponen.

### 06 — DEF-04: FINAL CTA TEXT TRUNCATION

File:

`src/routes/(beranda)/sections/07-connect/FinalCTA.svelte`

Audit menemukan judul menggunakan `truncate` sehingga teks terpotong pada mobile.

Hapus atau ganti aturan tersebut secara minimal.

Gunakan:

- Natural wrapping.
- Flexible height.
- Appropriate line-height.
- Responsive flex behavior.

Acceptance criteria:

- Judul lengkap terbaca.
- CTA tetap berada pada posisi logis.
- Tidak ada overlap.
- Tidak ada horizontal overflow.
- Layout desktop tetap rapi.

### 07 — FULL-SITE TYPOGRAPHY REGRESSION

Setelah perbaikan, jalankan matriks:

**Viewport widths:**

- 320px
- 375px
- 390px
- 768px
- 1024px
- 1440px

**Text scales:**

- 100%
- 115%
- 130%
- 150%

Uji seluruh 12 route yang ditemukan pada audit sebelumnya, termasuk dynamic article detail dan error route.

Untuk 200%, lakukan pengujian tambahan pada seluruh kategori halaman utama, bukan hanya `/profil`.

Verifikasi:

- Computed font-size changes.
- Text clipping.
- Element bounding boxes.
- Grid adaptation.
- Vertical content visibility.
- Button accessibility.
- Modal scrolling.
- MegaMenu boundaries.
- Header collisions.
- Card expansion.
- Navigation interaction.
- Footer readability.
- High contrast readability.

Jangan hanya mengukur `document.scrollWidth`.

Periksa elemen yang tersembunyi akibat `overflow: hidden` dan `overflow-x: clip`.

Bedakan skala teks internal dengan actual browser zoom. Jika browser zoom tidak diuji secara representatif, laporkan keterbatasannya.

### 08 — TESTING & REGRESSION

Jalankan seluruh test yang relevan:

```powershell
node scripts/data/validate.js
node scripts/data/test-provider-switching.js
pnpm test:unit -- --run
pnpm check
pnpm exec eslint .
pnpm build
git diff --check
git status --short
```

Jalankan Playwright Task 13 dan Task 14 serta test tambahan Task 14.1.

Tambahkan regression assertions khusus untuk:

- Hero vertical containment.
- QuickAccess visibility.
- MegaMenu boundary.
- FinalCTA wrapping.
- Computed font scaling.
- Keyboard navigation.
- AccessibilityPanel readability.

Gunakan screenshot sebelum/sesudah jika baseline tersedia.

Jangan menandai visual regression PASS tanpa membandingkan hasil visual.

Jangan menonaktifkan test untuk menghasilkan status PASS.

### 09 — DATA & ARCHITECTURE PROTECTION

Pertahankan:

- Task 11 Modular JSON.
- Task 12 Static/API Provider Switching.
- Task 13 Content Constraints.
- Task 14 Accessibility Engine.

Jangan mengubah:

- 22 canonical JSON.
- DTO.
- JSON Schema.
- API repositories.
- OpenAPI.
- Content mappers.
- Provider switching.

Jangan membuat backend, database, atau dashboard.

Jangan menambahkan dependency jika tidak diperlukan.

Jangan melakukan redesign visual secara menyeluruh.

Jangan melakukan commit, push, deployment, reset, atau clean.

### 10 — DOCUMENTATION

Perbarui dokumentasi Task 14 yang relevan.

Buat satu laporan khusus jika diperlukan:

`docs/architecture/task14.1-remediation-report.md`

Laporkan:

1. Empat defect beserta status final.
2. File yang berubah.
3. Jumlah dan klasifikasi migrasi token `px` → `rem`.
4. Perbedaan computed font-size.
5. Hasil Hero testing.
6. Hasil MegaMenu testing.
7. Hasil FinalCTA testing.
8. Hasil semua route dan viewport.
9. Hasil 200% text resize.
10. Hasil regression Task 11–14.
11. Masalah tersisa.
12. Bukti screenshot dan test.

Jika dokumentasi proyek atau knowledge base existing mencatat aturan tipografi atau implementasi Task 14, perbarui catatan yang relevan di lokasi yang sudah ada. Jangan membuat knowledge base baru.

Gunakan status:

- PASS
- FAIL
- BLOCKED
- NOT_RUN

### 11 — DEFINITION OF DONE

Task 14.1 hanya selesai apabila:

- QuickAccess tidak terpotong ketika font diperbesar.
- Seluruh teks penting mengikuti reading-scale.
- MegaMenu tidak keluar dari viewport.
- FinalCTA tidak memotong judul secara tidak perlu.
- Grid dan card menyesuaikan konten.
- Seluruh navigasi tetap dapat digunakan.
- Tidak ada informasi penting yang hilang akibat CSS clipping.
- Test 100%–150% lulus pada route dan viewport yang dicakup.
- Resize 200% diperiksa secara representatif dan keterbatasannya dijelaskan.
- Task 11–14 tidak mengalami regresi.
- Tidak ada perubahan canonical data.
- Semua kualitas dan keterbatasan dilaporkan berdasarkan bukti.

**FINAL INSTRUCTION**

Implementasikan hanya empat kategori defect yang ditemukan dalam audit.

Mulai dengan DEF-01, kemudian DEF-03, DEF-04, dan terakhir DEF-02 secara bertahap karena cakupannya lebih luas.

Setelah setiap tahap, lakukan regression test yang sesuai.

Jangan menggunakan perubahan CSS global untuk menyembunyikan defect lokal.

Jangan menyatakan seluruh website WCAG 2.2 AA compliant hanya karena perbaikan tipografi dan pengujian overflow telah lulus.

Selesaikan perbaikan secara presisi, terukur, dan dapat diaudit.
