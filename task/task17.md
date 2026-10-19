
# TASK 17 — BALMON SPECTRAL PAGE TRANSITION INTEGRATION

**MODE: IMPLEMENTATION + UI/UX OPTIMIZATION + ACCESSIBILITY + PERFORMANCE VALIDATION + REGRESSION TESTING**

**PROJECT:** Website Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru

**REPOSITORY:**

`D:\KERJA\magang hub\batch2\Balaimonitor\balmon-pekanbaru`

## 01 — OBJECTIVE

Berperan sebagai:

- Senior SvelteKit 2 / Svelte 5 Architect
- Senior GSAP Animation Engineer
- Senior Motion & Interaction Designer
- UI/UX Design System Specialist
- Accessibility Engineer (WCAG 2.2 AA)
- Frontend Performance Engineer
- QA Automation Engineer

Implementasikan sistem **Balmon Spectral Page Transition** berdasarkan file HTML dan SVG referensi yang sudah tersedia secara lokal.

### Primary References

**HTML Animation Reference:**

`D:\KERJA\magang hub\batch2\Balaimonitor\balmon-pekanbaru\static\svg\transisi.html`

**Original SVG Asset:**

`D:\KERJA\magang hub\batch2\Balaimonitor\balmon-pekanbaru\static\svg\transisi.svg`

Kedua file di atas wajib dibaca sebelum melakukan implementasi.

**Tujuan utama:**

Mengintegrasikan animasi SVG Balmon dan spectral curtain sebagai transisi global saat pengguna berpindah halaman pada website Balmon Pekanbaru.

Animasi harus:

1. Mempertahankan identitas visual dari referensi.
2. Terintegrasi dengan routing SvelteKit.
3. Elegan, smooth, dan profesional.
4. Mendukung desktop dan mobile.
5. Memiliki durasi yang nyaman.
6. Tidak mengganggu pengalaman pengguna.
7. Memenuhi prinsip aksesibilitas.
8. Tidak merusak arsitektur dan komponen existing.
9. Ringan dan memiliki mekanisme fallback.
10. Lulus pengujian otomatis dan visual.

**Ini adalah implementasi sistem navigasi produksi, bukan membuat halaman demo baru.**

---

## 02 — MANDATORY SKILL ACTIVATION

Sebelum menulis kode, inspeksi direktori:

`.agents/skills/`

Baca isi `SKILL.md` aktual dari skill yang relevan.

### UI/UX & Motion

- `ui-ux-pro-max`
- `antislop-ui`
- `antislop-layoutmobile`
- `microinteractions`
- `anti-prose-slop`

### Frontend Architecture

- `svelte-code-writer`
- `solid`
- `software-architecture-design`
- `doubt-driven-development`

### Testing & Performance

- `lighthouse`

Gunakan prinsip:

- SOLID
- KISS
- DRY
- Doubt-Driven Development
- Evidence-Based Development
- Progressive Enhancement
- WCAG 2.2 AA
- Motion Accessibility
- Nielsen's Usability Heuristics
- Jakob's Law
- Fitts's Law
- Perceived Performance
- Cognitive Load Reduction

Gunakan Laws of UX lain hanya apabila relevan.

Jangan mengarang isi skill.

Jangan menerapkan animasi, efek, atau elemen dekoratif hanya karena tersedia dalam suatu skill.

**Motion harus memiliki fungsi, bukan sekadar dekorasi.**

---

## 03 — REFERENCE SOURCE ANALYSIS

Sebelum implementasi, lakukan pemeriksaan menyeluruh terhadap:

`static/svg/transisi.html`

dan

`static/svg/transisi.svg`

Identifikasi:

- Struktur SVG.
- SVG `viewBox`.
- Seluruh `path`.
- Panjang lintasan path.
- `stroke-dasharray`.
- `stroke-dashoffset`.
- Gradient spektral.
- Tracer Core.
- Tracer Glow.
- Echo Glow.
- Curtain Backdrop.
- Crest In.
- Crest Out.
- GSAP Timeline.
- Durasi masing-masing fase.
- Easing.
- Perhitungan koordinat SVG.
- Path Lookup Table.
- Reset timeline.
- Mekanisme animasi masuk dan keluar.
- Responsivitas SVG.

### Reference Fidelity

Pertahankan visual dan perilaku utama:

**Run-In → Full Cover → SVG Draw → Run-After Exit → Curtain Reveal**

Jangan melakukan redesign terhadap SVG Balmon.

Jangan menggambar ulang logo/path jika file SVG resmi yang diberikan sudah memiliki bentuk yang dibutuhkan.

Jika struktur SVG dalam `transisi.svg` berbeda dari SVG yang tertanam pada `transisi.html`, dokumentasikan perbedaannya dan gunakan `transisi.svg` sebagai sumber aset utama, kecuali secara teknis tidak mendukung efek yang diminta.

Jangan diam-diam mengganti SVG dengan teks biasa atau animasi generik.

Jika path perlu di-inline agar dapat dianimasikan oleh GSAP, lakukan konversi secara aman ke komponen Svelte tanpa merusak bentuk, koordinat, dan gradient.

Hindari penggunaan `{@html}` untuk konten SVG jika integrasi deklaratif Svelte memungkinkan.

### Prototype-only Elements

Jangan memindahkan elemen demo berikut ke website produksi:

- Mock dashboard.
- Frequency statistics simulasi.
- Tombol Siklus Penuh.
- Slider durasi.
- Toggle tema demo.
- Cycle badge.
- `updateMockData()`.
- Tailwind CDN.
- Lucide CDN.
- Script GSAP CDN.
- `window.onload` atau `DOMContentLoaded` untuk mengulang demo otomatis.

Fokus hanya pada **transition overlay**.

**File referensi harus tetap utuh. Jangan overwrite `transisi.html` atau `transisi.svg`.**

---

## 04 — INSPECT EXISTING PROJECT ARCHITECTURE

Baca dan pahami source aktual:

```text
src/
├── app.css
├── routes/
│   ├── +layout.svelte
│   ├── +error.svelte
│   ├── (beranda)/
│   ├── profil/
│   ├── layanan/
│   ├── publikasi/
│   ├── informasi-publik/
│   ├── edukasi/
│   ├── kontak/
│   └── _shell/
│       ├── Navbar.svelte
│       ├── MobileNav.svelte
│       ├── MegaMenu.svelte
│       └── data/
│           ├── navigation.ts
│           └── navigation-icons.ts
│
└── lib/
    ├── motion/
    │   └── config.ts
    ├── actions/
    │   ├── reveal.ts
    │   └── stagger.ts
    └── accessibility/
        └── preferences.svelte.ts
```

Periksa juga:

- `package.json`
- `pnpm-lock.yaml`
- Existing Lenis scroll integration.
- Existing reduced-motion logic.
- SvelteKit route loading.
- Layout lifecycle.
- Navigation state.
- Focus handling.
- Mobile drawer state.
- AccessibilityPanel.
- Existing CSS z-index and stacking contexts.

### Important Existing Decisions

**Task 14 / 14.1:** Accessibility preferences and adaptive typography.

**Task 15 / 15.1:** Formal editorial typography.

**Task 16.1:** Navigation UI/UX refinement, 21 submenu icons, skip link, navbar typography, and MegaMenu positioning.

Seluruh implementasi tersebut harus dipertahankan.

Jangan menulis ulang Root Layout dari awal.

Lakukan integrasi minimal ke struktur yang sudah ada.

---

## 05 — DEPENDENCY POLICY

Periksa apakah `gsap` sudah terpasang:

```powershell
pnpm list gsap --depth 0
```

Jika belum tersedia, gunakan:

```powershell
pnpm add gsap
```

Gunakan package GSAP lokal melalui module import.

Tidak boleh menggunakan CDN pada source produksi.

Tidak perlu menambahkan:

- Anime.js
- Framer Motion
- Motion One
- DrawSVGPlugin
- MotionPathPlugin
- ScrollTrigger
- Library router alternatif

Seluruh efek SVG dalam referensi seharusnya dapat diterapkan menggunakan GSAP Core dan native SVG APIs.

Jika diperlukan plugin tambahan, jelaskan kebutuhan teknisnya terlebih dahulu dan jangan memasangnya tanpa justifikasi.

### Bundle Optimization

Evaluasi dynamic import GSAP di browser jika memberikan manfaat nyata terhadap initial bundle.

Jangan mengakses `window`, `document`, atau SVG DOM API saat SSR.

---

## 06 — TARGET COMPONENT ARCHITECTURE

Gunakan struktur sebagai rancangan awal:

```text
src/
├── routes/
│   └── +layout.svelte
│
├── lib/
│   ├── components/
│   │   └── motion/
│   │       └── PageTransitionOverlay.svelte
│   │
│   └── motion/
│       ├── config.ts
│       └── page-transition.ts
│
└── app.css
```

### Responsibilities

**`PageTransitionOverlay.svelte`**

Bertanggung jawab pada:

- SVG rendering.
- Curtain backdrop.
- Crest In.
- Crest Out.
- SVG path.
- Glow.
- Tracer.
- Responsive rendering.
- Decorative accessibility semantics.

**`page-transition.ts`**

Bertanggung jawab pada:

- GSAP timeline orchestration.
- Transition state.
- Cover phase.
- Reveal phase.
- Animation reset.
- Cancellation.
- Cleanup.
- Error handling.
- Reduced motion fallback.

**`config.ts`**

Gunakan untuk konfigurasi:

- Durasi.
- Easing.
- Reduced-motion policy.
- Transition phases.
- Optional performance fallback.

Manfaatkan konfigurasi existing jika sesuai. Jangan menggantinya secara membabi buta.

**`+layout.svelte`**

Bertanggung jawab pada:

- SvelteKit navigation lifecycle.
- Menghubungkan transisi global.
- Menempatkan overlay satu kali.
- Mempertahankan shell existing.

Arsitektur tersebut boleh disederhanakan apabila setelah inspeksi ditemukan pembagian yang lebih sesuai prinsip KISS.

Hindari membuat framework animasi abstrak yang berlebihan.

---

## 07 — PAGE TRANSITION VISUAL SPECIFICATION

### Phase A — Curtain Run-In

Pengguna memilih halaman lain.

Animasi:

1. Tirai transparan mulai menutup.
2. Crest spektral bergerak horizontal dari kiri ke kanan.
3. Background menjadi gelap secara halus.
4. SVG Balmon mulai tergambar menggunakan efek stroke.
5. Tracer cahaya mengikuti lintasan SVG.

Pertahankan gradient dari referensi:

- Biru spektral.
- Merah spektral.
- Emas spektral.

Hindari efek neon berlebihan.

Glow harus terlihat profesional, tidak menyilaukan.

### Phase B — Full Cover / Navigation Synchronization

Ketika tirai menutup seluruh viewport:

- Halaman lama tidak terlihat.
- SVG Balmon terlihat pada overlay.
- Navigasi SvelteKit diperbolehkan memperbarui DOM.
- Halaman tujuan harus sudah siap untuk ditampilkan.
- Tidak boleh muncul frame kosong atau flash konten lama.

Overlay harus tetap stabil ketika SvelteKit memperbarui route.

### Phase C — Run-After Exit

Setelah DOM halaman tujuan diperbarui:

1. Tracer melanjutkan lintasan.
2. Garis SVG terhapus mengikuti arah path.
3. Echo glow berkurang.
4. Crest Out menyapu dari kiri ke kanan.
5. Curtain membuka halaman baru.
6. Overlay kembali ke kondisi idle.

**Perilaku run-after exit dari referensi wajib dipertahankan.**

Jangan menggantinya menjadi fade-out sederhana apabila efek asli dapat diimplementasikan dengan performa memadai.

### Phase D — Reset

Setelah animasi selesai:

- Timeline tidak aktif.
- Overlay tidak terlihat.
- Overlay tidak menghalangi klik.
- Tidak ada residual blur.
- Tidak ada pointer interception.
- Tidak ada scroll lock yang tertinggal.
- Tidak ada animasi berjalan di background.

---

## 08 — MOTION TIMING & UX RECOMMENDATION

Prototype referensi menggunakan timeline multi-fase yang dapat terasa panjang jika diterapkan pada setiap perpindahan halaman.

Optimalkan menjadi:

**Target durasi siklus penuh: 1,0–1,4 detik.**

Ini adalah target awal untuk divalidasi secara visual.

Rekomendasi relatif:

| Phase              | Target awal       |
| ------------------ | ----------------- |
| Curtain cover      | 200–300ms        |
| SVG stroke drawing | 450–650ms        |
| Covered handoff    | Sesingkat mungkin |
| Run-after + reveal | 350–500ms        |

Gunakan overlap timeline bila diperlukan untuk mencapai target.

Durasi komponen boleh saling bertumpuk.

Jangan menjumlahkan seluruh phase secara serial apabila membuat total animasi terlalu lambat.

### Easing

Gunakan easing yang halus:

- `power2.inOut`
- `power3.out`
- `power3.inOut`

Hindari:

- Elastic bounce.
- Spring berlebihan.
- Rotation.
- Screen shake.
- Zoom agresif.

### Motion Identity

Karakter motion Balmon:

**Technical, precise, refined, smooth, institutional, and purposeful.**

Bukan gaming UI, cinematic intro panjang, atau loading screen yang menahan pengguna terlalu lama.

---

## 09 — NAVIGATION ELIGIBILITY POLICY

Animasi tidak boleh dijalankan untuk semua perubahan URL tanpa membedakan konteks.

### Full Spectral Transition

Jalankan pada navigasi internal client-side yang benar-benar mengganti pathname, misalnya:

- `/` → `/profil`
- `/profil` → `/layanan`
- `/layanan` → `/publikasi`
- `/publikasi` → `/publikasi/berita`
- `/publikasi/berita` → `/publikasi/berita/[slug]`
- `/informasi-publik` → `/informasi-publik/ppid`
- `/profil` → `/#work-region`

### Skip Curtain

Jangan jalankan full transition pada:

- Anchor dalam halaman yang sama.
- Scroll menuju section.
- Perubahan hash tanpa perubahan pathname.
- Query parameter pada pathname yang sama.
- Filter kategori seperti `?kategori=regulasi`.
- Pengaturan aksesibilitas.
- Pembukaan/penutupan MegaMenu.
- Pembukaan/penutupan mobile drawer.
- Accordion.
- Pagination internal yang tidak memerlukan perubahan pathname, jika ada.
- Navigasi URL yang identik.

### Special Cases

Evaluasi secara eksplisit:

- Browser Back/Forward.
- Programmatic `goto()`.
- Form navigation.
- Redirect.
- Error route.
- External links.
- Full document navigation.
- Reload.
- Initial hydration.
- Query dan hash yang ikut berubah saat pathname berganti.

Pertahankan perilaku browser dan SvelteKit.

Jangan memaksakan full animation pada navigasi eksternal atau perpindahan dokumen.

**Tidak perlu memutar animasi pada initial page load.**

---

## 10 — SVELTEKIT NAVIGATION LIFECYCLE

Gunakan API SvelteKit yang benar, terutama:

`onNavigate()` dari `$app/navigation`.

Pelajari perilaku aktual dari versi SvelteKit yang terpasang.

Perhatikan bahwa:

- `onNavigate()` berjalan menjelang navigasi client-side.
- Promise yang dikembalikan dapat menunda penyelesaian navigasi.
- Callback yang dikembalikan berjalan setelah DOM diperbarui.
- Navigasi eksternal/full page tidak diproses dengan cara yang sama.
- Data loading dan redirect membutuhkan penanganan berbeda.

### Required Synchronization

Implementasikan mekanisme yang menjamin:

**Cover selesai → DOM baru diterapkan → Reveal dijalankan.**

Jangan menjalankan reveal hanya berdasarkan `setTimeout` yang mengasumsikan halaman baru sudah siap.

Jangan memanipulasi route dengan `window.location.href` untuk perpindahan internal.

Jangan mengganti seluruh `<main>` menggunakan `innerHTML`.

Jangan membuat hash router baru.

Jangan mencegat semua klik dengan global event listener jika SvelteKit lifecycle sudah mampu memenuhi kebutuhan.

### Loading Behavior

Perhatikan bahwa `onNavigate()` bisa berjalan setelah loading data halaman tujuan selesai.

Jika menambahkan feedback lebih awal melalui `beforeNavigate()`, pastikan tidak menciptakan:

- Double animation.
- Timeline race.
- Navigation deadlock.
- Flash screen.
- Stale animation ketika navigasi dibatalkan.

Jangan menambah intercept layer hanya demi membuat animasi terlihat lebih cepat.

Pilih mekanisme minimal yang paling andal.

---

## 11 — TRANSITION STATE MACHINE

Gunakan state yang eksplisit, sederhana, dan type-safe.

Contoh state:

```typescript
type TransitionPhase =
  | 'idle'
  | 'covering'
  | 'covered'
  | 'revealing';
```

Pastikan:

- Satu animasi aktif dalam satu waktu.
- Navigasi cepat berulang tidak membuat timeline bertumpuk.
- Navigasi yang dibatalkan tidak meninggalkan curtain.
- Promise navigasi tidak menggantung.
- Timeline dapat di-reset.
- Komponen dapat di-unmount dengan aman.
- Redirect tidak menyebabkan overlay terkunci.
- Error ditangani dengan fallback.
- Semua interaksi kembali normal setelah proses selesai.

Terapkan bounded failure recovery.

Jika animasi gagal, website tetap harus dapat berpindah halaman.

**Navigation correctness lebih penting daripada animasi.**

---

## 12 — SVG & GSAP ENGINE OPTIMIZATION

Gunakan elemen SVG aktual dari file referensi.

Untuk animasi garis:

- `getTotalLength()`.
- `getPointAtLength()`.
- `strokeDasharray`.
- `strokeDashoffset`.

Pertahankan efek:

- Tracer core.
- Tracer glow.
- Main spectral wave.
- Echo glow.

### Path LUT

Prototype memiliki mekanisme Path Lookup Table.

Evaluasi apakah sampling 300 titik sudah memadai.

Jangan mengubah jumlah sampel tanpa alasan performa atau visual yang terukur.

Jika LUT terbukti bermanfaat:

- Hitung sekali setelah mount.
- Gunakan ulang antartransisi.
- Jangan menghitung ulang seluruh titik pada setiap frame.
- Perbarui tracer menggunakan nilai dari timeline.

### Animation Performance

Prioritaskan:

- Transform.
- Opacity.
- GPU-friendly properties jika efektif.

Karena efek tirai menggunakan `clip-path` dan `backdrop-filter`, uji performanya secara nyata.

Jangan mengasumsikan `will-change` atau `translateZ(0)` otomatis meningkatkan performa.

Gunakan `will-change` hanya saat diperlukan dan hindari layer compositing permanen yang berlebihan.

Evaluasi pengurangan blur pada mobile apabila dibutuhkan untuk menjaga kelancaran.

Tidak boleh membuat klaim 60 FPS tanpa pengukuran.

### GSAP Cleanup

Gunakan mekanisme lifecycle cleanup yang sesuai Svelte 5.

Pertimbangkan:

- `gsap.context()`.
- `context.revert()`.
- Timeline `kill()`.
- Cleanup listener.
- Releasing references.
- Clearing transient state.

Pastikan tidak terjadi memory leak setelah navigasi berulang.

---

## 13 — RESPONSIVE TRANSITION DESIGN

Overlay harus memenuhi:

- Lebar viewport penuh.
- Tinggi viewport penuh.
- Tidak menambah document scroll.
- Tidak menimbulkan horizontal overflow.
- SVG tidak terpotong.
- SVG tetap memiliki aspect ratio benar.
- Posisi tengah proporsional.
- Curtain tidak meninggalkan celah di tepi.

Uji:

| Viewport | Target           |
| -------- | ---------------- |
| 320px    | Small mobile     |
| 375px    | Mobile           |
| 390px    | Modern mobile    |
| 768px    | Tablet           |
| 1024px   | Compact laptop   |
| 1280px   | Desktop          |
| 1440px   | Standard desktop |
| 1920px   | Large desktop    |

### Mobile Specific

- SVG harus cukup besar untuk terbaca.
- Jangan memaksa SVG melebihi viewport.
- Crest tetap sejajar dengan tepi curtain.
- Tidak boleh terjadi horizontal scroll.
- Tidak boleh terjadi flicker.
- Perhatikan viewport height yang berubah karena browser toolbar.
- Jangan membuat animasi lebih berat hanya untuk menambah efek mobile.

Gunakan responsive positioning berdasarkan CSS dan dimensi aktual.

---

## 14 — ACCESSIBILITY REQUIREMENTS

Implementasi wajib mendukung prinsip WCAG 2.2 AA.

### Reduced Motion

Jika:

`prefers-reduced-motion: reduce`

aktif, lewati animasi dekoratif.

Navigasi harus berjalan normal tanpa menunggu timeline animasi.

Periksa apakah project sudah menyediakan preferensi motion tersendiri dan gunakan secara konsisten.

### Screen Readers

Overlay merupakan dekorasi visual.

Gunakan semantik yang tepat, misalnya:

`aria-hidden="true"`

Jangan membuat SVG dekoratif masuk ke urutan tab.

Jangan memberikan peran dialog pada curtain.

Jangan membacakan tulisan Balmon sebagai konten baru setiap kali navigasi.

### Keyboard Accessibility

Pastikan:

- Navbar dapat digunakan dengan keyboard.
- Skip-to-Content Task 16.1 tetap berfungsi.
- Focus restoration tidak rusak.
- Urutan fokus tetap logis setelah navigasi.
- Tidak terjadi keyboard trap.
- `Escape` tetap bekerja pada komponen yang relevan.
- Fokus setelah navigasi mengikuti perilaku SvelteKit yang semestinya.

### Focus & Scroll

Jangan memaksakan:

`window.scrollTo(0, 0)`

pada setiap transisi.

Hormati:

- Hash anchor.
- Browser history scroll restoration.
- SvelteKit scroll management.
- Existing Lenis behavior.
- Focus handling.
- Main content anchor.

Jangan menggunakan `disableScrollHandling()` tanpa kebutuhan yang benar-benar terbukti.

### Accessible Contrast

Pastikan warna tirai dan SVG memiliki kontras visual memadai.

Jangan mengandalkan glow sebagai satu-satunya penanda bentuk.

---

## 15 — ROOT LAYOUT INTEGRATION

Integrasikan overlay ke:

`src/routes/+layout.svelte`

Pertahankan:

- Navbar.
- MobileNav.
- MegaMenu.
- AccessibilityPanel.
- Footer.
- `main#main-content`.
- `tabindex="-1"` skip target.
- Hero observer.
- Existing Lenis.
- Existing data/context.
- Route rendering.

Overlay harus menjadi elemen global yang dirender satu kali.

### Layering Policy

Audit `z-index` existing sebelum menentukan layering.

Curtain harus menutup viewport secara visual ketika aktif.

Namun, ia tidak boleh merusak:

- Dialog accessibility.
- Mobile drawer.
- Focus management.
- Pointer interaction setelah animasi selesai.

Jangan menetapkan nilai `z-index` besar secara sembarang tanpa memeriksa stacking contexts.

### Navigation From Mobile Drawer

Jika pengguna memilih submenu dari MobileNav:

1. Drawer menyelesaikan state penutupannya.
2. Navigasi berjalan.
3. Curtain mengambil alih tampilan bila eligible.
4. Halaman baru diterapkan.
5. Curtain membuka.
6. Drawer tidak muncul lagi secara tidak sengaja.

Pastikan tidak terjadi benturan animasi drawer dan curtain.

---

## 16 — PRESERVE TASK 11–16.1

Jangan mengubah:

- 22 canonical JSON files.
- API contracts.
- Data schemas.
- Provider switching.
- Data mappers.
- Editorial typography.
- Accessibility preferences.
- Navbar typography.
- Navigation icon registry.
- MegaMenu positioning.
- Menu labels.
- Menu URLs.
- Active navigation logic.
- Homepage sections.
- Article content.
- Page layouts.

Jangan menulis ulang komponen existing.

Perubahan harus dibatasi pada integrasi transisi.

Jika menemukan bug existing yang tidak berkaitan langsung dengan task, dokumentasikan sebagai out-of-scope.

---

## 17 — REQUIRED TEST SCENARIOS

Lakukan pengujian dengan Playwright.

### A. Normal Route Navigation

Uji:

1. Beranda → Profil.
2. Profil → Layanan.
3. Layanan → Publikasi.
4. Publikasi → Berita.
5. Berita → Detail Berita.
6. Informasi Publik → PPID.
7. Profil → Beranda `#work-region`.

Verifikasi:

- Full transition berjalan.
- Curtain menutup.
- SVG tergambar.
- Route baru diterapkan saat cover.
- SVG run-after selesai.
- Curtain terbuka.
- Overlay kembali idle.
- Navbar active state benar.

### B. Navigation Without Curtain

Uji:

1. `/profil#tentang` → `/profil#visi-misi`.
2. `/layanan#pengukuran` → `/layanan#faq`.
3. `/informasi-publik?kategori=regulasi` → `?kategori=laporan`.
4. Klik URL yang sama.
5. Klik accordion.
6. Membuka MegaMenu.
7. Membuka AccessibilityPanel.

Tidak boleh terjadi full spectral transition.

### C. Browser Navigation

Uji:

- Back.
- Forward.
- Reload.
- Direct URL access.
- Internal link.
- External link.
- Programmatic `goto()` jika digunakan.
- Redirect.
- Missing route / 404.

### D. Rapid Navigation

Simulasikan:

- Klik menu berulang.
- Navigasi saat curtain masih menutup.
- Navigasi saat curtain membuka.
- Browser Back saat animasi berlangsung.
- Navigasi gagal.
- Navigasi dibatalkan.

Expected:

- Tidak ada double timeline.
- Tidak ada stuck overlay.
- Tidak ada unhandled promise rejection.
- Tidak ada navigasi menuju route yang salah.
- Tidak ada pointer lock tersisa.

### E. Mobile Navigation

Uji drawer pada:

- 320px.
- 375px.
- 390px.

Verifikasi ikon Task 16.1 tidak berubah.

Pastikan transisi tidak merusak opening/closing drawer.

### F. Accessibility

Uji:

- `prefers-reduced-motion: reduce`.
- Keyboard-only navigation.
- Skip-to-content.
- Focus after route change.
- Text scaling 100%.
- Text scaling 150%.
- Targeted stress 200%.
- Screen reader semantics melalui accessibility tree jika alat mendukung.

### G. Performance

Uji:

- Desktop normal.
- Mobile emulation.
- Low-end CPU throttling jika tersedia.
- Repeated transitions.

Periksa:

- Frame drops.
- Long tasks.
- Layout shift.
- Unexpected repaint.
- Memory growth.
- SVG computation cost.
- GSAP cleanup.

Jika 60 FPS tidak tercapai, laporkan kondisi aktual dan pertimbangkan fallback yang lebih ringan.

Jangan mengklaim hasil Lighthouse atau Web Vitals tanpa alat dan pengukuran yang mendukung.

---

## 18 — VISUAL QA REQUIREMENTS

Ambil screenshot atau rekaman pada fase:

1. Before navigation.
2. Curtain 30% covered.
3. Curtain fully covered.
4. SVG Balmon fully drawn.
5. Run-after exit in progress.
6. Curtain partially revealed.
7. New page visible.
8. Overlay idle.

Lakukan pada desktop dan mobile.

Verifikasi:

- Tidak ada white flash.
- Tidak ada SVG distortion.
- Tidak ada oversized glow.
- Tidak ada curtain seam.
- Tidak ada z-index conflict.
- Tidak ada layout jump.
- Tidak ada teks lama terlihat selama covered state.
- Tidak ada transisi terputus.

Gunakan hasil visual sebagai evidence untuk mengoptimalkan durasi dan easing.

Jangan mengubah karakter SVG dari referensi tanpa alasan kuat.

---

## 19 — QUALITY GATES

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

Jalankan juga:

- Existing Task 16.1 navigation tests.
- Relevant responsive tests.
- Relevant accessibility tests.
- Relevant regression matrix.
- Task 17 targeted Playwright tests.

Tambahkan test yang benar-benar memverifikasi perilaku transition state, bukan hanya keberadaan elemen overlay.

Jika suatu pengujian gagal, perbaiki akar masalah dalam scope.

Jika blocked, laporkan penyebab sebenarnya.

Jangan melemahkan test existing demi mendapatkan status PASS.

---

## 20 — DOCUMENTATION

Buat dokumen:

`docs/architecture/task17-spectral-page-transition-report.md`

Dokumen minimal mencakup:

### Section A — Implementation Overview

Ringkasan implementasi dan keputusan desain.

### Section B — Reference Fidelity

Perbandingan HTML/SVG referensi dengan implementasi produksi.

### Section C — Component Architecture

Penjelasan hubungan:

Root Layout → Navigation Lifecycle → Transition Controller → GSAP → SVG Overlay.

### Section D — File Changes

Daftar file dibuat/diubah dengan alasan yang jelas.

### Section E — Timeline & Motion Specification

Durasi aktual dan easing setiap fase.

### Section F — Route Eligibility

Daftar jenis navigasi yang menggunakan dan melewati curtain.

### Section G — Accessibility

Reduced motion, keyboard, focus, screen reader, scroll behavior.

### Section H — Performance

Hasil pengujian, keterbatasan, optimasi, dan fallback.

### Section I — Playwright Evidence

Screenshot, tested viewport, serta hasil browser automation.

### Section J — Quality Gates

PASS / FAIL / BLOCKED / NOT_RUN.

### Section K — Remaining Risks

Risiko dan masalah yang belum tertangani.

### Section L — Final Verdict

Apakah Task 17 siap digunakan pada website Balmon Pekanbaru?

---

## 21 — DEFINITION OF DONE

Task dinyatakan selesai apabila:

- SVG Balmon berasal dari referensi yang diberikan.
- Bentuk path dan gradient dipertahankan.
- Run-In berfungsi.
- SVG Drawing berfungsi.
- Tracer bergerak sesuai path.
- Echo glow berfungsi.
- Covered handoff sinkron dengan navigasi SvelteKit.
- Run-After Exit berfungsi.
- Curtain membuka setelah halaman tujuan diterapkan.
- Animasi dipicu pada perpindahan pathname yang eligible.
- Hash-only dan query-only navigation tidak memicu curtain.
- Durasi nyaman dan telah divalidasi.
- Mobile dan desktop berfungsi.
- Reduced motion berfungsi.
- Tidak ada overlay stuck.
- Tidak ada race condition navigasi yang terdeteksi.
- Tidak ada scroll atau focus regression.
- Navbar Task 16.1 tetap utuh.
- AccessibilityPanel tetap berfungsi.
- Semua 22 canonical JSON tetap tidak berubah.
- Quality gates lulus atau keterbatasan dilaporkan dengan jujur.
- Dokumentasi selesai.

---

## 22 — EXECUTION RULES

**IMPLEMENTATION AUTHORIZED.**

Diizinkan:

- Mengimplementasikan global transition overlay.
- Membuat komponen motion.
- Menambahkan GSAP jika belum terpasang.
- Memodifikasi Root Layout secara minimal.
- Menambahkan CSS khusus transisi.
- Menambahkan targeted tests.
- Melakukan performance optimization.
- Membuat dokumentasi.

Dilarang:

- Membuat halaman demo sebagai pengganti integrasi produksi.
- Mengubah desain Navbar.
- Merombak struktur route.
- Mengubah navigasi canonical.
- Mengubah branding.
- Mengganti SVG referensi secara sembarang.
- Mengubah tipografi editorial.
- Mengubah aksesibilitas existing tanpa kebutuhan langsung.
- Menambah banyak dependency.
- Membuat broad refactor.
- Menghapus perubahan pengguna.
- Melakukan git reset/clean.
- Melakukan commit atau push.
- Melakukan deployment.

Periksa `git status` sebelum dan sesudah implementasi.

Hormati seluruh perubahan existing di working tree.

Jika ditemukan kendala yang memerlukan redesign besar, laporkan dan jangan memperluas scope secara otomatis.

---

## FINAL INSTRUCTION

Implement **Task 17 — Balmon Spectral Page Transition Integration** using the supplied local HTML and SVG references.

Read the actual reference files first.

Read the relevant installed skills before making implementation decisions.

Preserve the exact visual identity of the Balmon SVG as closely as technically feasible.

Integrate the GSAP timeline with the real SvelteKit navigation lifecycle.

Prioritize:

1. Navigation correctness.
2. Reference animation fidelity.
3. UI/UX smoothness.
4. Accessibility.
5. Performance.
6. Maintainability.
7. Regression safety.

Avoid animation overengineering.

The transition must feel elegant, responsive, and appropriate for an official public information website.

**Complete the implementation, run tests, perform actual browser-based visual verification, prepare the evidence report, and stop for user review.**
