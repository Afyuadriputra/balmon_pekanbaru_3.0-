# TASK 18 — LIGHTHOUSE PERFORMANCE OPTIMIZATION & SMOOTH SPECTRAL TRANSITION

**MODE: BASELINE AUDIT → ROOT CAUSE ANALYSIS → TARGETED IMPLEMENTATION → BENCHMARK COMPARISON → REGRESSION VALIDATION**

**PROJECT:** Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru

**REPOSITORY:**
`D:\KERJA\magang hub\batch2\Balaimonitor\balmon-pekanbaru`

**TECH STACK:**

- SvelteKit 2
- Svelte 5
- TypeScript
- Tailwind CSS v4
- GSAP
- Bits UI / shadcn-svelte
- Lucide Svelte
- Lenis (jika benar digunakan dalam implementasi aktual)
- Vitest
- Playwright
- Lighthouse

## 01 — OBJECTIVE

Act as:

1. Senior Web Performance Engineer
2. Lighthouse & Core Web Vitals Specialist
3. SvelteKit Performance Architect
4. GSAP Animation Performance Engineer
5. Frontend UI/UX Engineer
6. Accessibility Engineer
7. QA Automation Engineer

Lakukan optimasi performa menyeluruh terhadap website Balmon Pekanbaru.

Fokus utama:

- Mempercepat initial page load.
- Mengurangi JavaScript yang tidak diperlukan.
- Mengoptimalkan asset loading.
- Mengoptimalkan image loading.
- Meminimalkan main-thread blocking.
- Mengurangi layout shift.
- Memperbaiki Lighthouse Performance.
- Mempertahankan Lighthouse Accessibility dan SEO.
- Mengoptimalkan transisi SVG Balmon berbasis GSAP.
- Memastikan navigasi antarhalaman smooth dan responsif.
- Mempertahankan seluruh fitur serta desain existing.

**PENTING: Task ini mengizinkan implementasi, tetapi setiap optimasi harus didasarkan pada baseline dan bukti bottleneck yang nyata.**

Jangan melakukan perubahan spekulatif hanya untuk mengejar skor Lighthouse.

---

## 02 — MANDATORY PROJECT SKILLS

Sebelum audit dan coding, inspeksi:

`.agents/skills/`

Baca file `SKILL.md` aktual dari skill yang relevan.

Prioritaskan:

### Performance & Quality

- `lighthouse`
- `doubt-driven-development`
- `svelte-code-writer`

### UI/UX & Motion

- `ui-ux-pro-max`
- `microinteractions`
- `antislop-ui`
- `antislop-layoutmobile`

### Architecture

- `software-architecture-design`
- `solid`
- `caveman`

### Content & Communication

- `anti-prose-slop`

Gunakan prinsip:

- SOLID
- KISS
- DRY
- Doubt-Driven Development
- Evidence-Based Optimization
- Progressive Enhancement
- Performance Budgeting
- Perceived Performance
- Accessibility First
- Minimal Regression Risk

Jangan mengarang isi skill.

Jika skill tidak ditemukan, catat dan lanjutkan dengan skill yang benar-benar tersedia.

Jangan memaksakan seluruh skill pada setiap perubahan.

---

## 03 — PRESERVE EXISTING TASKS

Website sudah melewati beberapa tahapan implementasi.

**Task 11–13**

- Canonical JSON.
- Data contracts.
- Static/API repository.
- Content validation.
- UI resilience.

**Task 14–15.1**

- Accessibility preferences.
- Adaptive typography.
- Responsive resilience.
- Formal editorial typography.

**Task 16.1**

- Navbar UI/UX refinement.
- Desktop MegaMenu.
- Mobile drawer.
- Shared submenu icon registry.
- Skip-to-content.
- Active indicators.

**Task 17**

- Balmon Spectral Page Transition.
- GSAP controller.
- SVG run-in.
- SVG run-after exit.
- Curtain overlay.
- SvelteKit navigation synchronization.

Semua fitur tersebut merupakan baseline yang wajib dipertahankan.

Tidak diperbolehkan:

- Menghapus animasi Spectral Transition.
- Mengganti SVG Balmon dengan animasi generik.
- Menghapus konten agar Lighthouse meningkat.
- Mengurangi fitur navigasi.
- Menghapus AccessibilityPanel.
- Mengubah seluruh typography.
- Mengganti framework.
- Mengubah canonical JSON.
- Mengubah data contract.
- Mengubah URL navigasi.
- Merombak layout halaman.

Optimasi harus meminimalkan perubahan visual dan perilaku.

---

## 04 — PHASE 1: REPOSITORY & PERFORMANCE ARCHITECTURE INSPECTION

Periksa source aktual:

```text
src/
├── app.html
├── app.css
├── routes/
│   ├── +layout.svelte
│   ├── (beranda)/
│   ├── profil/
│   ├── layanan/
│   ├── publikasi/
│   ├── informasi-publik/
│   ├── edukasi/
│   ├── kontak/
│   └── _shell/
│
├── lib/
│   ├── motion/
│   │   ├── config.ts
│   │   ├── page-transition.ts
│   │   └── page-transition.test.ts
│   │
│   ├── components/motion/
│   │   └── PageTransitionOverlay.svelte
│   │
│   ├── actions/
│   │   ├── reveal.ts
│   │   └── stagger.ts
│   │
│   ├── accessibility/
│   ├── repositories/
│   ├── mappers/
│   └── data/
```

Periksa pula:

- `package.json`.
- `pnpm-lock.yaml`.
- SvelteKit config.
- Vite config.
- TypeScript config.
- Existing Lighthouse tooling.
- Existing Playwright scripts.
- Existing responsive regression scripts.
- Production build output.
- Asset sizes.
- JS chunk sizes.
- CSS bundles.
- Fonts.
- Hero images.
- SVG assets.
- Browser hydration behavior.
- Third-party dependencies.

Gunakan source aktual, bukan asumsi.

Periksa `git status --short` sebelum perubahan.

Jangan menimpa pekerjaan yang belum di-commit.

---

## 05 — PHASE 2: LIGHTHOUSE BASELINE AUDIT

**WAJIB MENGUKUR BASELINE SEBELUM MELAKUKAN OPTIMASI.**

Jalankan production build, kemudian production preview.

Jangan mengukur performa dengan Vite development server dan HMR sebagai baseline produksi.

Gunakan Lighthouse CLI atau tooling resmi yang tersedia.

Jika tool tidak tersedia, evaluasi cara menjalankannya tanpa menambah dependency produksi yang tidak diperlukan.

Dokumentasikan versi Lighthouse, Chrome, Node.js, konfigurasi throttling, dan environment.

### Representative Routes

Minimal audit:

| Route               | Fokus                              |
| ------------------- | ---------------------------------- |
| `/`                 | Hero, gambar, LCP, initial loading |
| `/profil`           | Institutional content              |
| `/layanan`          | Services layout                    |
| `/informasi-publik` | Data-heavy content / filters       |
| `/publikasi`        | Publications / media               |
| `/edukasi`          | Long-form content                  |

Tambahkan:

- `/publikasi/berita`
- Satu valid `/publikasi/berita/[slug]`
- `/kontak`

Apabila memungkinkan dan tidak terlalu mahal, lakukan audit ringkas pada seluruh route lainnya.

### Measurement Protocol

Untuk setiap route utama:

- Mobile Lighthouse.
- Desktop Lighthouse.
- Minimal tiga pengulangan untuk baseline utama.
- Ambil median, bukan hanya skor terbaik.
- Gunakan kondisi server dan throttling yang konsisten.
- Pisahkan cold loading dan warm repeat visits jika relevan.
- Catat fluktuasi.

### Required Metrics

Kumpulkan:

- Lighthouse Performance.
- Accessibility.
- Best Practices.
- SEO.
- First Contentful Paint (FCP).
- Largest Contentful Paint (LCP).
- Speed Index.
- Total Blocking Time (TBT).
- Cumulative Layout Shift (CLS).
- Time to First Byte (TTFB), jika terukur.
- Total transferred resources.
- JavaScript transferred size.
- JavaScript execution cost.
- Main-thread work.
- Long tasks.
- Render-blocking resources.
- Image delivery opportunities.
- Unused JavaScript.
- Unused CSS.
- Font loading issues.

**PENTING:**

INP merupakan Core Web Vital berbasis interaksi dan tidak boleh dianggap terukur hanya karena Lighthouse menghasilkan skor TBT.

Jika field/RUM INP tidak tersedia, tulis:

`INP FIELD DATA: NOT AVAILABLE`

Gunakan synthetic interaction latency atau Long Animation Frames sebagai sinyal laboratorium, dengan label yang jelas.

Simpan report JSON dan HTML untuk perbandingan sebelum/sesudah.

Jangan mengubah Lighthouse configuration agar skor terlihat lebih baik.

---

## 06 — PERFORMANCE TARGETS

Gunakan target berikut sebagai sasaran optimasi, bukan klaim hasil:

| Metric                         | Target                       |
| ------------------------------ | ---------------------------- |
| Lighthouse Mobile Performance  | 90+ bila realistis           |
| Lighthouse Desktop Performance | 90+                          |
| LCP                            | ≤2.5s                        |
| INP Field p75                  | ≤200ms jika data tersedia    |
| CLS                            | ≤0.1                         |
| Accessibility                  | Tidak mengalami regresi      |
| SEO                            | Tidak mengalami regresi      |
| Navigation correctness         | 100% test yang relevan lulus |
| Transition stuck               | 0 pada skenario uji          |

Skor Lighthouse 100 tidak diwajibkan.

Jika skor 90+ tidak dapat dicapai tanpa merusak desain atau menghilangkan fitur penting, prioritaskan UX dan pertahankan fitur tersebut.

Laporkan bottleneck yang tersisa secara transparan.

---

## 07 — PHASE 3: ROOT CAUSE ANALYSIS

Sebelum coding, identifikasi masalah aktual.

Buat tabel:

| Finding ID | Route | Metric | Root Cause | Evidence | Estimated Impact | Risk | Priority |
| ---------- | ----- | ------ | ---------- | -------- | ---------------- | ---- | -------- |

Kategorikan:

**P1 — High Impact**

- LCP lambat.
- JS blocking signifikan.
- Layout shift besar.
- Navigation freeze.
- Animation jank parah.

**P2 — Medium Impact**

- Images terlalu besar.
- Chunk JavaScript tidak efisien.
- Asset lazy-loading keliru.
- Font loading kurang optimal.
- Repaint mahal.

**P3 — Low Impact**

- Micro-optimization.
- CSS cleanup kecil.
- Minor resource savings.

Urutkan berdasarkan potensi dampak yang terukur.

Jangan memulai optimasi acak.

---

## 08 — PHASE 4: OPTIMIZE INITIAL LOADING

### A. Hero & Largest Contentful Paint

Audit:

- Hero image desktop.
- Hero image mobile.
- Background assets.
- Image dimensions.
- Render delay.
- Resource discovery delay.
- Decode time.
- Asset download cost.

Optimalkan jika terbukti perlu:

- Correct `srcset`.
- Correct `sizes`.
- Responsive image delivery.
- WebP/AVIF bila sesuai.
- Image compression.
- Preloading LCP asset jika efektif.
- `fetchpriority="high"` bila tepat.
- Menghindari lazy-load pada LCP image.
- Explicit width/height atau aspect ratio.
- Menghindari download gambar desktop dan mobile bersamaan jika tidak diperlukan.

Periksa penggunaan CSS `background-image` pada Hero.

Jangan menambah preload secara membabi buta.

Jangan menghilangkan kualitas visual Hero secara drastis.

### B. Images Below the Fold

Evaluasi:

- Homepage media cards.
- News thumbnails.
- Organization images.
- Coverage images.
- Service media.
- Decorative sections.

Gunakan lazy loading pada gambar non-kritis bila aman.

Pastikan:

- Tidak ada layout shift.
- Placeholder tidak mengubah rasio.
- Gambar masuk viewport tepat waktu.
- Tidak ada flash visual.

### C. Fonts

Audit:

- Font files.
- Font weights.
- Loading strategy.
- Font duplication.
- Fallback fonts.
- Render-blocking CSS.
- Font-display policy.

Optimalkan hanya jika masalah ditemukan.

Jangan mengubah identitas tipografi existing.

### D. CSS Delivery

Evaluasi:

- Unused CSS.
- Duplicated CSS.
- Oversized utility output.
- Large inline styles.
- Global animation rules.

Jangan melakukan CSS rewrite.

Jangan mengubah aturan editorial Task 15/15.1.

---

## 09 — PHASE 5: JAVASCRIPT & SVELTEKIT OPTIMIZATION

Periksa:

- Initial JS payload.
- Route-specific JS.
- GSAP import.
- Icon imports.
- SvelteKit hydration.
- Large dependencies.
- Duplicate packages.
- Unnecessary client-side work.
- Expensive component initialization.
- Data transformation overhead.
- Repeated observers.
- Unnecessary reactivity.
- Event listener cleanup.

### GSAP Loading Strategy

Periksa apakah GSAP ikut membebani initial route secara berlebihan.

Pertimbangkan:

- Dynamic import.
- Deferred loading.
- Conditional initialization.
- Lazy initialization of transition controller.
- Browser-only import.
- Reuse controller instance.

Namun:

**Jangan membuat first navigation menjadi lambat hanya karena GSAP baru diunduh saat pengguna mengklik link pertama.**

Uji trade-off initial bundle vs first-navigation latency.

Jika dynamic import meningkatkan total UX, gunakan.

Jika tidak, pertahankan strategi existing.

### SvelteKit Optimization

Evaluasi:

- Route-based code splitting.
- Data loading.
- SSR.
- Hydration.
- Prefetch behavior.
- `data-sveltekit-preload-data`.
- `data-sveltekit-preload-code`.
- Caching.
- Navigation latency.
- Avoiding unnecessary client work.

Jangan menggunakan client-side caching yang dapat menghasilkan konten stale tanpa kebijakan invalidation.

Jangan merusak SSR demi meningkatkan angka Lighthouse.

---

## 10 — PHASE 6: GSAP SPECTRAL TRANSITION PERFORMANCE

**Fokus khusus paling penting pada Task 18.**

Inspeksi:

`src/lib/motion/page-transition.ts`

`src/lib/components/motion/PageTransitionOverlay.svelte`

`src/lib/motion/config.ts`

### A. Timeline Audit

Periksa:

- Run-In.
- Curtain cover.
- SVG drawing.
- Crest In.
- Tracer.
- Echo Glow.
- DOM navigation handoff.
- Run-After.
- Curtain reveal.
- Timeline cleanup.

Ukur durasi aktual menggunakan browser instrumentation.

Jangan mengasumsikan durasi total dari penjumlahan konfigurasi jika timeline menggunakan overlap.

Target pengalaman interaksi:

- Animasi terasa responsif.
- Navigasi tidak tertunda berlebihan.
- Handoff bebas flash.
- Tidak ada stuck overlay.
- Durasi mendekati target 1.0–1.4s saat asset siap.

Jika data loading memerlukan waktu tambahan, laporkan terpisah dari durasi animasi.

Jangan mempercepat animasi secara ekstrem hingga identitas SVG tidak terlihat.

### B. Frame Performance

Gunakan Playwright dan browser performance tracing.

Jika memungkinkan ukur:

- Frame time.
- Dropped frames.
- Long Animation Frames.
- Main-thread tasks.
- Script execution.
- Rendering cost.
- Paint/compositing cost.

Uji CPU throttling jika tersedia.

Jangan mengklaim 60 FPS hanya karena menggunakan GSAP atau LUT.

Laporkan distribusi frame time pada kondisi pengujian.

### C. SVG Path Optimization

Periksa:

- `getTotalLength()`.
- `getPointAtLength()`.
- LUT 300 titik.
- SVG DOM update frequency.
- Tracer animation.
- Stroke dash operations.
- Geometry calculations.
- Repeated layout reads.

Pertahankan LUT jika efektif.

Hindari:

- Recalculating SVG geometry every frame.
- Unnecessary allocations in callbacks.
- Recreating timeline on every navigation without need.
- Unbounded arrays/listeners.
- Expensive reactive updates per frame.

### D. Curtain & Blur Performance

Analisis:

- `clip-path`.
- `backdrop-filter`.
- `filter`.
- SVG glow.
- Layer compositing.
- Overuse of `will-change`.
- GPU memory overhead.

Jika blur 12px terbukti mahal pada mobile:

- Kurangi blur secara terukur.
- Gunakan fallback backdrop yang lebih ringan.
- Pertahankan kesan visual.

Jangan menghapus efek spektral tanpa alasan performa yang jelas.

### E. Reduced Motion

Jika pengguna mengaktifkan reduced motion:

- Lewati animasi dekoratif.
- Hindari penundaan navigasi.
- Jangan jalankan SVG animation loop.
- Jangan membuat forced crossfade yang tetap mengganggu.
- Navigation dan focus tetap normal.

### F. Safety Fallback

Audit safety timeout 4000ms Task 17.

Pastikan:

- Navigasi tidak deadlock.
- Timeout tidak membuka curtain sebelum handoff selesai.
- Tidak ada Promise menggantung.
- Tidak ada stale timeline.
- Error recovery tidak menampilkan halaman yang salah.
- Cleanup tetap berlangsung.

Jika diperlukan, perbaiki dengan perubahan minimal dan targeted tests.

---

## 11 — TRANSITION NAVIGATION STRESS TEST

Lakukan browser-based tests:

### Normal Navigation

- `/` → `/profil`
- `/profil` → `/layanan`
- `/layanan` → `/publikasi`
- `/publikasi` → `/publikasi/berita`
- `/publikasi/berita` → valid detail berita
- `/informasi-publik` → `/informasi-publik/ppid`

### Navigation Bypass

- Hash-only.
- Query-only.
- URL identik.
- External link.
- Accordion.
- Mobile drawer.
- AccessibilityPanel.

### Stress Conditions

- Rapid navigation.
- Repeated transitions minimal 20 siklus.
- Browser Back/Forward.
- Slow network.
- CPU throttling.
- Failed navigation.
- Redirect.
- 404 route.
- Tab navigation during/after transition.

### Mobile Conditions

- 320px.
- 375px.
- 390px.
- 768px.

### Desktop Conditions

- 1024px.
- 1280px.
- 1440px.
- 1920px.

### Assertions

- Tidak ada overlay stuck.
- Tidak ada duplicate timeline.
- Tidak ada unhandled promise rejection.
- Tidak ada permanent scroll lock.
- Tidak ada pointer blocking ketika overlay idle.
- Tidak ada event listener leak yang terdeteksi.
- Navbar active state tetap benar.
- Mobile drawer menutup dengan benar.
- Focus dan scroll restoration tidak rusak.

---

## 12 — SMOOTH SCROLL & ANIMATION COORDINATION

Periksa integrasi Lenis jika aktif pada Root Layout.

Evaluasi:

- Lenis requestAnimationFrame loop.
- GSAP ticker.
- Scroll restoration.
- Sticky Navbar.
- Hero observer.
- Reveal/stagger actions.
- Smooth anchor navigation.
- Browser scroll history.

Periksa apakah terdapat:

- RAF loop duplikatif.
- Smooth-scroll conflict.
- Scroll position jump.
- Unnecessary animation while page hidden.
- Scroll updates saat curtain menutup.

Jangan menambah GSAP ScrollTrigger hanya untuk mengintegrasikan Lenis.

Jika Lenis dan GSAP dapat berjalan dengan scheduler yang lebih efisien, evaluasi dan ukur sebelum mengubahnya.

Jangan memaksa seluruh website menggunakan scroll behavior baru.

---

## 13 — PERFORMANCE BUDGET & LONG-TERM MAINTAINABILITY

Setelah memperoleh baseline, tetapkan budget untuk:

- Critical JS.
- Initial page transferred bytes.
- Hero asset bytes.
- Fonts.
- Long tasks.
- LCP.
- CLS.
- Transition animation duration.

Gunakan angka realistis berdasarkan kondisi proyek.

Jangan menetapkan ukuran bundle arbitrer tanpa memeriksa asset sebenarnya.

Jika memungkinkan, tambahkan automated budget checks ringan menggunakan tools existing.

Jangan menambahkan framework observability yang kompleks.

Prioritaskan KISS.

---

## 14 — UI/UX & ACCESSIBILITY REGRESSION

Pastikan optimasi tidak merusak:

### Navbar Task 16.1

- Desktop typography.
- 21 submenu icons.
- MegaMenu positioning.
- Active indicator.
- Skip-to-content.
- Mobile accordion.
- Drawer scroll lock.
- Keyboard focus.

### Accessibility Task 14

- Text scaling 100%.
- 115%.
- 130%.
- 150%.
- Targeted 200%.
- Reduced motion.
- AccessibilityPanel.

### Editorial Task 15.1

- Justified long-form text.
- First-line indentation.
- Mobile and desktop consistency.
- Non-editorial left alignment.

### Page Transition Task 17

- SVG fidelity.
- Gradient.
- Tracer.
- Run-after exit.
- Navigation synchronization.
- Timing.

### Content & Data

- 22 canonical JSON unchanged.
- Providers unchanged unless a proven performance issue requires a minimal, safe adjustment.
- Content stays complete.
- No truncation.

**Visual quality, information integrity, and navigation correctness must not be sacrificed to improve Lighthouse scores.**

---

## 15 — VALIDATION PROTOCOL

### Required Quality Gates

Run:

```powershell
pnpm check
pnpm exec eslint .
pnpm test:unit -- --run
pnpm build
node scripts/data/validate.js
node scripts/data/test-provider-switching.js
git diff --check
```

Jalankan relevant Playwright tests.

Tambahkan performance tests terarah jika diperlukan.

### Before / After Benchmark

Setelah implementasi:

1. Build ulang production version.
2. Jalankan preview dengan konfigurasi sama.
3. Jalankan Lighthouse pada route yang sama.
4. Gunakan browser dan throttling yang sama.
5. Lakukan jumlah pengulangan yang sama.
6. Bandingkan median baseline dengan median hasil optimasi.
7. Uji cold-load dan client-side navigation secara terpisah.
8. Catat perubahan bundle size.
9. Verifikasi visual transition.

Jika hasil menurun secara konsisten, investigasi dan perbaiki dalam scope.

Jangan memilih hanya pengukuran terbaik.

### Comparison Table

Wajib tampilkan:

| Route | Device | Before Score | After Score | Before LCP | After LCP | Before CLS | After CLS | Verdict |
| ----- | ------ | ------------ | ----------- | ---------- | --------- | ---------- | --------- | ------- |

Tambahkan tabel untuk:

- TBT.
- JS transferred size.
- Main-thread work.
- Transition duration.
- Frame-time findings.

Jika suatu pengukuran tidak tersedia, gunakan NOT_MEASURED.

Jangan mengarang angka benchmark.

---

## 16 — CHANGE CONTROL

Optimasi diizinkan untuk:

- Assets.
- Images.
- Rendering strategy.
- Non-critical loading.
- Scoped CSS.
- JS import strategy.
- SvelteKit navigation performance.
- GSAP timeline internals.
- SVG animation rendering.
- Lenis coordination jika diperlukan.
- Targeted configuration changes.
- Performance tests.

Tetap dalam batas minimal dan evidence-based.

Tidak boleh:

- Full redesign.
- Menghapus fitur.
- Mengganti SVG Balmon.
- Memperkenalkan framework baru.
- Mengubah navigasi URL.
- Mengubah isi canonical data.
- Mengurangi aksesibilitas.
- Mengubah autentikasi atau keamanan.
- Mengubah backend contract.
- Mengubah warna brand tanpa persetujuan.
- Melakukan commit, push, reset, atau clean.
- Deployment.

Jika optimasi memerlukan perubahan visual signifikan, jangan lakukan otomatis. Dokumentasikan alternatifnya dan minta persetujuan.

---

## 17 — REQUIRED REPORT

Buat:

`docs/architecture/task18-performance-lighthouse-report.md`

### A. Executive Summary

Status performa sebelum dan sesudah.

### B. Baseline Measurement

Lighthouse mobile/desktop per route, environment, versions, metode, dan evidence.

### C. Bottleneck Findings

Prioritas dan akar masalah yang terbukti.

### D. Optimization Implemented

File, perubahan, alasan, dan dampaknya.

### E. Image & Asset Optimization

LCP, image sizes, loading strategy, dan kualitas visual.

### F. JavaScript & Bundle Analysis

Chunk sizes, hydration, GSAP loading, dan blocking cost.

### G. Spectral Transition Performance

Timeline, FPS/frame-time evidence, smoothness, dan fallback.

### H. SvelteKit & Lenis Coordination

Routing, preload, animation scheduling, dan scroll behavior.

### I. Before/After Lighthouse Comparison

Tabel hasil pengukuran lengkap.

### J. Core Web Vitals

LCP, CLS, INP apabila tersedia.

Bedakan field metrics dari lab metrics.

### K. Accessibility & Regression

Task 11–17 validation.

### L. Remaining Risks

Bottleneck yang belum diperbaiki, keterbatasan testing, serta peluang optimasi lanjutan.

### M. Final Verdict

Status implementasi: PASS / CONDITIONAL PASS / FAIL.

Simpan artefak benchmark dan browser trace pada folder laporan terorganisasi atau scratch directory yang sesuai, tanpa memenuhi repository dengan file besar yang tidak diperlukan.

---

## 18 — DEFINITION OF DONE

Task dapat dinyatakan selesai apabila:

1. Baseline Lighthouse benar-benar diukur.
2. Bottleneck utama teridentifikasi.
3. Perbaikan dilakukan berdasarkan evidence.
4. Lighthouse diukur ulang dengan kondisi yang setara.
5. Mobile dan desktop dibandingkan.
6. Initial load meningkat atau tidak mengalami regresi bermakna.
7. GSAP Spectral Transition tetap utuh secara visual.
8. Animasi tidak mengalami stuck atau blocking.
9. Tidak ada masalah focus dan scroll restoration baru.
10. Reduced motion berjalan benar.
11. Tidak ada layout shift baru.
12. Navbar Task 16.1 tetap normal.
13. Semua 22 canonical JSON tetap utuh.
14. Semua pengujian relevan lulus.
15. Laporan berisi angka before/after yang dapat diverifikasi.

**Jangan menyatakan Lighthouse 100 atau 60 FPS tanpa bukti pengukuran aktual.**

---

## 19 — EXECUTION WORKFLOW

Lakukan secara berurutan:

**STEP 1 — INSPECT**

Baca project skills dan source aktual.

**STEP 2 — BASELINE**

Jalankan Lighthouse, analisis JS/assets, dan trace transisi GSAP sebelum perubahan.

**STEP 3 — PRIORITIZE**

Pilih bottleneck dengan dampak terbesar dan risiko regresi terendah.

**STEP 4 — IMPLEMENT**

Lakukan targeted performance optimization.

**STEP 5 — BENCHMARK AGAIN**

Bandingkan hasil sebelum/sesudah menggunakan kondisi setara.

**STEP 6 — REGRESSION TEST**

Verifikasi Navbar, transisi, aksesibilitas, halaman, dan canonical data.

**STEP 7 — REPORT**

Susun laporan lengkap dan rekomendasi berikutnya.

**STEP 8 — STOP**

Hentikan pekerjaan setelah laporan final. Jangan commit atau deploy.

---

## FINAL INSTRUCTION

Implement **Task 18 — Lighthouse Performance Optimization & Smooth Spectral Transition**.

Use actual project skills, source code, browser tracing, and measurement evidence.

Prioritize:

1. Real-world user experience.
2. Mobile Lighthouse performance.
3. Core Web Vitals.
4. Smooth GSAP Spectral Transition.
5. SvelteKit rendering efficiency.
6. Image and asset optimization.
7. Accessibility preservation.
8. Regression safety.

**Do not chase synthetic benchmark scores at the expense of real navigation quality.**

The finished website must remain visually faithful to the existing Balmon Pekanbaru design while loading faster, responding more smoothly, and maintaining reliable navigation transitions.

Perform the implementation, compare real before/after measurements, document the evidence, and stop for user review.
