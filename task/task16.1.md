
# TASK 16.1 — NAVIGATION UI/UX REFINEMENT & SUBMENU ICON INTEGRATION

**MODE: IMPLEMENTATION + VISUAL QA + REGRESSION TESTING**

**PROJECT:** Website Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru

**REPOSITORY:**
`D:\KERJA\magang hub\batch2\Balaimonitor\balmon-pekanbaru`

**TECH STACK:**

- SvelteKit 2
- Svelte 5
- TypeScript
- Tailwind CSS v4
- Bits UI / shadcn-svelte
- `@lucide/svelte`
- Playwright
- Vitest

## 01 — OBJECTIVE

Act as a Senior UI/UX Designer, SvelteKit Architect, Accessibility Engineer, and QA Engineer.

Implementasikan penyempurnaan Navbar berdasarkan hasil audit Task 16, sekaligus menambahkan ikon kontekstual pada seluruh submenu.

Tujuan:

1. Meningkatkan keterbacaan Navbar desktop.
2. Memperbaiki accessibility navigation.
3. Mengoptimalkan positioning MegaMenu.
4. Memperbaiki kontras active indicator.
5. Menambahkan ikon relevan pada seluruh submenu MegaMenu desktop.
6. Menambahkan ikon yang sama pada seluruh submenu MobileNav.
7. Mempertahankan ikon menu utama mobile yang sudah ada.
8. Mempertahankan menu utama desktop tanpa ikon.
9. Memastikan seluruh interaksi, navigasi, dan state tetap berjalan normal.
10. Menghindari redesign, duplikasi kode, dan regresi.

**Keputusan desain final:**

- Desktop primary navbar: TEXT ONLY.
- Desktop MegaMenu: ICON + LABEL.
- Mobile primary navigation: EXISTING ICON + LABEL.
- Mobile submenu: ICON + LABEL.
- Semua ikon berasal dari `@lucide/svelte`.
- Tidak menggunakan library baru.
- Tidak mengubah isi atau tujuan URL navigasi tanpa alasan bug yang terbukti.

---

## 02 — MANDATORY LOCAL SKILLS

Sebelum menulis kode, inspeksi direktori:

`.agents/skills/`

Baca isi `SKILL.md` yang benar-benar tersedia dan relevan.

Prioritaskan:

**Design & UX**

- `ui-ux-pro-max`
- `antislop-ui`
- `antislop-layoutmobile`
- `microinteractions`
- `anti-prose-slop`

**Engineering**

- `svelte-code-writer`
- `solid`
- `software-architecture-design`
- `doubt-driven-development`

**Quality Assurance**

- `lighthouse`

Gunakan prinsip:

- SOLID
- KISS
- DRY
- Doubt-Driven Development
- Progressive Disclosure
- Visual Hierarchy
- Gestalt Principles
- Fitts's Law
- Hick's Law
- Jakob's Law
- Nielsen's Usability Heuristics
- WCAG 2.2 AA
- Responsive Design
- Accessibility First

Gunakan 25 Laws of UX dan Golden Ratio hanya ketika benar-benar relevan.

Jangan menerapkan proporsi dekoratif secara paksa.

Jangan mengarang isi skill yang tidak ditemukan.

---

## 03 — INSPECT EXISTING SOURCE BEFORE IMPLEMENTATION

Baca dan pahami:

```text
src/
├── routes/
│   ├── +layout.svelte
│   └── _shell/
│       ├── Navbar.svelte
│       ├── MegaMenu.svelte
│       ├── MobileNav.svelte
│       ├── Brand.svelte
│       ├── ComplaintCTA.svelte
│       └── data/
│           └── navigation.ts
├── lib/
│   ├── accessibility/
│   │   └── preferences.svelte.ts
│   └── motion/
│       └── config.ts
└── app.css
```

Periksa laporan audit Task 16 jika tersedia.

Verifikasi struktur komponen aktual, terutama:

- `NavigationMenu.Root`
- `NavigationMenu.Trigger`
- `NavigationMenu.Viewport`
- `Dialog.Root`
- State MobileNav
- Active link matching
- Shared navigation contract
- Existing Lucide imports
- Svelte 5 runes
- Text scaling preferences
- CSS breakpoint `xl`

Jangan mengganti keseluruhan komponen jika perubahan kecil sudah cukup.

---

## 04 — DESKTOP NAVBAR TYPOGRAPHY REFINEMENT

**Target:**
`src/routes/_shell/Navbar.svelte`

Audit menemukan ukuran font menu utama sekitar 11px pada desktop 1280–1535px.

Tingkatkan keterbacaan dengan target awal:

- Desktop 1280px: sekitar 13px.
- Desktop 1536px+: sekitar 14px.
- Font weight tetap proporsional.
- Line-height nyaman.
- Label tidak terpotong.
- Spacing tetap seimbang.

Jangan langsung menggunakan nilai final tanpa menguji lebar Navbar.

Periksa total lebar:

- Brand.
- Seluruh menu utama.
- Chevron.
- Aksesibilitas.
- CTA Pengaduan.
- Gap dan padding.

**PENTING:**

Jangan mengubah breakpoint `xl` menjadi `lg` pada task ini.

Pada 1024–1279px, pertahankan MobileNav existing.

Desktop Navbar harus tetap bersih tanpa ikon dekoratif pada menu utama.

---

## 05 — MEGAMENU POSITIONING REFINEMENT

**Target:**

- `Navbar.svelte`
- `MegaMenu.svelte` jika diperlukan

Audit Task 16 menemukan MegaMenu 860px pada viewport 1280px hanya menyisakan jarak kanan sekitar 17.2px.

Optimalkan horizontal positioning agar:

- Tidak melewati viewport.
- Memiliki safe margin yang proporsional.
- Tidak terpotong parent overflow.
- Tidak bergeser ketika submenu berbeda dibuka.
- Tetap selaras dengan komposisi navbar.
- Tidak menabrak header atau CTA.
- Stabil pada text scaling 150% dan 200%.

Pertahankan:

- Komposisi MegaMenu dua kolom.
- Deskripsi pengantar di panel kiri.
- Daftar submenu di panel kanan.
- Trigger dan interaksi Bits UI.
- Existing hover behavior.
- Escape handling.
- Keyboard navigation.

Jangan memperkenalkan floating menu library baru.

Jangan menggunakan position hacks tanpa pembuktian browser.

---

## 06 — SUBMENU ICON DESIGN SYSTEM

Gunakan `@lucide/svelte` existing.

Seluruh ikon harus:

- Memiliki makna relevan.
- Menggunakan stroke konsisten.
- Memiliki ukuran proporsional.
- Selalu ditemani label teks.
- Tidak menjadi satu-satunya penanda navigasi.
- Tidak menggunakan warna acak.
- Tidak menambah visual clutter.
- Tidak mengganggu layout mobile.

### A. Profil

| Submenu             | Icon Lucide    |
| ------------------- | -------------- |
| Profil Balmon       | `Landmark`   |
| Tentang Balmon      | `Info`       |
| Visi & Misi         | `Target`     |
| Tugas & Fungsi      | `ListChecks` |
| Struktur Organisasi | `Network`    |
| Wilayah Kerja       | `MapPinned`  |

### B. Layanan

| Submenu               | Icon Lucide              |
| --------------------- | ------------------------ |
| Semua Layanan         | `LayoutGrid`           |
| Portal Layanan Resmi  | `AppWindow`            |
| Pengukuran Spektrum   | `ScanSearch`           |
| Konsultasi            | `MessagesSquare`       |
| Sertifikasi Perangkat | `BadgeCheck`           |
| FAQ                   | `CircleHelp`           |
| Pengaduan Gangguan    | `MessageSquareWarning` |

Catatan: `AppWindow` dipilih untuk Portal Layanan Resmi karena URL sekarang merupakan anchor internal `/layanan#portal-resmi`, bukan tautan keluar. Jangan menggunakan ikon `ExternalLink` jika perilakunya bukan membuka situs eksternal.

### C. Informasi Publik

| Submenu          | Icon Lucide        |
| ---------------- | ------------------ |
| Informasi Publik | `Files`          |
| PPID             | `FolderOpen`     |
| Regulasi         | `Scale`          |
| Standar Layanan  | `ClipboardCheck` |
| Laporan          | `FileText`       |

### D. Publikasi

| Submenu           | Icon Lucide       |
| ----------------- | ----------------- |
| Portal Publikasi  | `PanelsTopLeft` |
| Berita & Kegiatan | `Newspaper`     |
| Edukasi Spektrum  | `BookOpen`      |

**TOTAL: 21 SUBMENU ICONS.**

Verifikasi seluruh nama export berdasarkan versi `@lucide/svelte` yang terpasang.

Jika ada ikon tidak tersedia, pilih padanan paling dekat berdasarkan makna dan dokumentasikan alasan substitusi.

---

## 07 — SHARED ICON REGISTRY ARCHITECTURE

**Target files:**

```text
src/routes/_shell/
├── Navbar.svelte                [MODIFY]
├── MegaMenu.svelte              [MODIFY]
├── MobileNav.svelte             [MODIFY]
└── data/
    ├── navigation.ts            [MODIFY]
    └── navigation-icons.ts      [NEW, IF APPROPRIATE]
```

Gunakan `navigation.ts` sebagai single source of truth untuk struktur menu.

Tambahkan metadata ikon submenu pada `NavigationChild`.

Contoh konseptual:

```typescript
export type NavigationChild = {
  label: string;
  href: string;
  icon: NavigationChildIcon;
};
```

Rekomendasi arsitektur:

- `navigation.ts` menyimpan label, href, dan semantic icon key.
- `navigation-icons.ts` menyimpan registry semantic icon key ke Lucide component.
- `MegaMenu.svelte` merender ikon berdasarkan metadata.
- `MobileNav.svelte` menggunakan metadata yang sama.
- `Navbar.svelte` tidak menampilkan ikon menu utama.

Utamakan TypeScript type safety.

Idealnya, definisikan key ikon dari registry secara type-safe sehingga penambahan ikon baru tidak membutuhkan sinkronisasi beberapa union type manual.

Gunakan `import type` bila tepat agar `navigation.ts` tidak membawa komponen presentasional sebagai runtime dependency.

Jangan membuat dua registry submenu terpisah untuk desktop dan mobile.

Pertahankan metadata `mobileIcon` yang sudah ada untuk menu utama mobile.

Tidak perlu mengubah nama properti existing hanya untuk mengikuti preferensi arsitektur baru.

Jangan membuat dependency atau abstraction layer tambahan yang tidak diperlukan.

---

## 08 — DESKTOP MEGAMENU ICON UI

**Target:**
`src/routes/_shell/MegaMenu.svelte`

Susunan submenu:

```text
┌──────────────────────────────────────┐
│ [Icon]  Nama Submenu                 │
│         Deskripsi (jika sudah ada)   │
└──────────────────────────────────────┘
```

Gunakan aturan awal:

- Icon size: 18–20px.
- Stroke width: sekitar 1.8.
- Gap icon–label: 10–12px.
- Alignment: flex-start atau center sesuai tinggi label.
- Label tetap prioritas utama.
- Icon color: muted navy/slate.
- Hover/active: existing brand blue.
- Icon container: optional, subtle neutral background.
- Hover feedback: ringan.
- Active state: jelas.
- Focus-visible: tetap tampak.

Jika menggunakan kotak ikon:

- Ukuran ringkas dan konsisten.
- Radius sesuai design system.
- Tidak menggunakan shadow berlebihan.
- Tidak memakai gradient dekoratif.
- Tidak menambah card border berlapis.

Jangan mengubah MegaMenu menjadi kumpulan kartu besar jika layout existing lebih cocok.

**Penting:** jumlah submenu Profil dan Layanan cukup banyak. Pastikan ikon tidak membuat grid terlalu padat atau menambah tinggi panel secara tidak proporsional.

---

## 09 — MOBILE SUBMENU ICON UI

**Target:**
`src/routes/_shell/MobileNav.svelte`

Tambahkan ikon pada seluruh submenu yang berada dalam accordion.

Format:

```text
Profil                         Chevron
   ├── [Icon] Profil Balmon
   ├── [Icon] Tentang Balmon
   ├── [Icon] Visi & Misi
   ├── [Icon] Tugas & Fungsi
   ├── [Icon] Struktur Organisasi
   └── [Icon] Wilayah Kerja
```

Aturan desain awal:

- Icon size: 17–18px.
- Stroke width: sekitar 1.8.
- Gap ikon–label: 10–12px.
- Default: muted.
- Active: brand blue.
- Icon container: tidak perlu kotak terpisah.
- Text wrapping: diperbolehkan.
- Touch target: pertahankan minimal 44px.
- Active indication: tidak bergantung pada warna saja.
- Chevron parent: tetap berfungsi.

Pertahankan:

- Ikon menu utama existing.
- Single-open accordion.
- `openSection` state.
- Dialog Bits UI.
- Scroll lock.
- Focus management.
- `inert` pada submenu tertutup.
- Overlay close.
- Escape close.
- CTA Pengaduan.
- Accessibility trigger.
- Drawer width existing.

Jika ikon baru dan `ArrowRight` existing membuat submenu terlalu ramai, evaluasi penyederhanaan trailing arrow hanya pada submenu mobile.

Jangan menghilangkan affordance navigasi tanpa bukti UX.

Tidak boleh menambah ikon ke header desktop menu utama.

---

## 10 — ACCESSIBILITY: SKIP TO CONTENT

**Target:**
`src/routes/+layout.svelte`

Implementasikan mekanisme "Lewati ke konten utama".

Ketentuan:

- Tautan pertama dalam urutan fokus keyboard, sebelum Navbar.
- Tersembunyi secara visual saat tidak difokuskan.
- Terlihat jelas saat menerima keyboard focus.
- Kontras memenuhi target.
- Fokus dapat berpindah ke awal konten utama.
- Target ID harus unik.
- Tidak menyebabkan nested `<main>`.
- Tidak merusak layout existing.
- Tidak mengubah struktur route.

**PENTING:** Periksa struktur root layout dan komponen halaman aktual.

Jika setiap halaman sudah memiliki `<main>`, gunakan pendekatan yang mempertahankan semantik HTML valid.

Jangan membungkus semua halaman dengan `<main>` tambahan tanpa audit.

Pastikan sticky Navbar tidak menutupi target skip link.

Periksa navigasi keyboard setelah skip link digunakan.

---

## 11 — ACTIVE INDICATOR CONTRAST

**Target:**

- `Navbar.svelte`
- `MobileNav.svelte` hanya jika diperlukan

Audit mencatat penanda aktif emas `#C7942F` memiliki kontras yang relatif rendah terhadap putih.

Evaluasi solusi minimal:

- Darker gold yang masih cocok dengan branding.
- Atau existing Komdigi blue jika secara visual lebih harmonis.

**Preferensi desain:**
Pertahankan identitas gold sebagai accent jika memungkinkan.

Tidak perlu mengganti semua elemen emas di website.

Perbaiki hanya indikator yang membutuhkan peningkatan kontras.

Pastikan active state juga dapat dikenali dari background, weight, underline, atau bentuk indikator.

Jangan hanya bergantung pada perubahan warna.

---

## 12 — PRESERVE NAVIGATION INFORMATION ARCHITECTURE

Jangan menghapus atau mengubah secara otomatis:

- Menu induk.
- Menu anak.
- Label.
- URL.
- Hash anchor.
- Query parameter.
- Urutan navigasi.
- Tautan "Lihat Semua".

Audit Task 16 menemukan beberapa tautan duplikatif dan navigasi silang Wilayah Kerja.

**Masalah tersebut ditunda ke evaluasi Task 16.2.**

Fokus Task 16.1 adalah:

- UI/UX refinement.
- Accessibility.
- MegaMenu positioning.
- Submenu icon integration.

Jangan melakukan Information Architecture redesign.

---

## 13 — RESPONSIVE VALIDATION

Uji viewport:

| Width  | Fokus            |
| ------ | ---------------- |
| 320px  | Small mobile     |
| 375px  | Mobile           |
| 390px  | Modern mobile    |
| 768px  | Tablet           |
| 1024px | Compact laptop   |
| 1279px | Before xl        |
| 1280px | Desktop xl       |
| 1440px | Standard desktop |
| 1536px | Large desktop    |

Uji reading scale:

- 100%
- 115%
- 130%
- 150%

Targeted stress test:

- 200%

Periksa:

- Navbar width.
- Logo collision.
- CTA collision.
- MegaMenu viewport clipping.
- Icon alignment.
- Text wrapping.
- Mobile drawer scrolling.
- Hidden submenu focus.
- Overlay and z-index.
- Touch targets.
- Active state.
- Contrast.
- Horizontal overflow.
- Reduced motion.

Bedakan text scaling sistem dengan native browser zoom.

Jangan membuat klaim kepatuhan WCAG menyeluruh hanya berdasarkan pengujian viewport.

---

## 14 — INTERACTION TESTING

### Desktop

Uji:

1. Hover Profil membuka MegaMenu.
2. Pointer berpindah dari trigger ke panel tanpa flicker.
3. Ikon submenu tampil sesuai label.
4. Klik submenu membuka tujuan yang benar.
5. Keyboard Tab/Enter/Space/Escape tetap berfungsi sesuai semantik komponen.
6. MegaMenu tidak terpotong pada 1280px.
7. Active indicator akurat.
8. Menu desktop utama tidak memiliki ikon.
9. Navbar tetap responsif terhadap scroll/heroMode.

### Mobile

Uji:

1. Hamburger membuka drawer.
2. Profil accordion dapat dibuka.
3. Semua submenu Profil memiliki ikon yang benar.
4. Accordion Layanan menutup accordion Profil sesuai perilaku existing.
5. Seluruh 21 ikon tersedia pada submenu masing-masing.
6. Klik submenu menutup drawer.
7. Navigasi berpindah ke URL benar.
8. Tombol Escape menutup drawer.
9. Focus restoration bekerja.
10. Overlay menutup drawer.
11. Aksesibilitas 150% tidak merusak layout.
12. CTA Pengaduan tetap mudah diakses.

### Skip Link

Uji keyboard:

- Tekan Tab dari awal dokumen.
- Fokus pertama menuju Skip-to-Content.
- Tekan Enter.
- Fokus/viewport berpindah ke konten.
- Navigasi keyboard berikutnya tetap logis.

---

## 15 — REGRESSION PROTECTION

Jangan memodifikasi:

- 22 canonical JSON.
- Contracts/schema/DTO.
- API clients.
- Repository providers.
- Data mappers.
- Homepage section content.
- Artikel berita.
- Materi edukasi.
- Tipografi editorial Task 15/15.1.
- Accessibility preferences engine.
- Page transition system.
- Backend configuration.

Jangan melakukan broad refactor.

Jangan menginstal dependency baru jika Lucide yang ada sudah cukup.

Jangan mengubah komponen shadcn/Bits UI internal tanpa kebutuhan yang benar-benar terbukti.

---

## 16 — QUALITY GATES

Jalankan quality gates yang tersedia dalam repository:

```powershell
pnpm check
pnpm exec eslint .
pnpm test:unit -- --run
pnpm build
node scripts/data/validate.js
node scripts/data/test-provider-switching.js
git diff --check
```

Jalankan Playwright tests existing yang relevan, terutama:

- Navbar desktop.
- MegaMenu.
- MobileNav.
- Keyboard interaction.
- Responsive.
- Text scaling.

Tambahkan targeted regression tests hanya jika cakupan existing belum cukup.

Jika perlu, buat test yang memverifikasi:

- 21 submenu memiliki semantic icon keys.
- Icon registry keys valid.
- MegaMenu merender icon + label.
- MobileNav merender icon + label.
- Desktop primary Navbar tetap tanpa ikon submenu.
- Skip link dapat digunakan.
- MegaMenu tidak keluar viewport.

Jangan menonaktifkan atau melemahkan test existing agar terlihat lulus.

Jika satu quality gate gagal, laporkan error aktual dan root cause.

---

## 17 — VISUAL REVIEW

Lakukan before/after comparison pada:

- Desktop Navbar 1280px.
- Desktop Navbar 1440px.
- Desktop MegaMenu Profil.
- Desktop MegaMenu Layanan.
- Mobile Drawer 375px.
- Mobile Drawer Profil expanded.
- Mobile Drawer Layanan expanded.
- Mobile 150% reading scale.
- Desktop 150% reading scale.

Periksa:

- Alignment.
- Density.
- Readability.
- Spacing.
- Icon hierarchy.
- Consistent stroke.
- Active/hover/focus.
- Visual cleanliness.

Jangan menghasilkan desain yang terlihat seperti dashboard admin atau katalog aplikasi.

Website ini merupakan portal layanan dan informasi pemerintahan.

Desain harus profesional, tenang, jelas, dan mudah dinavigasi.

---

## 18 — DOCUMENTATION & FINAL REPORT

Buat dokumentasi:

`docs/architecture/task16.1-navigation-refinement-report.md`

Isi laporan:

### SECTION A — Summary

Ringkasan hasil implementasi.

### SECTION B — Files Changed

Daftar file yang dimodifikasi dan alasan teknisnya.

### SECTION C — Navigation Icons

Tabel seluruh 21 submenu beserta nama ikon yang digunakan.

### SECTION D — Architecture

Hubungan navigation.ts, shared icon registry, MegaMenu, MobileNav, dan Navbar.

### SECTION E — Desktop UI/UX

Perubahan font, MegaMenu positioning, dan active indicators.

### SECTION F — Mobile UI/UX

Perubahan submenu icons, alignment, dan kondisi responsive.

### SECTION G — Accessibility

Hasil skip link, keyboard navigation, focus, ARIA, contrast, dan reduced motion.

### SECTION H — Playwright Evidence

Viewport, screenshot path, dan hasil pemeriksaan.

### SECTION I — Quality Gates

PASS / FAIL / BLOCKED / NOT_RUN berdasarkan output pengujian aktual.

### SECTION J — Remaining Risks

Masalah yang belum atau tidak perlu ditangani.

### SECTION K — Final Verdict

Apakah Task 16.1 siap difinalisasi?

Sertakan output ringkas dan jelas pada percakapan Antigravity agar dapat dikirim kembali kepada pengguna.

---

## 19 — DEFINITION OF DONE

Task dinyatakan selesai apabila:

- Navbar desktop tetap clean tanpa ikon pada menu utama.
- Font menu desktop lebih mudah dibaca.
- MegaMenu memiliki posisi aman.
- Semua 21 submenu MegaMenu memiliki ikon.
- Semua 21 submenu MobileNav memiliki ikon.
- Ikon submenu desktop dan mobile konsisten.
- Ikon menu utama mobile tetap berfungsi.
- Skip-to-Content berfungsi.
- Indikator menu aktif memiliki kontras memadai.
- Semua URL navigasi tetap sama.
- Semua komponen keyboard-accessible.
- Tidak ada clipping, overflow, atau layout collision.
- Text scaling tidak mengalami regresi.
- Semua test yang relevan lulus.
- Canonical content tidak diubah.
- Dokumentasi selesai.

Jangan mengklaim hasil sempurna jika masih ada pengujian gagal atau belum dilakukan.

---

## 20 — EXECUTION RULES

**THIS IS AN IMPLEMENTATION TASK, NOT AN AUDIT-ONLY TASK.**

Diizinkan:

- Memodifikasi file yang diperlukan dalam scope.
- Menambahkan shared icon registry jika diperlukan.
- Menambahkan targeted tests.
- Mengoptimalkan style sesuai hasil audit.
- Membuat dokumentasi hasil implementasi.

Dilarang:

- Full redesign.
- Broad refactor.
- Mengubah branding.
- Mengubah struktur Information Architecture.
- Mengubah isi konten.
- Mengubah canonical JSON.
- Menginstal library UI/icon baru tanpa kebutuhan.
- Mengubah breakpoint xl menjadi lg secara otomatis.
- Menambahkan page transition.
- Melakukan commit.
- Melakukan push.
- Melakukan git reset atau clean.
- Melakukan deployment.

Jika perubahan ternyata membutuhkan perluasan scope secara signifikan, hentikan bagian tersebut dan laporkan alasan serta rekomendasi.

## FINAL INSTRUCTION

Implement Task 16.1 using the actual project architecture and installed design/engineering skills.

Improve the navigation system through minimal, evidence-based changes.

Prioritize:

1. Accessibility and readability.
2. Desktop MegaMenu usability.
3. Contextually meaningful submenu icons.
4. Mobile and desktop consistency.
5. Maintainability and regression safety.

Keep desktop primary navigation text-only.

Use a shared, type-safe semantic icon registry for all submenu icons where appropriate.

Preserve the existing website identity, functionality, content contracts, and responsive behavior.

Run relevant tests, review actual browser rendering, produce the implementation report, then stop and wait for user review.
