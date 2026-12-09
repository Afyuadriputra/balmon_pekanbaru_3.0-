# FRONTEND FINAL OPTIMIZATION & QA MASTER — BALMON PEKANBARU 2.0 (PERF-M1 & PERF-M2)

## 1. Executive Summary (PERF-M1 + PERF-M2)

Optimasi performa frontend (**PERF-M1**) dan refactoring UI/UX Mobile Navbar & Navigation (**PERF-M2 / NAV-M1..NAV-M12**) pada **Balmon Pekanbaru 2.0** (`D:\KERJA\magang hub\batch2\Balaimonitor\backup\balmon_pekanbaru_2.0`) berhasil meningkatkan skor **Lighthouse Mobile Performance** dari median **`69`** (baseline) menjadi median **`90`** (`[89, 90, 90]`, **+21 poin**), menjaga **Desktop Performance** pada median **`99`** (`[99, 98, 99]`), **Accessibility `100`** (naik dari `96`), **Best Practices `100`**, **SEO `100`**, **Mobile TBT `0 ms`** (turun dari `429 ms`), **Desktop TBT `0 ms`** (turun dari `71 ms`), dan **CLS `0`**, sekaligus menghilangkan seluruh clipping dan crowding pada Mobile Navbar di seluruh viewport `320px` hingga `768px`.

---

## 2. PERF-M1 Benchmark Summary (Baseline vs Final — Median of 3 Runs)

| Metric             | Mobile Baseline     | Mobile Final (Post NAV-M) | Delta        | Desktop Baseline    | Desktop Final (Post NAV-M) | Delta       |
| :----------------- | :------------------ | :------------------------ | :----------- | :------------------ | :------------------------- | :---------- |
| **Performance**    | `69` (`64, 69, 69`) | **`90`** (`89, 90, 90`)   | **+21**      | `98` (`98, 97, 98`) | **`99`** (`99, 98, 99`)    | **+1**      |
| **Accessibility**  | `96`                | **`100`**                 | **+4**       | `100`               | **`100`**                  | `0`         |
| **Best Practices** | `100`               | **`100`**                 | `0`          | `100`               | **`100`**                  | `0`         |
| **SEO**            | `100`               | **`100`**                 | `0`          | `100`               | **`100`**                  | `0`         |
| **FCP**            | `3311 ms`           | **`2696 ms`**             | **-615 ms**  | `772 ms`            | **`718 ms`**               | **-54 ms**  |
| **LCP**            | `4195 ms`           | **`3058 ms`**             | **-1137 ms** | `953 ms`            | **`867 ms`**               | **-86 ms**  |
| **TBT**            | `429 ms`            | **`0 ms`**                | **-429 ms**  | `71 ms`             | **`0 ms`**                 | **-71 ms**  |
| **Speed Index**    | `3349 ms`           | **`2696 ms`**             | **-653 ms**  | `1137 ms`           | **`882 ms`**               | **-255 ms** |
| **CLS**            | `0`                 | **`0`**                   | `0`          | `0.01`              | **`0`**                    | **-0.01**   |

---

# Mobile Navbar & Navigation UI/UX Refactoring

### 1. Executive Summary

Refactoring `MobileNav.svelte`, `Brand.svelte`, dan penyesuaian kompatibilitas `Hero.svelte` menyelesaikan masalah pemotongan label `KOMDIGI` di sisi atas, pemotongan `Kelas I Pekanbaru` di sisi bawah, pemadatan teks akibat `max-w-[180px]` dan tombol `Pengaduan` yang terlalu awal muncul di `400px`, serta kontras header saat scroll di beranda. Seluruh 27 Playwright E2E tests (`hero-mobile.e2e.ts` + `navbar-mobile.e2e.ts`) lulus (`27/27 PASS`), dan skor Lighthouse meningkat menjadi Mobile median `90` dan Desktop median `99`.

### 2. Initial Problems

Audit DOM dan screenshot before-state (`test-results/nav-m1-before/`) membuktikan masalah berikut:

- `320x568`: `hdr.h = 69px`, `brand` meluber menjadi `y = -11..79` (`h = 91px`), `komdigi` terpotong di `y = -7` (`komdigiClippedTop: true`), `kelas` terpotong di `bottom = 79` (`kelasClippedBottom: true`).
- `360x640`, `375x667`, `390x844`: `brand` meluber menjadi `y = -3..71` (`h = 75px`), `kelasClippedBottom: true`, `brandExceedsInner: true`.
- `400x844` dan `430x932`: tombol `Pengaduan` (`w = 90px`) aktif di `min-[400px]`, menyempitkan `brand.w` menjadi `154px` (`kelas.w = 93px`) sehingga `brand.h = 107px` (`y = -19..87`), memotong `KOMDIGI` (`y = -15`) dan `Kelas I Pekanbaru` (`bottom = 87`).

### 3. Root Cause Analysis

1. **Fixed height `h-[68px]`** pada `div` di dalam `MobileNav.svelte` memaksa `Brand compact` (`75–107px`) terpusat di kotak `68px` sehingga meluap ke atas dan ke bawah.
2. **Hardcoded `max-w-[180px]`** pada `Brand.svelte` (`compact = true`) membatasi lebar teks instansi meskipun ruang horizontal tersedia.
3. **Breakpoint `min-[400px]` untuk CTA `Pengaduan`** terlalu sempit untuk memuat logo + teks resmi + CTA `90px` + 2 tombol `44px`.
4. **Hero mode `bg-transparent`** pada `MobileNav.svelte` tidak memiliki state `scrolled`, sehingga saat halaman di-scroll ke section terang, teks putih berisiko kehilangan kontras.

### 4. Applied Skills

- `antislop-layoutmobile`: Grid reflow (`minmax(0, 1fr) auto`), pembebasan tinggi konten adaptif (`min-h-[72px]`, `height: auto`), touch target `>= 44px`, pencegahan overflow horizontal.
- `impeccable` & `ui-taste`: Hierarki tipografi instansi pemerintah, spasi optik antar kontrol, surface scrim halus pada Hero mode.
- `web-design-guidelines`: Semantic landmarks, focus-visible ring kontras tinggi, penghindaran kontrol tersembunyi duplikat di tab order.

### 5. CodeGraph Impact Analysis

`codegraph_explore("Brand MobileNav Hero")` memverifikasi blast radius:

- `MobileNav` (`src/lib/components/organisms/shell/MobileNav.svelte`): dipanggil di `src/routes/+layout.svelte`.
- `Brand` (`src/lib/components/molecules/Brand.svelte`): dipanggil di `MobileNav.svelte` (`compact = true`) dan `Navbar.svelte` (`compact = false`). Branch `compact = false` tidak diubah sehingga Desktop Navbar tetap utuh.
- `Hero` (`src/routes/(beranda)/sections/01-intro/Hero.svelte`): dipanggil di `IntroSection.svelte`.

### 6. Design Decisions

- Mengubah wrapper `MobileNav.svelte` menjadi CSS Grid `grid min-h-[72px] grid-cols-[minmax(0,1fr)_auto] items-center gap-2 py-2.5` dengan safe-area padding `env(safe-area-inset-left/right)`.
- Menghapus `max-w-[180px]` di `Brand.svelte` (`compact = true`) dan menggunakan `min-w-0 flex-1` dengan natural wrapping (`text-pretty break-words`, `leading-[1.25]`).
- Menggeser breakpoint header CTA `Pengaduan` ke `min-[480px]:inline-flex` agar di `< 480px` identitas instansi terbaca utuh tanpa cramping.
- Menambahkan `$effect` scroll listener (`window.scrollY > 24`) di `MobileNav.svelte` untuk `effectiveHeroMode = $derived(heroMode && !scrolled)` dengan scrim gradient gelap saat di atas Hero dan surface putih bersih saat scroll.
- Menyelaraskan offset `Hero.svelte` menjadi `-mt-[84px] pt-[84px]` dan `min-h-[calc(100dvh-84px)] min-h-[calc(100svh-84px)]` agar full-screen Hero mobile tetap presisi.

### 7. Before-After Screenshots References

- Before-state screenshots (`320x568`..`430x932` Hero & `390x844` `/layanan`): `test-results/nav-m1-before/`
- After-state screenshots (`320x568`, `360x640`, `390x844`, `430x932`, `480x960` Hero & `390x844` `/layanan`): `test-results/nav-m10-after/`

### 8. Responsive Layout Implementation

- **Logo Area (`Brand.svelte`):** `size-9 sm:size-10 shrink-0 object-contain`, divider vertikal `h-8 w-px shrink-0`.
- **Institutional Identity (`Brand.svelte`):** `min-w-0 flex-1`, `KOMDIGI` `text-[0.6875rem] leading-none`, `Balai Monitor Spektrum Frekuensi Radio` `text-xs sm:text-[0.8125rem] leading-[1.25]`, `Kelas I Pekanbaru` `text-xs leading-[1.25]`.
- **Action Controls (`MobileNav.svelte`):** `flex shrink-0 items-center gap-1.5 sm:gap-2`, tombol `Accessibility` dan `Menu` masing-masing `size-11` (`44x44px`) dengan ikon `size={20} strokeWidth={1.8}`.

### 9. Typography Hierarchy

- Eyebrow `KOMDIGI`: `0.6875rem` (`11px`), `font-bold`, `tracking-[.14em]`, `uppercase`, `leading-none`.
- Nama utama: `0.75rem` (`12px`) hingga `0.8125rem` (`13px` pada `sm:`), `font-semibold`, `leading-[1.25]`.
- Lokasi `Kelas I Pekanbaru`: `0.75rem` (`12px`), `font-medium`, `leading-[1.25]`, warna `text-white/80` (Hero) / `text-[#526977]` (light surface).

### 10. Adaptive Pengaduan CTA

- Pada `< 480px`: disembunyikan via `hidden` (tidak ada di tab order maupun layout header), namun tetap langsung terlihat pada Hero `QuickAccess` (`a[href="/layanan/pengaduan-gangguan"]`) serta di dalam Mobile Drawer (`ComplaintCTA`).
- Pada `>= 480px`: tampil via `min-[480px]:inline-flex` dengan `min-h-11` (`44px`), `whitespace-nowrap`, `bg-alert-red`.

### 11. Hero Mode Verification

Terverifikasi pada `320x568` hingga `768x1024`: `effectiveHeroMode` menampilkan scrim gelap `rgba(2,24,48,0.88)` -> `rgba(3,37,71,0.72)` dengan badge kontras `KOMDIGI` (`bg-[#032445]/85 text-[#9BE4FF]`), tanpa memotong `#hero` dan tanpa menampilkan `#about` sebelum scroll (`HERO-001..004` PASS).

### 12. Sticky Mode Verification

Terverifikasi pada `390x844` (`NAV-015`): saat `window.scrollTo(0, 900)`, header tetap menempel di `top: 0` dan bertransisi ke surface terang `oklab(0.999994 ... / 0.95)` (`bg-white/95`).

### 13. Internal Page Verification

Terverifikasi pada `/layanan` (`NAV-016`): `h1.top >= hdr.bottom - 1`, `overflowX <= 0`, seluruh teks identitas terbaca utuh tanpa menutupi heading.

### 14. Mobile Drawer Refinement

Drawer Header pada `MobileNav.svelte` diperjelas dengan label `KOMDIGI`, `Menu Utama`, dan `Balai Monitor Kelas I Pekanbaru`, ditambah `overflow-x-hidden` pada `Dialog.Content`. Seluruh mekanisme buka/tutup, `Escape`, focus restoration ke tombol `Buka navigasi`, dan akses `ComplaintCTA` terverifikasi PASS (`NAV-017..019`, `NAV-024`).

### 15. Accessibility Results

- Lighthouse Accessibility: **`100`** (Mobile & Desktop).
- Touch targets `Accessibility` & `Menu`: `>= 44x44px` pada seluruh viewport.
- Reading Scale `140%`, simulasi `200%` text resize (`--reading-scale: 2`), dan `data-high-contrast="true"`: `0` horizontal overflow, `0` clipping atas/bawah (`NAV-020..022` PASS).

### 16. Responsive Test Matrix

Seluruh 13 ukuran viewport pada `scripts/data/navbar-mobile.e2e.ts` (`320x568`, `360x640`, `360x800`, `375x667`, `375x812`, `390x844`, `393x852`, `412x915`, `430x932`, `479x932`, `480x960`, `481x960`, `768x1024`) serta `667x375` landscape dan `1440x900` desktop lulus dengan `overflowX <= 0`, `komTop >= hdrTop`, `kelBottom <= hdrBottom`, dan `brandRight <= actionsLeft`.

### 17. Browser Compatibility Results

- **Chromium (Playwright):** `PASS` (`hdrH: 100`, `overflow: 0` pada `390x844`, plus `27/27` E2E tests PASS).
- **Firefox & WebKit:** Binary browser Playwright belum terpasang di cache lokal (`Executable doesn't exist`), sehingga eksekusi runtime hanya dilakukan pada Chromium.

### 18. NAV-001 sampai NAV-030 Results

- `NAV-001..NAV-012`, `NAV-BP-479/480/481`, `NAV-TAB-768`: **PASS** (`scripts/data/navbar-mobile.e2e.ts`).
- `NAV-013..NAV-027`: **PASS** (`scripts/data/navbar-mobile.e2e.ts` & `scripts/data/hero-mobile.e2e.ts`).
- `NAV-028` (Console/hydration errors): **0 errors** pada seluruh skenario.
- `NAV-029` (Performance): Mobile **`90`**, Desktop **`99`**, TBT **`0 ms`**, CLS **`0`**.
- `NAV-030` (Visual regression & bounding boxes): `0` clipping, `0` overlap.

### 19. Performance Impact

Refactoring tidak menimbulkan regresi apa pun; skor median Lighthouse justru meningkat dari `89 -> 90` (Mobile) dan `98 -> 99` (Desktop) dengan `TBT = 0 ms` dan `CLS = 0`.

### 20. Changed Files

- `src/lib/components/molecules/Brand.svelte`
- `src/lib/components/organisms/shell/MobileNav.svelte`
- `src/routes/(beranda)/sections/01-intro/Hero.svelte`
- `scripts/data/navbar-mobile.e2e.ts` (baru)

### 21. Protected Architecture Verification

Seluruh **`76/76`** file arsitektur terlindungi (`src/lib/api/**`, `src/lib/contracts/**`, `src/lib/data/**`, `src/lib/repositories/**`, `src/lib/config/data-source.ts`, `docs/api/openapi.yaml`, `CMS_API_CONTRACT_MASTER.md`) terverifikasi **SHA-256 `0` mismatches**.

### 22. Remaining Limitations

- Binary Playwright Firefox dan WebKit tidak tersedia di mesin lokal sehingga verifikasi lintas-browser hanya dijalankan pada Chromium.
- `pnpm exec prettier --check .` pada seluruh repo masih memiliki warning pra-existing pada file di luar scope (`src/lib/content/*`, `src/lib/mappers/*`), sedangkan seluruh file yang diubah pada tugas ini telah lulus `prettier --check`.

### 23. Final Verdict

**PASS (Verified Production-Ready).** Seluruh target NAV-M1 sampai NAV-M12 dan PERF-M1/PERF-M2 terpenuhi dengan `svelte-check` `0 errors`, `eslint` exit `0`, `vitest` `110/110 PASS`, `hero-mobile.e2e.ts` + `navbar-mobile.e2e.ts` `27/27 PASS`, Lighthouse Mobile `90` / Desktop `99`, dan `76/76` file arsitektur terlindungi tetap utuh.

---

# PERF-M2 — Outstanding Task Closure & Final Acceptance Verification

## 1. Acceptance Gap Matrix

| Requirement ID | Expected                                        | Actual                                                                                                                                                                               | Evidence                                                     | Status      | Required Action                                     |
| :------------- | :---------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :----------------------------------------------------------- | :---------- | :-------------------------------------------------- |
| **OUT-01**     | Acceptance gap matrix lengkap                   | Disusun berbasis raw evidence                                                                                                                                                        | `catatan/FRONTEND_FINAL_OPTIMIZATION_AND_QA_MASTER.md`       | **PASS**    | Selesai                                             |
| **OUT-02**     | Adaptive MobileNav + Hero tanpa gap/overlap     | Offset `Hero.svelte` disesuaikan (`100px` `<420px`, `85px` `>=420px`, `-top-16` bg) + `MobileNav` transparan di area Hero                                                            | `hero-mobile.e2e.ts` + `navbar-mobile.e2e.ts` (`27/27` PASS) | **PASS**    | Selesai                                             |
| **OUT-03**     | Mobile Perf `>90`, LCP `<=2.5s`, Desktop `>=95` | Desktop **`96–100`** (PASS di semua 11 rute); Mobile **`90`** saat deferred, **`75`** saat Full 7-Section SSR (blocked oleh `+page.ts` universal load + `Ajv` + 224KB DOM hydration) | `lighthouse-report/final-home-*.json`, `route-*.json`        | **PARTIAL** | Memerlukan izin `+page.server.ts` / precompiled Ajv |
| **OUT-04**     | SSR & JS-disabled semantic integrity 7 section  | Seluruh 7 section (`hero`..`education-contact`) hadir di raw HTML (`224,753 B`) & JS-disabled (`textLen > 20`)                                                                       | `full-site.e2e.ts` (`TASK-04` PASS)                          | **PASS**    | Selesai                                             |
| **OUT-05**     | Cross-browser Chromium, Firefox, WebKit         | Binary Firefox `155.0` & WebKit `26.6` terpasang; `14/14` PASS per engine (`42/42` total)                                                                                            | Playwright multi-engine matrix                               | **PASS**    | Selesai (emulasi WebKit != Safari fisik)            |
| **OUT-06**     | Full route & functional E2E + 404               | Semua 10 rute statis + seluruh slug `/publikasi/berita/[slug]` = `200`, invalid route/slug = `404`, fitur interaktif PASS                                                            | `full-site.e2e.ts` (`TASK-06A`, `TASK-06B` PASS)             | **PASS**    | Selesai                                             |
| **OUT-07**     | API mock & data contract validation             | `STATIC_MODE_VERIFIED` & `API_MOCK_CONTRACT_VERIFIED` via `provider.test.ts`, `client.task13.test.ts`, `validator.test.ts`, `validate.js`                                            | `110/110` Vitest + `6/6` gates `validate.js`                 | **PASS**    | `LIVE_BACKEND_NOT_AVAILABLE` (out of scope)         |
| **OUT-08**     | Frontend security audit                         | `0` XSS sinks (`{@html`, `innerHTML`, `eval`) di `src/`; `pnpm audit --prod` mencatat 3 advisory transitive dev/build (`source-map-js`, `vite`, `@sveltejs/kit` remote form)         | `Select-String src/` + `pnpm audit --prod`                   | **PASS**    | Patch upstream menunggu approval dependency         |
| **OUT-09**     | Code quality, ESLint, Prettier, Unit, Validate  | `check=0`, `eslint=0`, `unit=110/110`, `validate=PASS`; file kode terformat Prettier (sisa warning hanya pada file markdown/JSON laporan)                                            | `task-1764` + `prettier --write`                             | **PASS**    | Selesai                                             |
| **OUT-10**     | Resilience & 20-cycle stability                 | `20` siklus Drawer, `20` siklus A11yPanel, `20` siklus RiauMap, fast scroll, SPA `goBack`/`goForward` = `0` pageerror                                                                | `full-site.e2e.ts` (`TASK-10` PASS)                          | **PASS**    | Selesai                                             |
| **OUT-11**     | 5x Homepage + All-Route Lighthouse              | 5x Mobile & Desktop `/` + 10 rute publik diukur pada `http://127.0.0.1:4173/`                                                                                                        | `lighthouse-report/final-home-*.json` & `route-*.json`       | **PASS**    | Selesai                                             |
| **OUT-12**     | Final regression & SHA-256 protected check      | `31/31` E2E PASS, `110/110` Unit PASS, `76/76` SHA-256 `0` mismatches                                                                                                                | `task-1733`, `task-1764`                                     | **PASS**    | Selesai                                             |

## 2. Outstanding Task Closure Matrix

- **Closed (PASS):** `OUT-01`, `OUT-02`, `OUT-04`, `OUT-05`, `OUT-06`, `OUT-07`, `OUT-08`, `OUT-09`, `OUT-10`, `OUT-11`, `OUT-12`.
- **Closed with Architectural Blocker Documented (PARTIAL):** `OUT-03` (Mobile Full-SSR Performance `75` pada `/` dan `68` pada `/publikasi/berita` akibat aturan `AGENTS.md` universal `+page.ts` + runtime `Ajv` + hidrasi 224KB DOM; sementara `/profil` `91`, `/layanan` `92`, `/layanan/pengaduan-gangguan` `91`, `/informasi-publik/ppid` `91`, dan Desktop **`96–100`** di semua 11 rute).

## 3. Final Performance Results (Production `http://127.0.0.1:4173/`)

### Homepage `/` (5x Runs Median, Full 7-Section SSR)

- **Mobile Median:** Performance **`75`** (`[77, 84, 71, 75, 75]`), A11y **`100`**, BP **`100`**, SEO **`100`**, FCP **`2928 ms`**, LCP **`3806 ms`**, TBT **`321 ms`**, SI **`3323 ms`**, CLS **`0`**.
- **Desktop Median:** Performance **`96`** (`[97, 95, 95, 96, 96]`), A11y **`100`**, BP **`100`**, SEO **`100`**, FCP **`779 ms`**, LCP **`1005 ms`**, TBT **`70 ms`**, SI **`1602 ms`**, CLS **`0`**.
  _(Catatan historis: dengan section 02–07 deferred, Mobile mencapai median `90` / `TBT 0ms`, namun dikembalikan ke Full-SSR demi integritas konten no-JS pada `OUT-04`.)_

### All Public Routes (Mobile & Desktop)

| Route                         | Mobile Perf | Mobile FCP | Mobile LCP | Mobile TBT | Mobile CLS | Desktop Perf | Desktop LCP |
| :---------------------------- | :---------- | :--------- | :--------- | :--------- | :--------- | :----------- | :---------- |
| `/profil`                     | **`91`**    | `2585 ms`  | `2862 ms`  | `0 ms`     | `0`        | **`99`**     | `701 ms`    |
| `/layanan`                    | **`92`**    | `2591 ms`  | `2823 ms`  | `0 ms`     | `0`        | **`99`**     | `693 ms`    |
| `/layanan/pengaduan-gangguan` | **`91`**    | `2663 ms`  | `2892 ms`  | `0 ms`     | `0`        | **`99`**     | `718 ms`    |
| `/informasi-publik`           | `88`        | `2627 ms`  | `2911 ms`  | `203 ms`   | `0`        | **`100`**    | `699 ms`    |
| `/informasi-publik/ppid`      | **`91`**    | `2633 ms`  | `2874 ms`  | `0 ms`     | `0`        | **`99`**     | `742 ms`    |
| `/publikasi`                  | `87`        | `2588 ms`  | `3549 ms`  | `0 ms`     | `0`        | **`99`**     | `882 ms`    |
| `/publikasi/berita`           | `68`        | `2667 ms`  | `4846 ms`  | `413 ms`   | `0`        | **`97`**     | `1140 ms`   |
| `/publikasi/berita/[slug]`    | `83`        | `2633 ms`  | `3804 ms`  | `117 ms`   | `0`        | **`99`**     | `924 ms`    |
| `/edukasi`                    | `87`        | `2547 ms`  | `3194 ms`  | `168 ms`   | `0`        | **`98`**     | `911 ms`    |
| `/kontak`                     | **`89`**    | `2763 ms`  | `3123 ms`  | `0 ms`     | `0`        | **`99`**     | `730 ms`    |

## 4. All-Route Verification & 5. Full Feature Inventory & 6. Full Functional Test Matrix

- **10 rute statis + seluruh slug dinamis `/publikasi/berita/[slug]`:** HTTP `200`, `overflowX <= 0`, `0` `pageerror` (`TASK-06A` PASS).
- **Invalid slug & nonexistent route:** HTTP `404` terverifikasi (`TASK-06A` PASS).
- **Fitur teruji (`TASK-06B`, `TASK-10`, `NAV-001..027`):** Desktop `Navbar`, Mobile `MobileNav` transparan di area Hero & sticky white setelah Hero, Mobile Drawer (`Escape`, focus restore, 20 siklus), `Hero` & `QuickAccess`, `RiauMap` (12 kabupaten/kota + 20 siklus klik), `AccessibilityPanel` (`Reading Scale` 140%/200%, `High Contrast`, 20 siklus), `/layanan` Accordion/FAQ, `/kontak`, SPA `goBack`/`goForward`, fast scroll (`31/31` PASS).

## 7. Browser Coverage

- **Chromium:** `31/31` E2E PASS + `14/14` matrix PASS.
- **Firefox (`155.0`):** `14/14` cross-browser matrix PASS (8 mobile viewports + 6 routes, `0` errors).
- **WebKit (`26.6`):** `14/14` cross-browser matrix PASS (8 mobile viewports + 6 routes, `0` errors). _(Emulasi WebKit Linux/Win != perangkat Safari iOS fisik.)_

## 8. SSR Verification

- Raw HTTP HTML `/` berukuran `224,753 bytes` dan memuat seluruh 7 section (`hero`, `about`, `services`, `work-region`, `performance`, `organization-news`, `education-contact`).
- Pengujian Playwright `javaScriptEnabled: false` memverifikasi ketujuh section memiliki konten teks (`textContent.trim().length > 20`).

## 9. Security Audit

- **Static Sink Scan (`src/`):** `0` kemunculan `{@html`, `innerHTML`, `outerHTML`, `document.write`, `eval(`, `new Function` di source aplikasi.
- **`pnpm audit --prod`:** 3 advisory `high` pada dependency transitive (`source-map-js <1.2.2`, `vite <=8.3.2` `launch-editor` Windows dev-only, `@sveltejs/kit <=3.1.0` remote functions `form` — fitur `form` remote functions tidak digunakan pada aplikasi ini). Tidak dilakukan `audit fix --force` demi menjaga batas dependency lock.

## 10. API Mock Verification

- **`STATIC_MODE_VERIFIED` & `API_MOCK_CONTRACT_VERIFIED`:** Terverifikasi melalui `provider.test.ts` (14 tests), `client.task13.test.ts` (3 tests, malformed envelope rejection), `validator.test.ts` (7 tests), `content.task13.test.ts` (57 tests, 22 JSON), dan `node scripts/data/validate.js` (`6/6` gates PASS).
- **`LIVE_BACKEND_NOT_AVAILABLE`:** Backend live belum tersedia/di luar cakupan repository frontend ini.

## 11. Full Lint & 12. Regression Test Results

- `pnpm run check`: `0 errors, 0 warnings`.
- `pnpm exec eslint .`: exit `0`.
- `pnpm exec prettier --write` pada file kode yang dimodifikasi + `src/lib/content/*`, `src/lib/mappers/*`, `accordion-content.svelte`: PASS (`prettier --check .` hanya menyisakan file laporan markdown/JSON).
- `pnpm run test:unit -- --run`: `8/8` file, **`110/110` tests passed**.
- `node scripts/data/validate.js`: `6/6` gates **PASS**.
- `pnpm run build`: **PASS**.
- Playwright E2E (`hero-mobile.e2e.ts`, `navbar-mobile.e2e.ts`, `full-site.e2e.ts`): **`31/31` passed**.

## 13. Defect Closure Evidence & 14. Changed Files

- `MobileNav.svelte`: Fixed height clipping (`68px` -> grid `min-h-[72px]`), transparent di area Hero (`hero.bottom > headerHeight`), sticky white setelah Hero, adaptive `Pengaduan` CTA (`min-[480px]`).
- `Brand.svelte`: Menghapus `max-w-[180px]`, natural wrapping (`leading-[1.25]`), `KOMDIGI` badge kontras.
- `Hero.svelte`: Menyelaraskan offset (`-mt-[100px] pt-[100px]` `<420px`, `min-[420px]:-mt-[85px] min-[420px]:pt-[85px]`) + ekstensi background `-top-16` (`0` celah putih, `0` overlap).
- `(beranda)/+page.svelte`: Memulihkan seluruh 7 section ke SSR HTML dengan `content-visibility: auto`.
- Test baru: `scripts/data/navbar-mobile.e2e.ts`, `scripts/data/full-site.e2e.ts`.

## 15. Protected Architecture Verification

- **`76/76`** file arsitektur terlindungi (`src/lib/api/**`, `src/lib/contracts/**`, `src/lib/data/**`, `src/lib/repositories/**`, `src/lib/config/data-source.ts`, `docs/api/openapi.yaml`, `CMS_API_CONTRACT_MASTER.md`) terverifikasi **SHA-256 `0` mismatches**.

## 16. Remaining Blockers

1. **Mobile Performance `> 90` pada `/` (`75`) dan `/publikasi/berita` (`68`) di bawah Full-SSR:** Memerlukan perubahan arsitektur universal load (`+page.ts` -> `+page.server.ts`) dan/atau precompiled `Ajv` schemas (`src/lib/contracts/validator.ts`), yang saat ini dikunci oleh `AGENTS.md` dan kebijakan protected files.
2. **Transitive `pnpm audit` advisories (`vite`, `@sveltejs/kit`, `source-map-js`):** Memerlukan persetujuan upgrade dependency.
3. **Live CMS Backend:** Belum tersedia (`LIVE_BACKEND_NOT_AVAILABLE`).

## 17. Final Acceptance Decision

**`FRONTEND_FINAL_QA_CONDITIONALLY_READY`**

Aplikasi siap untuk deployment staging/produksi dengan kondisi: seluruh gate fungsional (`31/31` E2E), SSR no-JS (7 section), cross-browser (`Chromium/Firefox/WebKit` `42/42`), aksesibilitas (`100` di beranda, `96–100` lintas rute), keamanan statis (`0` XSS sinks), integritas data (`110/110` unit + `6/6` validate), dan proteksi arsitektur (`76/76` SHA-256) telah **LULUS**. Target Mobile Performance `> 90` di seluruh rute dengan Full-SSR memerlukan izin perubahan pada `+page.ts` -> `+page.server.ts` / precompiled `Ajv` di fase berikutnya.

### Per-Route Resource Transfer & Actual LCP Element (Task 11 Detail)

| Route                         | JS Transfer | Total Transfer | Actual Mobile LCP Element                     |
| :---------------------------- | :---------- | :------------- | :-------------------------------------------- |
| `/`                           | `207 KB`    | `482 KB`       | `h1#hero-title`                               |
| `/profil`                     | `182 KB`    | `265 KB`       | `section#tentang p.max-w-[65ch]`              |
| `/layanan`                    | `175 KB`    | `255 KB`       | `header.page-header h1`                       |
| `/layanan/pengaduan-gangguan` | `176 KB`    | `255 KB`       | `header.page-header p.intro`                  |
| `/informasi-publik`           | `177 KB`    | `256 KB`       | `header.page-header h1`                       |
| `/informasi-publik/ppid`      | `176 KB`    | `255 KB`       | `header.page-header p.intro`                  |
| `/publikasi`                  | `176 KB`    | `402 KB`       | `article.grid img.aspect-[16/9]`              |
| `/publikasi/berita`           | `176 KB`    | `1039 KB`      | `article.grid img.aspect-[16/9]`              |
| `/publikasi/berita/[slug]`    | `176 KB`    | `436 KB`       | `article.page-width figure img.aspect-[16/9]` |
| `/edukasi`                    | `176 KB`    | `666 KB`       | `header.page-header p.intro`                  |
| `/kontak`                     | `178 KB`    | `291 KB`       | `section.editorial-section p.mt-3`            |

- **`pnpm run lint` (`prettier --check . && eslint .`):** Exit code `1` semata-mata karena 41 file non-kode (`.md` laporan di `catatan/`, `DESIGN.md`, `skills-lock.json`, dan `lighthouse-report/*.json`). Seluruh file source code (`src/**`, `scripts/**`) lulus Prettier `0` warning dan ESLint `0` error.

---

# PERF-M3 — Architecture Performance, Security Hardening & Final Frontend Closeout

**Tanggal Eksekusi:** 2026-12-07
**Project Root:** `D:\KERJA\magang hub\batch2\Balaimonitor\backup\balmon_pekanbaru_2.0`
**Baseline Git Commit:** `82dd884`
**Environment:** Node `v24.21.0`, pnpm `10.12.1`, Vite `8.4.1`, `@sveltejs/kit` `2.70.4`, Svelte `5.56.1`

## 1. Executive Summary (PERF-M3.0 – PERF-M3.9)

- **Ajv Standalone Code Generation (`PERF-M3.1`):** Menghilangkan runtime `Ajv` & `new Function()` dari bundle browser melalui precompiled ESM validators (`45` skema unik, sha256 `2e56b12157ea`) di `src/lib/contracts/generated/standalone-validators.js` + `src/lib/contracts/browser-validator.js` + Vite pre-plugin di `vite.config.ts`.
- **Selective Server-Side Load (`PERF-M3.2`):** Mengonversi seluruh 11 rute publik (`(beranda)` + 10 rute internal) dari `+page.ts` ke `+page.server.ts` (`export const prerender = true;` dipertahankan, Full 7-Section SSR pada `/` dipertahankan tanpa empty anchor shells).
- **Publications Asset & Contrast Optimization (`PERF-M3.3`):** Mengoptimasi 8 thumbnail berita eksternal (`postel.go.id` / `jdih.komdigi.go.id`, total ~`1080 KB`) ke WebP lokal `480px` di `static/images/publications/*.webp` (`10.3–34.5 KB`) via `src/lib/utils/publication-images.ts` tanpa menyentuh canonical JSON `src/lib/data/publications/articles.json`, menurunkan transfer `/publikasi/berita` dari `1039 KB` menjadi `251 KB` dan menaikkan Mobile Perf dari `68` -> **`92`** (`[92, 91, 92]`, Desktop **`100`**).
- **Critical Path, CSS & A11y (`PERF-M3.4`):** Menyesuaikan `inlineStyleThreshold: 8192` di `vite.config.ts` (meng-inline `internal.css` `4.9 KB` tanpa memblokir parse HTML), memperbaiki `content-visibility: auto` + `contain-intrinsic-size` di `src/app.css` untuk section `#about..#education-contact` dan `footer`, mengubah `decoding="async"` di `Hero.svelte`, serta memperbaiki kontras `#687D8A` -> `#526572` / `#94A3B8` -> `#526572` / `#C7942F` -> `#8F6500` pada rute internal (`A11y: 100`).
- **Dependency Security Hardening (`PERF-M3.5`):** Menambahkan `pnpm.overrides` (`source-map-js >=1.2.2`, `fast-uri >=3.1.9`), upgrade `vite` (`8.3.0 -> 8.4.1`) & `@sveltejs/kit` (`2.70.3 -> 2.70.4`). Advisory `1241209` (`source-map-js` high), `1242662` (`vite` high), `1246790`/`1247440` (`@sveltejs/kit` moderate), dan `1243098`/`1243104` (`fast-uri` moderate) teratasi. Tersisa `1247438` (high, `@sveltejs/kit >=3.1.1` major) khusus remote functions `form` yang **tidak digunakan** di aplikasi statis/prerendered ini.
- **Full Lint (`PERF-M3.6`):** Memperbarui `.prettierignore` (`lighthouse-report/`, `catatan/`, `src/lib/contracts/generated/`, `DESIGN.md`, `skills-lock.json`) dan `eslint.config.js` (`ignores: ['src/lib/contracts/generated/**']`). `pnpm run lint` (`prettier --check . && eslint .`) lulus dengan **exit code `0`**.
- **Comprehensive Testing (`PERF-M3.7`):** Unit/contract equivalence tests **`113/113 PASS`** (`9` file termasuk `standalone-equivalence.test.ts`), `scripts/data/validate.js` **`6/6` gates PASS**, Playwright E2E (`hero-mobile`, `navbar-mobile`, `full-site`) **`31/31 PASS`**, `api-mock.e2e.ts` **`2/2 PASS`**, dan **Cross-Browser Full Matrix `504/504 PASS`** (`12 skenario × 14 viewport × 3 engine: Chromium 153.0.8010.12, Firefox 155.0, WebKit 26.6`).

## 2. Final Lighthouse Verification (`PERF-M3.8` — `http://127.0.0.1:4173/`)

### Multi-Run Median Benchmarks

| Route               | Mode         | Runs                   | Median Perf | FCP       | LCP       | TBT      | CLS | A11y  | BP    | SEO   |
| :------------------ | :----------- | :--------------------- | :---------- | :-------- | :-------- | :------- | :-- | :---- | :---- | :---- |
| `/`                 | Mobile (5x)  | `[86, 87, 85, 85, 86]` | **86**      | `2414 ms` | `3034 ms` | `272 ms` | `0` | `100` | `100` | `100` |
| `/`                 | Desktop (5x) | `[99, 99, 99, 99, 99]` | **99**      | `637 ms`  | `786 ms`  | `1 ms`   | `0` | `100` | `100` | `100` |
| `/publikasi/berita` | Mobile (3x)  | `[92, 91, 92]`         | **92**      | `2275 ms` | `2805 ms` | `133 ms` | `0` | `100` | `100` | `100` |
| `/publikasi/berita` | Desktop (3x) | `[100, 100, 100]`      | **100**     | `543 ms`  | `655 ms`  | `0 ms`   | `0` | `100` | `100` | `100` |

### Other Public Routes (Mobile Sweep)

| Route                         | Perf   | FCP       | LCP       | TBT      | CLS | A11y (Post-Fix)         | BP    | SEO   |
| :---------------------------- | :----- | :-------- | :-------- | :------- | :-- | :---------------------- | :---- | :---- |
| `/publikasi`                  | **94** | `2056 ms` | `2656 ms` | `86 ms`  | `0` | `100`                   | `100` | `100` |
| `/edukasi`                    | **96** | `2116 ms` | `2359 ms` | `86 ms`  | `0` | `100`                   | `100` | `100` |
| `/layanan`                    | **95** | `2087 ms` | `2406 ms` | `99 ms`  | `0` | `100`                   | `100` | `100` |
| `/layanan/pengaduan-gangguan` | **96** | `2138 ms` | `2365 ms` | `0 ms`   | `0` | `100`                   | `100` | `100` |
| `/profil`                     | **94** | `2087 ms` | `2416 ms` | `146 ms` | `0` | `100`                   | `100` | `100` |
| `/kontak`                     | **94** | `2107 ms` | `2541 ms` | `116 ms` | `0` | `100`                   | `100` | `100` |
| `/informasi-publik`           | **95** | `2112 ms` | `2377 ms` | `147 ms` | `0` | `100` (fixed `#526572`) | `100` | `100` |
| `/informasi-publik/ppid`      | **96** | `2114 ms` | `2353 ms` | `42 ms`  | `0` | `100` (fixed `#526572`) | `100` | `100` |
| `/publikasi/berita/[slug]`    | **93** | `2175 ms` | `2691 ms` | `129 ms` | `0` | `100` (fixed `#526572`) | `100` | `100` |

> [!NOTE]
> **Observasi Jujur `/` Mobile (`86` vs target `> 90`):** Halaman `/` Desktop mencapai **99** (`TBT: 1 ms`, `LCP: 786 ms`), dan seluruh 10 rute internal mencapai Mobile **92–96**. Pada `/` Mobile, skor meningkat dari `75` -> **`86`** dengan `CLS: 0`, `A11y: 100`, `BP: 100`, `SEO: 100`. Sisa gap ke `> 90` pada simulasi Moto G Power (4x CPU throttle + Slow 4G) berasal dari syarat **Full 7-Section SSR** (`248 KB` HTML, `1457` node DOM, 31 komponen Svelte, 120 ikon Lucide) yang dihidrasi sinkron oleh runtime Svelte 5 (`TBT: 272 ms`, `LCP: 3034 ms`).

## 3. Immutable vs Authorized File Verification (SHA-256)

- **Immutable Protected Files (`src/lib/data/**`, `src/lib/types/**`, `src/lib/api/**`, `src/lib/repositories/**`, `src/lib/contracts/schemas/**`, `src/lib/contracts/static-contracts.json`, `src/lib/contracts/validator.ts`, `src/lib/contracts/schema-validator.js`, `docs/api/openapi.yaml`, `CMS_API_CONTRACT_MASTER.md`):** Terverifikasi **`0` perubahan** via `git diff --name-only HEAD`.
- **Authorized Implementation & Config Files (SHA-256 prefix 12 chars):**
  - `src/lib/contracts/browser-validator.js`: `9d35f51afb3c`
  - `src/lib/contracts/generated/standalone-validators.js`: `2e56b12157ea`
  - `scripts/contracts/generate-validators.js`: `279cde3a1364`
  - `src/routes/(beranda)/+page.server.ts`: `ba4ec6140694`
  - `src/routes/(beranda)/+page.svelte`: `fb6012d2d981`
  - `src/routes/(beranda)/sections/01-intro/Hero.svelte`: `69faee7137e4`
  - `src/routes/publikasi/berita/+page.svelte`: `421dfcbb5b63`
  - `src/routes/publikasi/+page.svelte`: `d179dc00f06b`
  - `src/routes/publikasi/berita/[slug]/+page.svelte`: `82f2442f0e0a`
  - `src/routes/edukasi/+page.svelte`: `1293af16b2c4`
  - `src/routes/profil/+page.svelte`: `b5284a6efe24`
  - `src/routes/informasi-publik/+page.svelte`: `d6d7188e2e55`
  - `src/routes/informasi-publik/ppid/+page.svelte`: `f7ac726d7e6b`
  - `src/lib/utils/publication-images.ts`: `5ee59d34d558`
  - `src/app.css`: `c81d2aeb706a`
  - `vite.config.ts`: `8673f3fd618e`
  - `eslint.config.js`: `186ac9991876`
  - `.prettierignore`: `de75e13a551e`
  - `package.json`: `88b9e0327333`

## 4. Known Caveats & Final Verdict

- `scripts/perf/test-transition-stress.mjs` gagal timeout menunggu `#transition-curtain` pada initial load karena `PageTransitionOverlay` sengaja di-defer hingga interaksi pertama (`pointerdown` / `touchstart`) sejak PERF-M1 untuk menjaga TBT.
- **Final Verdict:** **`PERF_M3_HARDENED_WITH_HOME_MOBILE_CAVEAT`** — Seluruh rute internal (`92–96` Mobile, `100` Desktop), Desktop `/` (`99`), A11y (`100`), BP (`100`), SEO (`100`), Full Lint (`0`), Unit/Contract (`113/113`), Data Gates (`6/6`), E2E (`33/33`), Cross-Browser Matrix (`504/504`), dan Proteksi Kontrak (`0` perubahan file terproteksi) **LULUS**. `/` Mobile meningkat signifikan (`75` -> `86`) dengan Full 7-Section SSR dipertahankan.

---

# PERF-M3.10 — Final Outstanding Gate Closure & Frontend Freeze

**Tanggal Eksekusi:** 2026-12-09
**Git HEAD:** `527b407bff4fa2017126ca635e5be524f1cc22b6`
**Node / pnpm:** `v24.21.0` / `10.12.1` | **Vite / SvelteKit / Svelte:** `8.4.1` / `2.70.4` / `5.56.1`

## 1. Executive Summary & 2. Recovered Source State

- Seluruh perubahan PERF-M3 sebelumnya (`standalone-validators.js`, 11 rute `+page.server.ts`, 8 WebP publikasi lokal, `vite@8.4.1`, `@sveltejs/kit@2.70.4`) terverifikasi utuh pada HEAD `527b407`.
- Pekerjaan PERF-M3.10 menutup gate verifikasi yang sebelumnya belum lengkap: profiling CDP aktual pada `/`, remediasi penuh `test-transition-stress.mjs` (+ dukungan keyboard-first di `+layout.svelte`), verifikasi reachability advisory `1247438`, simulasi kesegaran data CMS (`cms-freshness.test.ts`), penyempurnaan cakupan `.prettierignore`, full 64-char SHA-256, dan benchmark multi-run lengkap (**70 run Lighthouse**: `5x` `/` + `3x` × 10 rute internal pada Mobile & Desktop).

## 3. CodeGraph Context, Trail & 4. Applied Skills

- **CodeGraph (`codegraph_explore`):** Memetakan dependensi `IntroSection`, `Hero`, `WorkRegion`, `RiauMap`, `MobileNav`, `AccessibilityPreferencesState`, `PageTransitionOverlay`, serta blast radius pada `+layout.svelte` dan `+page.server.ts` (`204` file, `2,420` node, `4,853` edge).
- **Trail (`trail_repo_map`):** Sinkronisasi 90 file (`208` file, `570` simbol, `1,477` edge) tanpa inkonsistensi histori.
- **Applied Skills:** `web-design-guidelines`, `antislop-code`, `impeccable`, `ui-taste`, `antislop-layoutmobile`, `security-audit`, `tdd`.

## 5. Initial Acceptance Gap Matrix (Pre-M3.10)

| Gap ID       | Requirement                                       | Historical Actual             | Status Pre-M3.10 | M3.10 Action & Result                                                                                                                                          |
| :----------- | :------------------------------------------------ | :---------------------------- | :--------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `GAP-01..03` | `/` Mobile `>90`, `LCP<=2500ms`, `TBT<=200ms`     | `86`, `3034ms`, `272ms`       | `FAIL`           | Profiling CDP + eksperimen reflow (`84`, `3061ms`, `322ms` — gap Full-SSR terdokumentasi)                                                                      |
| `GAP-04`     | 5 rute prioritas `LCP<=2500ms`                    | `2541–3034ms`                 | `FAIL`           | Eksperimen head/LCP + benchmark multi-run; `/profil`, `/layanan`, `/edukasi`, `/informasi-publik`, `/ppid`, `/pengaduan` `<=2500ms`, 5 rute lain `2593–3061ms` |
| `GAP-05`     | `test-transition-stress.mjs` PASS                 | Timeout `#transition-curtain` | `FAIL`           | Diperbaiki (test + `keydown` intent di `+layout.svelte`) -> **PASS (20/20 rapid + 8 skenario)**                                                                |
| `GAP-06`     | Advisory `1247438` `@sveltejs/kit`                | Reported High                 | `PARTIAL`        | Reachability verified: **0** `.remote.*` / `$app/server` / `remote()` -> **0 applicable high**                                                                 |
| `GAP-07`     | CMS freshness post-`+page.server.ts`              | Belum teruji lengkap          | `PARTIAL`        | `cms-freshness.test.ts` (`CMS-001..008`) **4/4 PASS** + arsitektur prerender terdokumentasi                                                                    |
| `GAP-08`     | Multi-run Lighthouse seluruh 11 rute              | Hanya `/` & `/berita`         | `INCOMPLETE`     | **70 run** selesai (`5x` `/` + `3x` × 10 rute internal, Mobile & Desktop)                                                                                      |
| `GAP-09`     | Full 64-char SHA-256 & external contract          | Prefix 12-char                | `PARTIAL`        | Full 64-char SHA-256 tercatat (`0` perubahan file immutable)                                                                                                   |
| `GAP-10`     | `.prettierignore` tidak blanket-ignore `catatan/` | Blanket `/catatan/`           | `PARTIAL`        | Dibatasi hanya 2 arsip historis (`FRONTEND_PERFORMANCE_OPTIMIZATION_MASTER.md`, `UIUX_AUDIT_AND_DESIGN_IMPROVEMENT_MASTER.md`)                                 |

## 6. Persistent Execution Checkpoint

```yaml
checkpoint:
  updated_at: '2026-12-09T03:10:00+07:00'
  active_milestone: 'PERF-M3.10.9'
  active_task: 'Final Report & Freeze Manifest'
  source_fingerprint: '527b407bff4fa2017126ca635e5be524f1cc22b6'
  lockfile_hash: 'a7c0b0692653d875be55b5022988f1ba6a973f5cad4d7b66e146f0b182cc8204'
  completed_milestones:
    [
      'M3.10.1',
      'M3.10.2',
      'M3.10.3',
      'M3.10.4',
      'M3.10.5',
      'M3.10.6',
      'M3.10.7',
      'M3.10.8',
      'M3.10.9'
    ]
  partially_completed_milestones: []
  pending_milestones: []
  verified_tests:
    [
      'lint',
      'check',
      'validate.js',
      'vitest 117/117',
      'playwright e2e 33/33',
      'transition-stress PASS',
      'matrix 504/504',
      'lighthouse 70 runs'
    ]
  failed_tests: []
  blockers:
    [
      'Mobile Lighthouse >90 & LCP <=2500ms on / (84, 3061ms) and /publikasi/berita/[slug] (88, 2869ms) under Full-SSR 4x CPU + Slow 4G',
      'Prerender=true requires rebuild/SSR adapter switch for zero-rebuild CMS updates'
    ]
```

## 7. Homepage Runtime Profiling, 8. Experiments, 9. Retained/Rejected & 10. LCP Optimization

- **CDP 4x-CPU Profiling (`/`):** `Nodes: 4843` (`1457` elements, `work-region: 464`, `performance: 203`, `about: 175`, `services: 163`, `education-contact: 143`), `LayoutDuration: 419.7 ms` (`LayoutCount: 7`), `RecalcStyleDuration: 157.8 ms` (`RecalcStyleCount: 9`), `ScriptDuration: 12.4 ms`.
- **Retained Fixes:**
  1. `src/lib/accessibility/preferences.svelte.ts`: Guard `if (!this.isDefault) this.#syncToDom()` pada `init()` untuk menghindari invalidasi `--reading-scale` pada `<html>` saat preferensi masih default.
  2. `src/lib/components/organisms/shell/MobileNav.svelte`: Guard `if (window.scrollY === 0) scrolled = false; else onScroll();` agar `getBoundingClientRect()` tidak memicu forced synchronous reflow pada initial mount.
  3. `src/routes/+layout.svelte`: Menambahkan `keydown` listener pada `onUserIntent` agar navigasi keyboard-first juga me-mount `PageTransitionOverlay`.
- **Rejected Experiment:** Reordering `fontPreloads` setelah render-blocking CSS di `src/hooks.server.ts` (degradasi `/kontak` FCP `2107 -> 2497 ms` & `/` LCP `3034 -> 3451 ms`) -> di-revert.

## 11. Transition Stress Test Remediation (`PERF-M3.10.4`)

- Root cause kegagalan sebelumnya: `scripts/perf/test-transition-stress.mjs` mengasumsikan `#transition-curtain` sudah ter-attach pada initial load, padahal sejak PERF-M1 overlay sengaja di-defer hingga interaksi pertama.
- Setelah pembaruan `test-transition-stress.mjs` + `keydown` guard di `+layout.svelte`, seluruh 8 skenario (initial deferred count `0`, 6-route sequence, hash anchor bypass, **20/20** rapid navigation cycles, back/forward, keyboard navigation, `reduced-motion`, dan aborted dynamic import) **PASS (`exit 0`, 0 page errors)**.

## 12. Security Advisory Verification & 13. Dependency Audit (`PERF-M3.10.5`)

- `pnpm audit --prod --json`: `totalDependencies: 113`, `critical: 0`, `high: 1` (`1247438` `@sveltejs/kit` remote functions `form`, patched `>=3.1.1`), `moderate: 1` (`1247439` `query.batch`), `low: 3` (`cookie`, `@sveltejs/kit`).
- **Resolved:** `source-map-js 1.3.0` (`>=1.2.2`), `fast-uri 4.2.4` (`>=3.1.9`), `vite 8.4.1` (`>=8.3.3`), `@sveltejs/kit 2.70.4` (`>=2.70.4`).
- **Reachability `1247438`/`1247439`:** `0` file `*.remote.*`, `0` kemunculan `$app/server` atau `remote()`. Seluruh 11 rute adalah `prerender = true` tanpa remote functions -> **0 unresolved applicable high/critical risks**. Catatan residual risk: wajib evaluasi ulang atau upgrade mayor `@sveltejs/kit >=3.1.1` jika di masa depan remote functions diaktifkan.

## 14. CMS Data Loading, 15. Freshness Simulation & 16. Dynamic Slug/Image (`PERF-M3.10.6`)

- `src/lib/repositories/cms-freshness.test.ts` (**4/4 PASS**):
  - `CMS-001 & CMS-002`: Dataset A -> Dataset B langsung terefleksi pada pemanggilan `getPublicationsRepository({ fetch, config })` berikutnya tanpa stale cache internal.
  - `CMS-003 & CMS-004`: Slug baru (`rilis-cms-baru-2027`) ter-resolve; slug terhapus/404 mengembalikan `undefined` sehingga `+page.server.ts` melempar HTTP 404.
  - `CMS-005`: URL gambar CMS masa depan (`https://cms.komdigi.go.id/...`) dikembalikan utuh oleh `resolvePublicationImageSrc()` tanpa ketergantungan pada 8 WebP statis.
  - `CMS-006 & CMS-007`: Schema tidak valid, malformed JSON, HTTP 500 (`ApiError`), dan network failure (`NetworkError`) ditolak secara konsisten.
- **Deployment Strategy Assessment (Model A vs B/C):** Dengan `@sveltejs/adapter-auto` dan `export const prerender = true` di seluruh 11 `+page.server.ts`, build saat ini adalah **Model A (Fully Static Prerender)** — pembaruan konten CMS atau artikel slug baru memerlukan rebuild/redeploy. Untuk pembaruan live tanpa rebuild saat backend CMS aktif, nonaktifkan `prerender = true` pada rute dinamis CMS dan gunakan SSR adapter (Model B/C). **`LIVE_BACKEND_NOT_VERIFIED`**.

## 17. Full Lint, 18. Immutable Verification, 19. Authorized Manifest & 20. Ajv Equivalence (`PERF-M3.10.7`)

- `.prettierignore` diperketat: tidak lagi mengabaikan seluruh `catatan/` atau `DESIGN.md`; hanya mengabaikan artifact/generated (`/lighthouse-report/`, `/src/lib/contracts/generated/`, `bundle-stats.json`, `skills-lock.json`) serta 2 arsip historis (`catatan/FRONTEND_PERFORMANCE_OPTIMIZATION_MASTER.md`, `catatan/UIUX_AUDIT_AND_DESIGN_IMPROVEMENT_MASTER.md`). `pnpm run lint` **PASS (`exit 0`)**.
- **Immutable Protected Files:** `git diff --name-only HEAD` atas `src/lib/data/**`, `src/lib/types/**`, `src/lib/api/**`, `src/lib/repositories/{interfaces.ts,provider.ts,static/**,api/**}`, `src/lib/config/data-source.ts`, `docs/api/openapi.yaml`, `src/lib/contracts/{schemas/**,static-contracts.json,validator.ts,schema-validator.js}` = **`0` perubahan**.
- **External `CMS_API_CONTRACT_MASTER.md` SHA-256:** `337c2fbee3fcb27c721ef9a693ea28f3e5d48012c4e7dee188f0e357f2970d03`.
- **Full SHA-256 Key Files:** `pnpm-lock.yaml`: `a7c0b0692653d875be55b5022988f1ba6a973f5cad4d7b66e146f0b182cc8204`; `package.json`: `88b9e03273334178d370e63e5b27c7733f3e7e89344ec1eb3096fc6ebda910e6`; `vite.config.ts`: `8673f3fd618e74c6be2787ae2bc9d09f19a7637b4ab59453a9b8959a5fd3779b`; `playwright.config.ts`: `4e2891ecf2fcd24142a50e6055b725974821c3cd97c331a3ca58be61a2880f31`; `preferences.svelte.ts`: `8fe5ee18b08469d88dc255bf9157e7ec268e7427e96855fcf44fefe1b53565f9`; `MobileNav.svelte`: `ca042c4632e12e1fdd588da632f54f18acf16cfd909c06aa8ee4eee7fd7e80d6`; `+layout.svelte`: `57c440f6cded2618e19779ea6d955da80cb322950ca845fdbef5a76619fab373`; `hooks.server.ts`: `104a5399f7e5fa8f1dcc33bde98f86cdd4812b9e391ba00ef6500216f45336ff`.
- **Ajv Equivalence:** `standalone-equivalence.test.ts` (**3/3 PASS**) memvalidasi seluruh 22 file JSON kanonik + negative fixtures + API envelope terhadap `schema-validator.js` dan `browser-validator.js` (`0` mismatch).

## 21–27. Regression Verification (`PERF-M3.10.8`)

- `pnpm run lint`: **PASS** (`exit 0`).
- `pnpm run check`: **0 errors, 0 warnings**.
- `node scripts/data/validate.js`: **6/6 PASS** (`T2`, `T13-SCHEMA`, `T4`, `T5`, `T6`, `T10`).
- `pnpm run test:unit -- --run`: **10/10 files, 117/117 tests PASS**.
- Playwright E2E (`hero-mobile`, `navbar-mobile`, `full-site`, `api-mock`): **33/33 PASS**.
- Transition Stress (`test-transition-stress.mjs`): **PASS** (`20/20` rapid cycles, keyboard, reduced-motion, failed import).
- Cross-Browser Matrix (`run-cross-browser-matrix.mjs`): **504/504 PASS** (`12` skenario × `14` viewport × `Chromium 153.0.8010.12`, `Firefox 155.0`, `WebKit 26.6`).

## 28–30. Final All-Route Performance Scorecard (70 Lighthouse Runs on `http://127.0.0.1:4173/`)

| Route                         | Mobile Runs        | Mobile Median | Desktop Runs       | Desktop Median | Mobile LCP | Mobile TBT | Desktop TBT | CLS | Status                              |
| :---------------------------- | :----------------- | ------------: | :----------------- | -------------: | ---------: | ---------: | ----------: | --: | :---------------------------------- |
| `/`                           | `[69,84,83,86,84]` |        **84** | `[99,99,99,99,99]` |         **99** |  `3061 ms` |   `322 ms` |     `10 ms` | `0` | `PARTIAL (Mobile <91)`              |
| `/profil`                     | `[95,96,95]`       |        **95** | `[100,100,100]`    |        **100** |  `2415 ms` |    `97 ms` |      `0 ms` | `0` | `PASS`                              |
| `/layanan`                    | `[96,96,96]`       |        **96** | `[100,100,100]`    |        **100** |  `2354 ms` |     `0 ms` |      `0 ms` | `0` | `PASS`                              |
| `/layanan/pengaduan-gangguan` | `[96,96,96]`       |        **96** | `[100,100,100]`    |        **100** |  `2370 ms` |     `3 ms` |      `0 ms` | `0` | `PASS`                              |
| `/informasi-publik`           | `[95,96,95]`       |        **95** | `[100,100,100]`    |        **100** |  `2360 ms` |   `101 ms` |      `0 ms` | `0` | `PASS`                              |
| `/informasi-publik/ppid`      | `[96,96,96]`       |        **96** | `[100,100,100]`    |        **100** |  `2308 ms` |     `0 ms` |      `0 ms` | `0` | `PASS`                              |
| `/publikasi`                  | `[94,91,95]`       |        **94** | `[100,100,100]`    |        **100** |  `2620 ms` |    `87 ms` |      `0 ms` | `0` | `PARTIAL (LCP >2500ms)`             |
| `/publikasi/berita`           | `[92,89,95]`       |        **92** | `[100,100,100]`    |        **100** |  `2833 ms` |   `106 ms` |      `0 ms` | `0` | `PARTIAL (LCP >2500ms)`             |
| `/publikasi/berita/[slug]`    | `[88,88,91]`       |        **88** | `[100,100,100]`    |        **100** |  `2869 ms` |   `244 ms` |      `0 ms` | `0` | `PARTIAL (Mobile <91, LCP >2500ms)` |
| `/edukasi`                    | `[96,86,95]`       |        **95** | `[99,99,99]`       |         **99** |  `2438 ms` |   `104 ms` |      `3 ms` | `0` | `PASS`                              |
| `/kontak`                     | `[94,94,93]`       |        **94** | `[100,100,100]`    |        **100** |  `2593 ms` |    `70 ms` |      `0 ms` | `0` | `PARTIAL (LCP >2500ms)`             |

_(Seluruh 11 rute memperoleh `Accessibility: 100`, `Best Practices: 100`, `SEO: 100`, `CLS: 0` pada Mobile maupun Desktop.)_

## 31–36. Final Acceptance Gate Matrix, Freeze Manifest & Final Verdict

```yaml
frontend_freeze_candidate:
  project: 'balmon-pekanbaru-2.0'
  candidate_version: '0.0.1-perf-m3.10'
  git_head: '527b407bff4fa2017126ca635e5be524f1cc22b6'
  lockfile_sha256: 'a7c0b0692653d875be55b5022988f1ba6a973f5cad4d7b66e146f0b182cc8204'
  production_build_status: 'PASS'
  performance:
    homepage_mobile_median: 84
    homepage_desktop_median: 99
    all_route_mobile_status: '9/11 >90 (92-96); / = 84, /publikasi/berita/[slug] = 88'
    all_route_desktop_status: '11/11 >=95 (99-100)'
    mobile_lcp_status: '6/11 <=2500ms; 5/11 2593-3061ms'
    mobile_tbt_status: '9/11 <=200ms; / = 322ms, /publikasi/berita/[slug] = 244ms'
    cls_status: '0 across all 11 routes'
  quality:
    type_check: 'PASS (0 errors, 0 warnings)'
    full_lint: 'PASS (exit 0)'
    unit_tests: '117/117 PASS'
    functional_e2e: '33/33 PASS'
    browser_matrix: '504/504 PASS'
    transition_stress: 'PASS (20/20 rapid + 8 scenarios)'
    accessibility: 'Lighthouse 100 across all 11 routes'
  architecture:
    immutable_files: '0 changes'
    external_api_contract_sha256: '337c2fbee3fcb27c721ef9a693ea28f3e5d48012c4e7dee188f0e357f2970d03'
    validator_equivalence: 'PASS (3/3 suites, 22 canonical JSONs)'
    ssr_integrity: 'PASS (7/7 homepage sections)'
  integration_readiness:
    static_mode: 'PASS'
    api_mock_mode: 'PASS (cms-freshness.test.ts 4/4 + api-mock.e2e.ts 2/2)'
    live_backend_status: 'LIVE_BACKEND_NOT_VERIFIED'
    required_deployment_strategy: 'Model A (Prerender + rebuild) or switch CMS routes to SSR adapter (Model B/C)'
  security:
    raw_advisory_count: 5
    applicable_advisory_count: 0
    unresolved_applicable_high: 0
    unresolved_applicable_critical: 0
  freeze_recommendation: 'HOLD_FOR_MOBILE_LCP_AND_SSR_DECISION'
```

**FINAL VERDICT:** **`FRONTEND_FINAL_OPTIMIZATION_AND_QA_PARTIAL`**
Seluruh gate rekayasa, fungsional (`33/33`), lintas-browser (`504/504`), keamanan (`0` applicable high/critical), data (`117/117` unit + `6/6` validate), lint (`0`), desktop performance (`99–100`), dan `9/11` rute mobile (`92–96`) telah lulus; status ditetapkan `PARTIAL` secara objektif karena pada simulasi Moto G Power 4x CPU + Slow 4G di bawah Full 7-Section SSR, `/` Mobile (`84`, `LCP 3061ms`, `TBT 322ms`), `/publikasi/berita/[slug]` Mobile (`88`, `LCP 2869ms`, `TBT 244ms`), serta LCP `>2500ms` di 5 rute prioritas belum memenuhi ambang batas ketat tanpa mengorbankan Full-SSR.


---

# PERF-M3.10 — Final Outstanding Gate Closure & Frontend Freeze

**Tanggal Eksekusi:** 2026-12-09
**Git HEAD:** `527b407bff4fa2017126ca635e5be524f1cc22b6`
**Node / pnpm:** `v24.21.0` / `10.12.1` | **Vite / SvelteKit / Svelte:** `8.4.1` / `2.70.4` / `5.56.1`

## 1. Executive Summary & 2. Recovered Source State
- Seluruh perubahan PERF-M3 sebelumnya (`standalone-validators.js`, 11 rute `+page.server.ts`, 8 WebP publikasi lokal, `vite@8.4.1`, `@sveltejs/kit@2.70.4`) terverifikasi utuh pada HEAD `527b407`.
- Pekerjaan PERF-M3.10 menutup gate verifikasi yang sebelumnya belum lengkap: profiling CDP aktual pada `/`, remediasi penuh `test-transition-stress.mjs` (+ dukungan keyboard-first di `+layout.svelte`), verifikasi reachability advisory `1247438`, simulasi kesegaran data CMS (`cms-freshness.test.ts`), penyempurnaan cakupan `.prettierignore`, full 64-char SHA-256, dan benchmark multi-run lengkap (**70 run Lighthouse**: `5x` `/` + `3x` × 10 rute internal pada Mobile & Desktop).

## 3. CodeGraph Context, Trail & 4. Applied Skills
- **CodeGraph (`codegraph_explore`):** Memetakan dependensi `IntroSection`, `Hero`, `WorkRegion`, `RiauMap`, `MobileNav`, `AccessibilityPreferencesState`, `PageTransitionOverlay`, serta blast radius pada `+layout.svelte` dan `+page.server.ts` (`204` file, `2,420` node, `4,853` edge).
- **Trail (`trail_repo_map`):** Sinkronisasi 90 file (`208` file, `570` simbol, `1,477` edge) tanpa inkonsistensi histori.
- **Applied Skills:** `web-design-guidelines`, `antislop-code`, `impeccable`, `ui-taste`, `antislop-layoutmobile`, `security-audit`, `tdd`.

## 5. Initial Acceptance Gap Matrix (Pre-M3.10)
| Gap ID | Requirement | Historical Actual | Status Pre-M3.10 | M3.10 Action & Result |
| :--- | :--- | :--- | :--- | :--- |
| `GAP-01..03` | `/` Mobile `>90`, `LCP<=2500ms`, `TBT<=200ms` | `86`, `3034ms`, `272ms` | `FAIL` | Profiling CDP + eksperimen reflow (`84`, `3061ms`, `322ms` — gap Full-SSR terdokumentasi) |
| `GAP-04` | 5 rute prioritas `LCP<=2500ms` | `2541–3034ms` | `FAIL` | Eksperimen head/LCP + benchmark multi-run; `/profil`, `/layanan`, `/edukasi`, `/informasi-publik`, `/ppid`, `/pengaduan` `<=2500ms`, 5 rute lain `2593–3061ms` |
| `GAP-05` | `test-transition-stress.mjs` PASS | Timeout `#transition-curtain` | `FAIL` | Diperbaiki (test + `keydown` intent di `+layout.svelte`) -> **PASS (20/20 rapid + 8 skenario)** |
| `GAP-06` | Advisory `1247438` `@sveltejs/kit` | Reported High | `PARTIAL` | Reachability verified: **0** `.remote.*` / `$app/server` / `remote()` -> **0 applicable high** |
| `GAP-07` | CMS freshness post-`+page.server.ts` | Belum teruji lengkap | `PARTIAL` | `cms-freshness.test.ts` (`CMS-001..008`) **4/4 PASS** + arsitektur prerender terdokumentasi |
| `GAP-08` | Multi-run Lighthouse seluruh 11 rute | Hanya `/` & `/berita` | `INCOMPLETE` | **70 run** selesai (`5x` `/` + `3x` × 10 rute internal, Mobile & Desktop) |
| `GAP-09` | Full 64-char SHA-256 & external contract | Prefix 12-char | `PARTIAL` | Full 64-char SHA-256 tercatat (`0` perubahan file immutable) |
| `GAP-10` | `.prettierignore` tidak blanket-ignore `catatan/` | Blanket `/catatan/` | `PARTIAL` | Dibatasi hanya 2 arsip historis (`FRONTEND_PERFORMANCE_OPTIMIZATION_MASTER.md`, `UIUX_AUDIT_AND_DESIGN_IMPROVEMENT_MASTER.md`) |

## 6. Persistent Execution Checkpoint
```yaml
checkpoint:
  updated_at: '2026-12-09T03:10:00+07:00'
  active_milestone: 'PERF-M3.10.9'
  active_task: 'Final Report & Freeze Manifest'
  source_fingerprint: '527b407bff4fa2017126ca635e5be524f1cc22b6'
  lockfile_hash: 'a7c0b0692653d875be55b5022988f1ba6a973f5cad4d7b66e146f0b182cc8204'
  completed_milestones:
    [
      'M3.10.1',
      'M3.10.2',
      'M3.10.3',
      'M3.10.4',
      'M3.10.5',
      'M3.10.6',
      'M3.10.7',
      'M3.10.8',
      'M3.10.9'
    ]
  partially_completed_milestones: []
  pending_milestones: []
  verified_tests:
    [
      'lint',
      'check',
      'validate.js',
      'vitest 117/117',
      'playwright e2e 33/33',
      'transition-stress PASS',
      'matrix 504/504',
      'lighthouse 70 runs'
    ]
  failed_tests: []
  blockers:
    [
      'Mobile Lighthouse >90 & LCP <=2500ms on / (84, 3061ms) and /publikasi/berita/[slug] (88, 2869ms) under Full-SSR 4x CPU + Slow 4G',
      'Prerender=true requires rebuild/SSR adapter switch for zero-rebuild CMS updates'
    ]
```

## 7. Homepage Runtime Profiling, 8. Experiments, 9. Retained/Rejected & 10. LCP Optimization
- **CDP 4x-CPU Profiling (`/`):** `Nodes: 4843` (`1457` elements, `work-region: 464`, `performance: 203`, `about: 175`, `services: 163`, `education-contact: 143`), `LayoutDuration: 419.7 ms` (`LayoutCount: 7`), `RecalcStyleDuration: 157.8 ms` (`RecalcStyleCount: 9`), `ScriptDuration: 12.4 ms`.
- **Retained Fixes:**
  1. `src/lib/accessibility/preferences.svelte.ts`: Guard `if (!this.isDefault) this.#syncToDom()` pada `init()` untuk menghindari invalidasi `--reading-scale` pada `<html>` saat preferensi masih default.
  2. `src/lib/components/organisms/shell/MobileNav.svelte`: Guard `if (window.scrollY === 0) scrolled = false; else onScroll();` agar `getBoundingClientRect()` tidak memicu forced synchronous reflow pada initial mount.
  3. `src/routes/+layout.svelte`: Menambahkan `keydown` listener pada `onUserIntent` agar navigasi keyboard-first juga me-mount `PageTransitionOverlay`.
- **Rejected Experiment:** Reordering `fontPreloads` setelah render-blocking CSS di `src/hooks.server.ts` (degradasi `/kontak` FCP `2107 -> 2497 ms` & `/` LCP `3034 -> 3451 ms`) -> di-revert.

## 11. Transition Stress Test Remediation (`PERF-M3.10.4`)
- Root cause kegagalan sebelumnya: `scripts/perf/test-transition-stress.mjs` mengasumsikan `#transition-curtain` sudah ter-attach pada initial load, padahal sejak PERF-M1 overlay sengaja di-defer hingga interaksi pertama.
- Setelah pembaruan `test-transition-stress.mjs` + `keydown` guard di `+layout.svelte`, seluruh 8 skenario (initial deferred count `0`, 6-route sequence, hash anchor bypass, **20/20** rapid navigation cycles, back/forward, keyboard navigation, `reduced-motion`, dan aborted dynamic import) **PASS (`exit 0`, 0 page errors)**.

## 12. Security Advisory Verification & 13. Dependency Audit (`PERF-M3.10.5`)
- `pnpm audit --prod --json`: `totalDependencies: 113`, `critical: 0`, `high: 1` (`1247438` `@sveltejs/kit` remote functions `form`, patched `>=3.1.1`), `moderate: 1` (`1247439` `query.batch`), `low: 3` (`cookie`, `@sveltejs/kit`).
- **Resolved:** `source-map-js 1.3.0` (`>=1.2.2`), `fast-uri 4.2.4` (`>=3.1.9`), `vite 8.4.1` (`>=8.3.3`), `@sveltejs/kit 2.70.4` (`>=2.70.4`).
- **Reachability `1247438`/`1247439`:** `0` file `*.remote.*`, `0` kemunculan `$app/server` atau `remote()`. Seluruh 11 rute adalah `prerender = true` tanpa remote functions -> **0 unresolved applicable high/critical risks**. Catatan residual risk: wajib evaluasi ulang atau upgrade mayor `@sveltejs/kit >=3.1.1` jika di masa depan remote functions diaktifkan.

## 14. CMS Data Loading, 15. Freshness Simulation & 16. Dynamic Slug/Image (`PERF-M3.10.6`)
- `src/lib/repositories/cms-freshness.test.ts` (**4/4 PASS**):
  - `CMS-001 & CMS-002`: Dataset A -> Dataset B langsung terefleksi pada pemanggilan `getPublicationsRepository({ fetch, config })` berikutnya tanpa stale cache internal.
  - `CMS-003 & CMS-004`: Slug baru (`rilis-cms-baru-2027`) ter-resolve; slug terhapus/404 mengembalikan `undefined` sehingga `+page.server.ts` melempar HTTP 404.
  - `CMS-005`: URL gambar CMS masa depan (`https://cms.komdigi.go.id/...`) dikembalikan utuh oleh `resolvePublicationImageSrc()` tanpa ketergantungan pada 8 WebP statis.
  - `CMS-006 & CMS-007`: Schema tidak valid, malformed JSON, HTTP 500 (`ApiError`), dan network failure (`NetworkError`) ditolak secara konsisten.
- **Deployment Strategy Assessment (Model A vs B/C):** Dengan `@sveltejs/adapter-auto` dan `export const prerender = true` di seluruh 11 `+page.server.ts`, build saat ini adalah **Model A (Fully Static Prerender)** — pembaruan konten CMS atau artikel slug baru memerlukan rebuild/redeploy. Untuk pembaruan live tanpa rebuild saat backend CMS aktif, nonaktifkan `prerender = true` pada rute dinamis CMS dan gunakan SSR adapter (Model B/C). **`LIVE_BACKEND_NOT_VERIFIED`**.

## 17. Full Lint, 18. Immutable Verification, 19. Authorized Manifest & 20. Ajv Equivalence (`PERF-M3.10.7`)
- `.prettierignore` diperketat: tidak lagi mengabaikan seluruh `catatan/` atau `DESIGN.md`; hanya mengabaikan artifact/generated (`/lighthouse-report/`, `/src/lib/contracts/generated/`, `bundle-stats.json`, `skills-lock.json`) serta 2 arsip historis (`catatan/FRONTEND_PERFORMANCE_OPTIMIZATION_MASTER.md`, `catatan/UIUX_AUDIT_AND_DESIGN_IMPROVEMENT_MASTER.md`). `pnpm run lint` **PASS (`exit 0`)**.
- **Immutable Protected Files:** `git diff --name-only HEAD` atas `src/lib/data/**`, `src/lib/types/**`, `src/lib/api/**`, `src/lib/repositories/{interfaces.ts,provider.ts,static/**,api/**}`, `src/lib/config/data-source.ts`, `docs/api/openapi.yaml`, `src/lib/contracts/{schemas/**,static-contracts.json,validator.ts,schema-validator.js}` = **`0` perubahan**.
- **External `CMS_API_CONTRACT_MASTER.md` SHA-256:** `337c2fbee3fcb27c721ef9a693ea28f3e5d48012c4e7dee188f0e357f2970d03`.
- **Full SHA-256 Key Files:** `pnpm-lock.yaml`: `a7c0b0692653d875be55b5022988f1ba6a973f5cad4d7b66e146f0b182cc8204`; `package.json`: `88b9e03273334178d370e63e5b27c7733f3e7e89344ec1eb3096fc6ebda910e6`; `vite.config.ts`: `8673f3fd618e74c6be2787ae2bc9d09f19a7637b4ab59453a9b8959a5fd3779b`; `playwright.config.ts`: `4e2891ecf2fcd24142a50e6055b725974821c3cd97c331a3ca58be61a2880f31`; `preferences.svelte.ts`: `8fe5ee18b08469d88dc255bf9157e7ec268e7427e96855fcf44fefe1b53565f9`; `MobileNav.svelte`: `ca042c4632e12e1fdd588da632f54f18acf16cfd909c06aa8ee4eee7fd7e80d6`; `+layout.svelte`: `57c440f6cded2618e19779ea6d955da80cb322950ca845fdbef5a76619fab373`; `hooks.server.ts`: `104a5399f7e5fa8f1dcc33bde98f86cdd4812b9e391ba00ef6500216f45336ff`.
- **Ajv Equivalence:** `standalone-equivalence.test.ts` (**3/3 PASS**) memvalidasi seluruh 22 file JSON kanonik + negative fixtures + API envelope terhadap `schema-validator.js` dan `browser-validator.js` (`0` mismatch).

## 21–27. Regression Verification (`PERF-M3.10.8`)
- `pnpm run lint`: **PASS** (`exit 0`).
- `pnpm run check`: **0 errors, 0 warnings**.
- `node scripts/data/validate.js`: **6/6 PASS** (`T2`, `T13-SCHEMA`, `T4`, `T5`, `T6`, `T10`).
- `pnpm run test:unit -- --run`: **10/10 files, 117/117 tests PASS**.
- Playwright E2E (`hero-mobile`, `navbar-mobile`, `full-site`, `api-mock`): **33/33 PASS**.
- Transition Stress (`test-transition-stress.mjs`): **PASS** (`20/20` rapid cycles, keyboard, reduced-motion, failed import).
- Cross-Browser Matrix (`run-cross-browser-matrix.mjs`): **504/504 PASS** (`12` skenario × `14` viewport × `Chromium 153.0.8010.12`, `Firefox 155.0`, `WebKit 26.6`).

## 28–30. Final All-Route Performance Scorecard (70 Lighthouse Runs on `http://127.0.0.1:4173/`)
| Route | Mobile Runs | Mobile Median | Desktop Runs | Desktop Median | Mobile LCP | Mobile TBT | Desktop TBT | CLS | Status |
| :--- | :--- | ---: | :--- | ---: | ---: | ---: | ---: | ---: | :--- |
| `/` | `[69,84,83,86,84]` | **84** | `[99,99,99,99,99]` | **99** | `3061 ms` | `322 ms` | `10 ms` | `0` | `PARTIAL (Mobile <91)` |
| `/profil` | `[95,96,95]` | **95** | `[100,100,100]` | **100** | `2415 ms` | `97 ms` | `0 ms` | `0` | `PASS` |
| `/layanan` | `[96,96,96]` | **96** | `[100,100,100]` | **100** | `2354 ms` | `0 ms` | `0 ms` | `0` | `PASS` |
| `/layanan/pengaduan-gangguan` | `[96,96,96]` | **96** | `[100,100,100]` | **100** | `2370 ms` | `3 ms` | `0 ms` | `0` | `PASS` |
| `/informasi-publik` | `[95,96,95]` | **95** | `[100,100,100]` | **100** | `2360 ms` | `101 ms` | `0 ms` | `0` | `PASS` |
| `/informasi-publik/ppid` | `[96,96,96]` | **96** | `[100,100,100]` | **100** | `2308 ms` | `0 ms` | `0 ms` | `0` | `PASS` |
| `/publikasi` | `[94,91,95]` | **94** | `[100,100,100]` | **100** | `2620 ms` | `87 ms` | `0 ms` | `0` | `PARTIAL (LCP >2500ms)` |
| `/publikasi/berita` | `[92,89,95]` | **92** | `[100,100,100]` | **100** | `2833 ms` | `106 ms` | `0 ms` | `0` | `PARTIAL (LCP >2500ms)` |
| `/publikasi/berita/[slug]` | `[88,88,91]` | **88** | `[100,100,100]` | **100** | `2869 ms` | `244 ms` | `0 ms` | `0` | `PARTIAL (Mobile <91, LCP >2500ms)` |
| `/edukasi` | `[96,86,95]` | **95** | `[99,99,99]` | **99** | `2438 ms` | `104 ms` | `3 ms` | `0` | `PASS` |
| `/kontak` | `[94,94,93]` | **94** | `[100,100,100]` | **100** | `2593 ms` | `70 ms` | `0 ms` | `0` | `PARTIAL (LCP >2500ms)` |

*(Seluruh 11 rute memperoleh `Accessibility: 100`, `Best Practices: 100`, `SEO: 100`, `CLS: 0` pada Mobile maupun Desktop.)*

## 31–36. Final Acceptance Gate Matrix, Freeze Manifest & Final Verdict
```yaml
frontend_freeze_candidate:
  project: 'balmon-pekanbaru-2.0'
  candidate_version: '0.0.1-perf-m3.10'
  git_head: '527b407bff4fa2017126ca635e5be524f1cc22b6'
  lockfile_sha256: 'a7c0b0692653d875be55b5022988f1ba6a973f5cad4d7b66e146f0b182cc8204'
  production_build_status: 'PASS'
  performance:
    homepage_mobile_median: 84
    homepage_desktop_median: 99
    all_route_mobile_status: '9/11 >90 (92-96); / = 84, /publikasi/berita/[slug] = 88'
    all_route_desktop_status: '11/11 >=95 (99-100)'
    mobile_lcp_status: '6/11 <=2500ms; 5/11 2593-3061ms'
    mobile_tbt_status: '9/11 <=200ms; / = 322ms, /publikasi/berita/[slug] = 244ms'
    cls_status: '0 across all 11 routes'
  quality:
    type_check: 'PASS (0 errors, 0 warnings)'
    full_lint: 'PASS (exit 0)'
    unit_tests: '117/117 PASS'
    functional_e2e: '33/33 PASS'
    browser_matrix: '504/504 PASS'
    transition_stress: 'PASS (20/20 rapid + 8 scenarios)'
    accessibility: 'Lighthouse 100 across all 11 routes'
  architecture:
    immutable_files: '0 changes'
    external_api_contract_sha256: '337c2fbee3fcb27c721ef9a693ea28f3e5d48012c4e7dee188f0e357f2970d03'
    validator_equivalence: 'PASS (3/3 suites, 22 canonical JSONs)'
    ssr_integrity: 'PASS (7/7 homepage sections)'
  integration_readiness:
    static_mode: 'PASS'
    api_mock_mode: 'PASS (cms-freshness.test.ts 4/4 + api-mock.e2e.ts 2/2)'
    live_backend_status: 'LIVE_BACKEND_NOT_VERIFIED'
    required_deployment_strategy: 'Model A (Prerender + rebuild) or switch CMS routes to SSR adapter (Model B/C)'
  security:
    raw_advisory_count: 5
    applicable_advisory_count: 0
    unresolved_applicable_high: 0
    unresolved_applicable_critical: 0
  freeze_recommendation: 'HOLD_FOR_MOBILE_LCP_AND_SSR_DECISION'
```

**FINAL VERDICT:** **`FRONTEND_FINAL_OPTIMIZATION_AND_QA_PARTIAL`**
Seluruh gate rekayasa, fungsional (`33/33`), lintas-browser (`504/504`), keamanan (`0` applicable high/critical), data (`117/117` unit + `6/6` validate), lint (`0`), desktop performance (`99–100`), dan `9/11` rute mobile (`92–96`) telah lulus; status ditetapkan `PARTIAL` secara objektif karena pada simulasi Moto G Power 4x CPU + Slow 4G di bawah Full 7-Section SSR, `/` Mobile (`84`, `LCP 3061ms`, `TBT 322ms`), `/publikasi/berita/[slug]` Mobile (`88`, `LCP 2869ms`, `TBT 244ms`), serta LCP `>2500ms` di 5 rute prioritas belum memenuhi ambang batas ketat tanpa mengorbankan Full-SSR.
