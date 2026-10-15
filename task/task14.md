
# TASK 14 — ACCESSIBILITY & READING PREFERENCES

## Balmon Pekanbaru — Accessible Typography & Responsive UI Resilience

**Execution Mode:** Audit → Plan → Implement → Test → Verify → Document

**Project Root:**
`D:\KERJA\magang hub\batch2\Balaimonitor\balmon-pekanbaru`

**Technology Stack:** SvelteKit 2, Svelte 5, TypeScript, Tailwind CSS v4, shadcn-svelte, Lucide, pnpm, Vitest, Playwright.

---

# 01. ROLE & PRIMARY OBJECTIVE

Act as a Senior UI/UX Engineer, Accessibility Specialist, SvelteKit Architect, TypeScript Engineer, and Frontend Quality Engineer.

Implementasikan **Accessibility & Reading Preferences System** pada website publik Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru.

Tujuan utama adalah membantu pengguna yang sulit membaca teks kecil, termasuk pengguna dengan rabun dekat, lansia, dan pengguna dengan kebutuhan aksesibilitas visual.

Pengguna harus dapat:

1. Memperbesar ukuran teks.
2. Memperkecil ukuran teks ke tingkat sebelumnya.
3. Mengembalikan ukuran normal.
4. Mengaktifkan atau menonaktifkan kontras tinggi.
5. Menyimpan preferensi secara otomatis.
6. Menggunakan pengaturan pada seluruh halaman.
7. Menggunakan fitur melalui mouse, keyboard, dan layar sentuh.
8. Membaca konten lengkap tanpa teks atau komponen saling menimpa.

Prinsip utama:

**User-Controlled Typography → Adaptive Layout → Preserved Content → Accessible Experience.**

Jangan membuat redesign website.

Pertahankan identitas visual, warna brand default, struktur navigasi, dan komponen existing.

Task 14 harus melanjutkan fondasi Task 11, Task 12, dan Task 13 tanpa mengulang implementasinya.

---

# 02. MANDATORY LOCAL SKILLS

Sebelum melakukan perubahan, baca file `SKILL.md` aktual pada setiap direktori di:

`D:\KERJA\magang hub\batch2\Balaimonitor\balmon-pekanbaru\.agents\skills`

Inventaris skill yang diketahui:

- `anti-prose-slop`
- `antislop-layoutmobile`
- `antislop-ui`
- `caveman`
- `doubt-driven-development`
- `lighthouse`
- `microinteractions`
- `ponytail`
- `software-architecture-design`
- `solid`
- `svelte-code-writer`
- `ui-ux-pro-max`

Gunakan instruksi skill sesuai konteks sebenarnya.

Prioritas:

- `solid` untuk arsitektur dan separation of concerns.
- `software-architecture-design` untuk penempatan modul.
- `svelte-code-writer` untuk implementasi Svelte 5.
- `antislop-layoutmobile` untuk responsivitas.
- `antislop-ui` untuk konsistensi komponen.
- `ui-ux-pro-max` untuk hierarki dan usability.
- `lighthouse` untuk accessibility dan performance audit.
- `doubt-driven-development` untuk verifikasi asumsi.
- `microinteractions` untuk feedback interaktif yang halus.
- `anti-prose-slop` untuk label dan instruksi yang jelas.

Skill lain tetap dibaca dan digunakan jika relevan.

Jangan mengarang ketentuan skill yang belum diverifikasi.

Selalu gunakan SOLID, KISS, dan evidence-based development.

---

# 03. MANDATORY CODEBASE AUDIT

Sebelum implementasi, periksa:

- `src/routes/+layout.svelte`
- `src/routes/_shell/Navbar.svelte`
- `src/routes/_shell/MobileNav.svelte`
- `src/routes/_shell/MegaMenu.svelte`
- `src/routes/_shell/Footer.svelte`
- `src/app.css`
- `src/lib/internal.css`
- `src/lib/components/ui/`
- `src/routes/(beranda)/sections/`
- Seluruh page component pada `src/routes/`
- Dokumentasi Task 13
- Konfigurasi Tailwind dan typography yang digunakan.

Periksa:

- Apakah Navbar dan MobileNav dirender oleh root layout?
- Apakah global CSS telah memakai typography tokens?
- Apakah font menggunakan `px`, `rem`, `em`, atau `clamp()`?
- Apakah terdapat fixed height yang berisiko?
- Apakah komponen menggunakan `overflow-hidden` atau `line-clamp`?
- Apakah stylesheet Task 13 memiliki aturan global yang memengaruhi font scaling?
- Apakah komponen dialog/popover yang aksesibel sudah tersedia?
- Apakah proyek memiliki state management yang bisa digunakan tanpa menambah dependency?

Identifikasi masalah sebelum menulis kode.

Jangan menduplikasi implementasi existing.

---

# 04. ARCHITECTURE DESIGN

Gunakan struktur berikut sebagai rekomendasi awal, bukan keharusan jika audit menemukan struktur existing yang lebih tepat.

```text
src/
├── lib/
│   ├── accessibility/
│   │   ├── text-size.ts
│   │   └── preferences.svelte.ts
│   │
│   └── components/
│       └── accessibility/
│           └── AccessibilityPanel.svelte
│
├── routes/
│   ├── +layout.svelte
│   └── _shell/
│       ├── Navbar.svelte
│       └── MobileNav.svelte
│
└── app.css
```

### Separation of Concerns

**text-size.ts**

- Definisi opsi ukuran font.
- TypeScript types.
- Scale mapping.
- Pure utility functions.
- Tidak mengakses DOM atau localStorage.

**preferences.svelte.ts**

- Reactive preferences state.
- Load/save preferences.
- Reset logic.
- Browser-safe lifecycle.
- Preference synchronization.

**AccessibilityPanel.svelte**

- UI untuk pengaturan.
- Tombol A−, A+, Reset.
- Pengaturan high contrast.
- Accessible labels dan feedback.

**Root Layout**

- Menginisialisasi preferences per aplikasi/layout instance.
- Membagikan state melalui Svelte context atau mekanisme existing yang aman.
- Menempatkan satu panel global.
- Mengelola trigger dari Desktop Navbar maupun MobileNav.

**app.css**

- Typography CSS variables.
- Font scaling behavior.
- High contrast tokens.
- Focus styling jika dibutuhkan.

Jangan menyimpan fitur aksesibilitas pada `src/lib/contracts/`, `repositories/`, `data/`, atau `mappers/`.

Modul ini adalah UI preference, bukan content data contract.

---

# 05. TYPOGRAPHY SCALING SYSTEM

Implementasikan empat tingkat:

| Level            | Scale | Label        |
| ---------------- | ----- | ------------ |
| Normal           | 100%  | Normal       |
| Large            | 115%  | Besar        |
| Extra Large      | 130%  | Sangat Besar |
| Maximum Built-in | 150%  | Ekstra Besar |

Perilaku:

- A+ menaikkan ke tingkat berikutnya.
- A− menurunkan ke tingkat sebelumnya.
- Reset mengembalikan 100%.
- Level tidak boleh melampaui opsi yang didefinisikan.
- Ukuran aktif terlihat jelas.
- Perubahan berlaku segera tanpa reload.
- Pilihan aktif diumumkan secara aksesibel jika perlu.

Gunakan CSS custom properties dan relative font sizing.

Contoh pendekatan:

```css
:root {
  --reading-scale: 1;
}
```

Tetapi jangan langsung menggunakan satu formula untuk semua font tanpa audit.

Periksa interaksi dengan:

- Tailwind typography tokens.
- Utility `text-*`.
- `rem` dan `em`.
- Responsive `clamp()`.
- Custom hero font.
- Heading hierarchy.
- Mobile navigation.
- Existing `internal.css`.

Pilih strategi scaling paling sederhana yang benar-benar mencakup teks utama pada seluruh website.

**Jangan menggunakan `transform: scale()` untuk keseluruhan halaman.**

Jangan mengunci tinggi elemen sehingga teks terpotong ketika diperbesar.

Built-in control maksimum 150% bukan pembatas zoom browser.

Website tetap harus mendukung text resize hingga 200% dan browser zoom sesuai kriteria WCAG.

---

# 06. UI PLACEMENT — DESKTOP

Tempatkan akses utama pada:

`src/routes/_shell/Navbar.svelte`

Posisi:

- Bagian kanan Navbar.
- Berdekatan dengan kontrol utilitas lain jika tersedia.
- Tidak mengganggu logo atau navigasi utama.
- Tidak membuat header terlalu penuh.

Gunakan tombol dengan ikon Lucide `accessibility` dan teks "Aksesibilitas" apabila ruang tersedia.

Atur ukuran target sentuh yang nyaman, direkomendasikan setidaknya 44 × 44 CSS px bila memungkinkan.

Ketika diklik, buka panel pengaturan.

Panel harus:

- Ringkas.
- Mudah dipahami.
- Memiliki heading.
- Memiliki kontrol berkelompok.
- Memiliki affordance yang jelas.
- Dapat ditutup dengan Escape.
- Menggunakan fokus keyboard yang tepat.
- Memulihkan fokus ke tombol pembuka setelah ditutup.

Gunakan komponen Dialog/Popover yang sudah tersedia jika sesuai.

Jika komponen belum tersedia, pilih primitive aksesibel yang sederhana dan teruji; jangan membuat modal kompleks dari nol jika dapat dihindari.

Jangan menambahkan floating accessibility widget yang menghalangi konten.

---

# 07. UI PLACEMENT — MOBILE

Integrasikan pada:

`src/routes/_shell/MobileNav.svelte`

Prioritas:

1. Akses harus mudah ditemukan.
2. Tidak menutupi navigasi.
3. Tidak mengurangi area logo secara berlebihan.
4. Tidak menghasilkan horizontal overflow.
5. Tidak memerlukan gerakan hover.

Jika ruang header cukup, tampilkan ikon aksesibilitas sebagai trigger.

Jika ruang tidak cukup, tempatkan menu "Pengaturan Aksesibilitas" di dalam MobileNav dengan ikon.

Hindari menduplikasi panel atau preferences state.

Desktop dan mobile harus menggunakan sistem pengaturan yang sama.

Ketika font diperbesar, MobileNav boleh menyesuaikan tinggi dan susunannya.

Jangan menggunakan fixed-height yang memotong menu.

---

# 08. APPLY 25 LAWS & PRINCIPLES OF UX

Gunakan 25 hukum dan prinsip UX berikut sebagai kerangka evaluasi.

Jangan memaksakan setiap hukum menjadi fitur atau elemen visual baru.

Untuk setiap prinsip, tentukan apakah relevan dengan fitur accessibility, dan dokumentasikan penerapannya atau alasan `N/A`.

1. **Jakob's Law** — gunakan pola pengaturan yang familier.
2. **Hick's Law** — batasi pilihan agar keputusan sederhana.
3. **Fitts's Law** — tombol mudah dijangkau dan memiliki hit area cukup besar.
4. **Miller's Law** — kelompokkan informasi dalam unit yang mudah dipahami.
5. **Tesler's Law** — tangani kompleksitas teknis di balik UI sederhana.
6. **Doherty Threshold** — perubahan ukuran teks memberikan respons cepat.
7. **Aesthetic-Usability Effect** — tampilkan antarmuka rapi tanpa mengorbankan usability.
8. **Von Restorff Effect** — penanda pilihan aktif mudah dikenali.
9. **Law of Proximity** — kelompokkan tombol A−, A+, dan Reset.
10. **Law of Similarity** — pertahankan gaya kontrol yang konsisten.
11. **Law of Common Region** — kelompokkan pengaturan dalam panel yang jelas.
12. **Law of Uniform Connectedness** — hubungan kontrol dan status aktif mudah dipahami.
13. **Law of Prägnanz** — prioritaskan bentuk dan struktur sederhana.
14. **Figure-Ground Principle** — jaga kontras dan pemisahan visual yang jelas.
15. **Law of Closure** — gunakan ikon dan bentuk yang mudah dikenali.
16. **Serial Position Effect** — tempatkan tindakan paling penting pada posisi mudah ditemukan.
17. **Peak-End Rule** — berikan pengalaman akhir yang jelas dan nyaman.
18. **Zeigarnik Effect** — evaluasi apakah status pengaturan yang belum selesai perlu indikator; hindari menambahnya jika tidak relevan.
19. **Goal-Gradient Effect** — evaluasi relevansi; jangan menambahkan progress/gamification untuk fitur sederhana.
20. **Postel's Law** — toleran terhadap preferensi tersimpan yang tidak dikenal, tetapi tetap validasi input internal.
21. **Occam's Razor** — pilih solusi paling sederhana yang efektif.
22. **Pareto Principle** — prioritaskan kontrol yang menyelesaikan sebagian besar kebutuhan pengguna.
23. **Parkinson's Law** — hindari proses pengaturan bertele-tele.
24. **Chunking** — kelompokkan pengaturan ukuran teks dan kontras secara logis.
25. **Cognitive Load Principle** — minimalkan beban mental dan jargon teknis.

Jangan menambah fitur yang tidak diminta hanya untuk memenuhi 25 prinsip ini.

Deliverable tambahan:

`docs/architecture/task14-ux-principles.md`

Berisi matriks prinsip → keputusan desain → evidence → relevansi.

---

# 09. GOLDEN RATIO DESIGN PRINCIPLE

Terapkan Golden Ratio:

**φ = (1 + √5) / 2 ≈ 1.618**

Gunakan sebagai referensi proporsi visual ketika relevan, terutama untuk:

- Hierarki judul dan konten panel.
- Perbandingan ruang kontrol dan penjelasan.
- Whitespace dan keseimbangan visual.
- Ritme vertikal.
- Penataan grup pengaturan.

Golden Ratio bukan persyaratan WCAG dan bukan rumus wajib untuk seluruh ukuran.

Jangan memaksakan rasio 1:1.618 pada setiap komponen.

**Accessibility, readability, dan responsive behavior memiliki prioritas lebih tinggi daripada proporsi estetis.**

Jika proporsi golden ratio menghasilkan tombol terlalu kecil, teks terpotong, atau layout mobile kurang nyaman, prioritaskan usability.

Jangan mengubah desain global website hanya untuk menerapkan Golden Ratio.

---

# 10. HIGH CONTRAST MODE

Implementasikan opsi:

**Kontras Tinggi — On / Off**

Persyaratan:

- Kondisi aktif harus jelas.
- Teks dan background mudah dibedakan.
- Link tetap dapat dikenali.
- Tombol tetap terlihat.
- Focus indicator jelas.
- Disabled state tidak membingungkan.
- Ikon penting tetap terbaca.
- Chart dan infografis tidak kehilangan makna.

Target WCAG 2.2 AA:

- Normal text contrast minimal 4.5:1.
- Large text contrast minimal 3:1.
- Non-text UI contrast sesuai kriteria relevan, umumnya minimal 3:1.

Pertahankan desain dan warna default ketika mode kontras tinggi tidak aktif.

Gunakan CSS variables atau token tema jika mendukung.

Jangan mengubah semua elemen menjadi hitam-putih secara paksa apabila menyebabkan kehilangan informasi.

Pertimbangkan `prefers-contrast` dan `forced-colors` pada browser/OS, tanpa menimpa pilihan eksplisit pengguna secara tidak terduga.

---

# 11. PERSISTENCE & SSR SAFETY

Simpan preferensi pengguna menggunakan `localStorage`.

Gunakan key berversi yang jelas, misalnya:

`balmon:accessibility:v1`

Data yang disimpan minimal:

- `textSize`
- `highContrast`

Ketentuan:

- Tidak memerlukan backend.
- Tidak memerlukan akun.
- Tidak mengirimkan preferensi ke server.
- Aman pada SSR.
- Tidak mengakses `window`, `document`, atau `localStorage` saat server rendering.
- Tidak menggunakan shared mutable state antar-request.
- Validasi preferensi ketika dibaca dari storage.
- Fallback ke default jika nilai invalid.
- Tidak crash ketika localStorage tidak tersedia.
- Hindari hydration mismatch.

Jika memungkinkan, terapkan preferensi sebelum first meaningful paint agar teks tidak terlihat berubah ukuran setelah halaman muncul.

Namun, jangan menambahkan inline script yang melanggar kebijakan CSP atau membuat hydration bermasalah.

Verifikasi implementasinya.

---

# 12. RESPONSIVE GRID & COMPONENT RESILIENCE

Audit seluruh halaman existing ketika ukuran teks berubah.

Periksa:

- Hero.
- Quick Access.
- About.
- Functions.
- Services cards.
- Coverage.
- Map dan legend.
- Statistics.
- Charts.
- News cards.
- Organization.
- Education.
- Contact.
- Navbar.
- MegaMenu.
- MobileNav.
- Footer.
- Articles.
- Documents.
- Complaint forms.

Risiko yang harus ditangani:

- Text clipping.
- Horizontal overflow.
- Overlapping cards.
- Button label overflow.
- Navbar collision.
- Fixed-height clipping.
- Heading collisions.
- Unreadable table.
- Hidden content.
- Inaccessible controls.

Gunakan solusi minimal:

- `min-width: 0` pada konteks tepat.
- Flexible height.
- Responsive Grid/Flex.
- Text wrapping.
- Appropriate max-width.
- Grid adaptation.
- Responsive spacing jika dibutuhkan.

**Jangan mempertahankan jumlah kolom hanya demi menjaga tampilan tetap sama.**

Grid boleh berubah menjadi satu kolom ketika ukuran teks dan ruang tidak cukup.

Card boleh bertambah tinggi.

Informasi tidak boleh hilang.

Jangan mengandalkan `overflow: hidden` untuk menyembunyikan masalah.

Untuk konten penuh, jangan melakukan line-clamp yang menghilangkan akses informasi.

Pastikan konten resmi tetap dapat dibaca seluruhnya.

---

# 13. WCAG 2.2 AA REQUIREMENTS

Gunakan WCAG 2.2 AA sebagai standar penerimaan minimum untuk scope perubahan ini.

Audit khusus:

- 1.4.3 Contrast (Minimum).
- 1.4.4 Resize Text hingga 200%.
- 1.4.10 Reflow.
- 1.4.11 Non-text Contrast.
- 1.4.12 Text Spacing.
- 2.1.1 Keyboard.
- 2.4.7 Focus Visible.
- 2.4.11 Focus Not Obscured (Minimum).
- 2.5.8 Target Size (Minimum).
- 4.1.2 Name, Role, Value.

Uji reflow pada ruang setara 320 CSS px untuk konten scrolling vertikal, termasuk kondisi zoom yang relevan.

Jangan menonaktifkan browser zoom.

Jangan mengunci `user-scalable=no`.

Gunakan semantic HTML dan ARIA yang benar.

Jika kontrol menggunakan dialog:

- Implementasikan focus management.
- Keyboard escape.
- Accessible name.
- Fokus kembali ke trigger.
- Hindari keyboard trap.

Jika menggunakan popover non-modal, jangan memaksakan focus trap yang tidak sesuai polanya.

Dukung `prefers-reduced-motion` jika menambahkan transisi.

---

# 14. AUTOMATED TESTING

Gunakan Vitest existing untuk:

- Mapping text scale.
- Increase/decrease.
- Reset preferences.
- Invalid stored values.
- Storage unavailable.
- Contrast toggle.
- Default preference.
- State consistency.

Gunakan Playwright existing untuk:

- Desktop trigger.
- Mobile trigger.
- Opening/closing panel.
- Keyboard navigation.
- Escape behavior.
- Focus restoration.
- Text resizing.
- Contrast mode.
- Persistence after reload.
- Responsive layout.
- Long content readability.

Buat fixture ekstrem terpisah dari canonical JSON.

Jangan mengubah data resmi untuk test.

### Viewport Matrix

Uji viewport:

- 320 px.
- 375 px.
- 390 px.
- 768 px.
- 1024 px.
- 1440 px.

Uji font levels:

- 100%.
- 115%.
- 130%.
- 150%.

Tambahkan pengujian resize teks sampai 200%, serta browser zoom/reflow menggunakan mekanisme yang benar-benar merepresentasikan perilaku tersebut.

Jangan menyamakan `deviceScaleFactor` dengan browser zoom.

Jika pengujian zoom browser tidak dapat diotomasi secara representatif, catat sebagai manual test atau BLOCKED.

Periksa tidak ada clipping, overlap, kehilangan fungsi, atau scroll horizontal halaman yang tidak diperlukan.

Tabel dan visual kompleks boleh memiliki mekanisme scrolling sendiri bila memang dibutuhkan.

Jalankan automated accessibility scan jika tooling tersedia, tetapi jangan menganggap scan otomatis menjamin WCAG compliance menyeluruh.

---

# 15. REGRESSION PROTECTION

Task 14 tidak boleh merusak hasil Task 11–13.

Periksa:

- 22 canonical JSON tetap utuh.
- Delapan domain data tetap sama.
- Schema validator tidak berubah tanpa alasan.
- Static/API switching tetap aktif.
- Mapper tetap kompatibel.
- Soft content budget Task 13 tetap bekerja.
- Responsive protections Task 13 tetap berfungsi.
- Tidak ada API contract changes yang tidak diperlukan.

Jangan memodifikasi:

- Canonical JSON.
- Backend contract.
- Repository.
- DTO.
- OpenAPI.

Kecuali terdapat masalah langsung yang terbukti terkait accessibility dan telah didokumentasikan.

Task ini hanya berfokus pada UI preferences dan layout resilience.

---

# 16. REQUIRED VALIDATION COMMANDS

Gunakan perintah yang sesuai dengan repository:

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

Jalankan Playwright dengan preview atau web server yang tepat.

Catat exit code aktual.

Jangan menyatakan PASS jika command hanya dijalankan tanpa hasil yang diverifikasi.

Pastikan screenshot disimpan untuk membuktikan UI resilience.

Periksa tidak ada perubahan canonical data menggunakan Git diff atau checksum baseline.

Jangan melakukan push, deployment, reset, clean, atau commit tanpa persetujuan.

---

# 17. DOCUMENTATION DELIVERABLES

Buat atau perbarui:

```text
docs/architecture/
├── task14-accessibility-audit.md
├── task14-ux-principles.md
├── task14-implementation-report.md
└── task14-test-report.md
```

**Audit**

- Kondisi typography existing.
- Risiko grid.
- Navbar/MobileNav integration.
- Current focus behavior.
- Current accessibility gaps.

**UX Principles**

- 25 laws/principles relevance matrix.
- Golden Ratio decisions.
- Aksesibilitas sebagai prioritas.
- Rationale pemilihan UI.

**Implementation Report**

- Struktur modul.
- File changes.
- State management.
- Persistence.
- CSS typography strategy.
- Contrast behavior.
- SSR safety.

**Test Report**

- Unit tests.
- Browser test matrix.
- Accessibility audit.
- Resize 200%.
- Contrast checks.
- Mobile overflow.
- Screenshots.
- Remaining limitations.

---

# 18. QUALITY GATES

Gunakan status PASS, FAIL, BLOCKED, atau NOT_RUN.

| Gate   | Kriteria                              |
| ------ | ------------------------------------- |
| T14-01 | Local skills dibaca                   |
| T14-02 | Existing typography audit             |
| T14-03 | 25 UX principles evaluated            |
| T14-04 | Golden Ratio considered appropriately |
| T14-05 | Text scale controls work              |
| T14-06 | Reset works                           |
| T14-07 | High contrast works                   |
| T14-08 | Preferences persisted                 |
| T14-09 | SSR/hydration safe                    |
| T14-10 | Desktop Navbar integration            |
| T14-11 | MobileNav integration                 |
| T14-12 | Shared state/panel consistency        |
| T14-13 | 150% UI resilience                    |
| T14-14 | 200% text resize                      |
| T14-15 | WCAG reflow testing                   |
| T14-16 | Keyboard and focus management         |
| T14-17 | Color contrast                        |
| T14-18 | No canonical data changes             |
| T14-19 | Task 11–13 regression                |
| T14-20 | TypeScript and lint                   |
| T14-21 | Production build                      |
| T14-22 | Browser E2E and documentation         |

Setiap PASS wajib disertai evidence.

Jangan mengklaim semua WCAG 2.2 AA terpenuhi hanya berdasarkan satu automated scan.

---

# 19. STRICT NON-NEGOTIABLE RULES

1. Jangan redesign keseluruhan website.
2. Jangan membuat backend atau database.
3. Jangan mengubah data resmi.
4. Jangan mengubah API contract tanpa kebutuhan jelas.
5. Jangan menggunakan `transform: scale()` untuk seluruh halaman.
6. Jangan menghilangkan atau memotong teks lengkap.
7. Jangan menambahkan floating widget yang mengganggu konten.
8. Jangan membuat dua accessibility panel terpisah dengan state yang berbeda.
9. Jangan menggunakan fixed-height yang menyebabkan teks terpotong.
10. Jangan memaksakan Golden Ratio yang bertentangan dengan accessibility.
11. Jangan menambahkan dependency tanpa alasan.
12. Jangan membuat state global SSR yang tidak aman.
13. Jangan menghapus atau menonaktifkan browser zoom.
14. Jangan memperbaiki hasil tes dengan menyembunyikan elemen.
15. Jangan mengklaim compliance tanpa bukti.
16. Jangan melakukan Git reset, commit, push, atau deploy.
17. Jangan mengubah visual brand default secara tidak perlu.

Terapkan SOLID, KISS, dan Doubt-Driven Development.

---

# 20. DEFINITION OF DONE

Task 14 selesai ketika:

- Accessibility control tersedia pada desktop.
- Accessibility control tersedia pada mobile.
- Pengaturan memengaruhi seluruh halaman yang relevan.
- Skala 100%, 115%, 130%, 150% bekerja.
- Reset bekerja.
- High contrast bekerja.
- Preferensi tetap tersimpan setelah reload.
- SSR dan hydration aman.
- Grid dan layout adaptif terhadap pembesaran teks.
- Browser zoom dan text resize 200% tidak menghilangkan informasi atau fungsi.
- Keyboard navigation dan focus behavior benar.
- Responsive tests lulus pada viewport yang ditentukan.
- Tidak ada regresi data/API atau visual kritis.
- Seluruh quality gate memiliki status dan evidence.
- Dokumentasi lengkap.

**FINAL INSTRUCTION**

Mulai dari audit repository dan local skills.

Susun implementation plan singkat berdasarkan kode aktual, bukan asumsi.

Setelah itu implementasikan bertahap, lakukan pengujian, dan perbaiki masalah yang benar-benar ditemukan.

Pertahankan fondasi Task 11, Task 12, dan Task 13.

Jangan membuat ulang UI. Bangun fitur pengaturan aksesibilitas yang sederhana, profesional, responsif, dan mudah digunakan masyarakat.
