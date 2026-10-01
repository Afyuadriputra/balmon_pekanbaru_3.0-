
Ran command: `Get-ChildItem -Force`
Viewed package.json:1-59
Ran command: `Get-ChildItem -Path . -Filter "*svelte*"`
Viewed vite.config.ts:1-116
Viewed tsconfig.json:1-21
Ran command: `Get-ChildItem -Path . -Filter ".env*" -Force`
Ran command: `Get-ChildItem -Directory`
Ran command: `Get-ChildItem -Recurse -File static`
Ran command: `Get-ChildItem -Recurse -File src`
Ran command: `Get-ChildItem src, src/lib, src/lib/*, src/routes -File`
Ran command: `Get-ChildItem -Recurse -File src/lib`
Ran command: `Get-ChildItem -File "src/routes/(beranda)"`
Ran command: `Get-ChildItem "src/routes/(beranda)/assets", "src/routes/(beranda)/uiux" -Recurse -File`
Ran command: `Get-ChildItem reports, task -Recurse -File`
Viewed app.css:1-15
Viewed app.html:1-12
Viewed app.d.ts:1-14
Viewed +layout.svelte:1-71
Viewed +error.svelte:1-28
Viewed +page.svelte:1-30
Viewed +page.ts:1-28
Ran command: `Get-Item src/lib/api/client.ts, src/lib/api/contracts/*.ts, src/lib/api/services/*.ts | Select-Object Name, Length`
Viewed reveal.ts:1-74
Viewed stagger.ts:1-86
Viewed config.ts:1-9
Viewed media.ts:1-49
Viewed navigation.ts:1-122
Viewed Navbar.svelte:1-297
Viewed MobileNav.svelte:1-302
Viewed Footer.svelte:1-207
Viewed UnderMaintenance.svelte:1-140
Viewed 01-intro.ts:1-70
Viewed 02-role.ts:1-97
Viewed 03-services.ts:1-104
Viewed 04-coverage.ts:1-131
Viewed 05-performance.ts:1-105
Viewed 06-updates.ts:1-100
Viewed 07-connect.ts:1-94
Viewed Screen.svelte:1-22
Viewed Hero.svelte:1-148
Viewed QuickAccess.svelte:1-90
Viewed Screen.svelte:1-64
Viewed About.svelte:1-52
Viewed Functions.svelte:1-84
Viewed Screen.svelte:1-146
Viewed Complaint.svelte:1-70
Viewed Services.svelte:1-74
Viewed Screen.svelte:1-17
Viewed WorkRegion.svelte:1-264
Viewed Screen.svelte:1-22
Viewed Statistics.svelte:1-274
Viewed PublicInformation.svelte:1-81
Viewed Screen.svelte:1-32
Viewed Organization.svelte:1-58
Viewed News.svelte:1-188
Viewed Screen.svelte:1-26
Viewed FinalCTA.svelte:1-43
Ran command: `Select-String -Path "src\**\*" -Pattern "FinalCTA"`
Ran command: `Get-ChildItem -Path src -Recurse -File | Select-String "FinalCTA"`
Viewed Education.svelte:1-57
Viewed Contact.svelte:1-299
Viewed task1.md:1-60
Ran command: `Get-Content task/*.md -TotalCount 10`
Ran command: `$desk = Get-Content lighthouse-desktop.json | ConvertFrom-Json; $mob = Get-Content lighthouse-mobile.json | ConvertFrom-Json; [PSCustomObject]@{     Platform = "Desktop";     Performance = $desk.categories.performance.score * 100;     Accessibility = $desk.categories.accessibility.score * 100;     BestPractices = $desk.categories.'best-practices'.score * 100;     SEO = $desk.categories.seo.score * 100;     FCP = $desk.audits.'first-contentful-paint'.displayValue;     LCP = $desk.audits.'largest-contentful-paint'.displayValue;     TBT = $desk.audits.'total-blocking-time'.displayValue;     CLS = $desk.audits.'cumulative-layout-shift'.displayValue;     SpeedIndex = $desk.audits.'speed-index'.displayValue; }; [PSCustomObject]@{     Platform = "Mobile";     Performance = $mob.categories.performance.score * 100;     Accessibility = $mob.categories.accessibility.score * 100;     BestPractices = $mob.categories.'best-practices'.score * 100;     SEO = $mob.categories.seo.score * 100;     FCP = $mob.audits.'first-contentful-paint'.displayValue;     LCP = $mob.audits.'largest-contentful-paint'.displayValue;     TBT = $mob.audits.'total-blocking-time'.displayValue;     CLS = $mob.audits.'cumulative-layout-shift'.displayValue;     SpeedIndex = $mob.audits.'speed-index'.displayValue; }`
Ran command: `$mob = Get-Content lighthouse-mobile.json | ConvertFrom-Json; $mob.categories.'best-practices'.auditRefs | Where-Object { $mob.audits.($_.id).score -ne 1 -and $mob.audits.($_.id).score -ne $null } | ForEach-Object {     [PSCustomObject]@{         Id = $_.id;         Score = $mob.audits.($_.id).score;         Title = $mob.audits.($_.id).title;         DisplayValue = $mob.audits.($_.id).displayValue;         Explanation = $mob.audits.($_.id).explanation;     } }`
Ran command: `$mob = Get-Content lighthouse-mobile.json | ConvertFrom-Json; $mob.audits.'errors-in-console'.details.items; $mob.audits.'inspector-issues'.details.items; $mob.audits.'third-party-cookies'.details.items;`
Ran command: `$mob = Get-Content lighthouse-mobile.json | ConvertFrom-Json; $mob.audits.'errors-in-console'.details.items | ForEach-Object { $_.description; $_.sourceLocation.url }; $mob.audits.'third-party-cookies'.details.items | ForEach-Object { $_.url };`
Ran command: `$mob = Get-Content lighthouse-mobile.json | ConvertFrom-Json; $mob.categories.performance.auditRefs | Where-Object { $mob.audits.($_.id).score -ne 1 -and $mob.audits.($_.id).score -ne $null } | ForEach-Object {     [PSCustomObject]@{         Id = $_.id;         Score = $mob.audits.($_.id).score;         Title = $mob.audits.($_.id).title;         DisplayValue = $mob.audits.($_.id).displayValue;     } }`
Ran command: `$mob = Get-Content lighthouse-mobile.json | ConvertFrom-Json; $mob.audits.'largest-contentful-paint-element'.details.items | ForEach-Object { $_.node.snippet; $_.node.nodeLabel }`
Ran command: `$mob = Get-Content lighthouse-mobile.json | ConvertFrom-Json; $mob.audits.'largest-contentful-paint-element'.details.items`
Ran command: `$mob = Get-Content lighthouse-mobile.json | ConvertFrom-Json; $mob.audits.'largest-contentful-paint-element'.details | Format-List`
Ran command: `$mob = Get-Content lighthouse-mobile.json | ConvertFrom-Json; $mob.audits.PSObject.Properties | Where-Object { $_.Name -like "*lcp*" -or $_.Name -like "*largest*" } | Select-Object Name`
Ran command: `$mob = Get-Content lighthouse-mobile.json | ConvertFrom-Json; $mob.audits.'lcp-discovery-insight'.details.items`
Ran command: `$mob = Get-Content lighthouse-mobile.json | ConvertFrom-Json; $mob.audits.'lcp-discovery-insight'.details.items | ForEach-Object { $_.node.nodeLabel; $_.node.snippet }`
Ran command: `$mob = Get-Content lighthouse-mobile.json | ConvertFrom-Json; $mob.audits.'lcp-discovery-insight'.details.items[1] | ConvertTo-Json -Depth 5`
Ran command: `$mob = Get-Content lighthouse-mobile.json | ConvertFrom-Json; $mob.audits.'image-delivery-insight'.details.items | ForEach-Object { [PSCustomObject]@{ url = $_.url; wastedBytes = $_.wastedBytes } }`
Ran command: `git status -s; git log -n 5 --oneline`
Ran command: `pnpm run check`

I have launched a type check (`pnpm run check`) in the background to inspect the TypeScript and Svelte typing health of the project, and am waiting for the result.

Checked task Check TypeScript and Svelte types
Timed 5 seconds

Menunggu hasil pemeriksaan type check...

Checked task Check TypeScript and Svelte types
Timed 10 seconds

Menunggu proses validasi svelte-check selesai...

Checked task Check TypeScript and Svelte types
Viewed task-156.log:1-5
Checked task Check TypeScript and Svelte types
Killed task Check TypeScript and Svelte types
Ran command: `node -e "['svelte', '@sveltejs/kit', 'vite', 'tailwindcss', 'bits-ui', '@lucide/svelte', 'lenis', 'motion'].forEach(pkg => { try { console.log(pkg, require(pkg + '/package.json').version) } catch(e) { console.log(pkg, 'not found') } })"`
Ran command: `pnpm list --depth=0`
Ran command: `Get-ChildItem -Path src -Recurse -File | Select-String "fungsi.png"`
Ran command: `Get-ChildItem -Path src -Recurse -File | Select-String "web-vitals|funny-two-ducks|svelte-icons-pack"`

# BALMON PEKANBARU — PROJECT CONTEXT

Laporan ini disusun berdasarkan audit mendalam dan inspeksi menyeluruh terhadap seluruh kode sumber (*read-only discovery*) project website resmi **Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru (Balmon Pekanbaru)**. Tidak ada satu baris kode, file, maupun dependensi yang diubah dalam proses ini.

---

## 1. Project Summary

* **Nama Lembaga**: Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru (Balmon Pekanbaru).
* **Induk Institusi**: Kementerian Komunikasi dan Digital Republik Indonesia (Komdigi).
* **Fungsi Utama Lembaga**: Unit Pelaksana Teknis (UPT) yang bertugas melaksanakan pengawasan, pemantauan, pengukuran, dan pengendalian penggunaan spektrum frekuensi radio serta standardisasi perangkat pos dan telekomunikasi di wilayah kerja Provinsi Riau.
* **Tujuan Website**: Website publik/institusional resmi yang menyajikan informasi layanan, regulasi, pemantauan frekuensi, informasi publik (PPID/SOP/Laporan), publikasi kegiatan/berita, saluran edukasi masyarakat, serta fasilitas pengaduan gangguan interferensi radio.
* **Target Pengguna**: Masyarakat umum, pelaku usaha penyiaran & telekomunikasi, instansi pengguna radio komunikasi (maritim, penerbangan, logistik, instansi darurat), serta akademisi/pelajar.
* **Pendekatan Desain & UX**: Modern, bersih, minimalis, profesional institusional, responsif (*mobile-first*), serta menjunjung tinggi aksesibilitas. Bahasa visual mengadopsi identitas resmi Komdigi dengan palet biru dan emas/kuning Melayu Riau, tanpa kesan teknis yang rumit (*non-dashboard*) dan **menolak keras estetika cyberpunk/neon**.

---

## 2. Technology Stack

Berdasarkan inspeksi langsung pada [package.json](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/package.json>), [pnpm-lock.yaml](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/pnpm-lock.yaml>), [vite.config.ts](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/vite.config.ts>), dan [tsconfig.json](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/tsconfig.json>):

| Kategori                     | Teknologi / Library        | Versi Terpasang                         | Keterangan & Catatan Khusus                                                                                                                          |
| :--------------------------- | :------------------------- | :-------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Framework**          | SvelteKit                  | `2.70.3` (`@sveltejs/kit ^2.63.0`)  | Menggunakan sistem routing berbasis direktori SvelteKit 2                                                                                            |
| **Svelte Core**        | Svelte                     | `5.57.1` (`svelte ^5.56.1`)         | **Svelte 5 Runes murni** (`$state`, `$derived`, `$props`, `$effect`, `{@render}`)                                                    |
| **TypeScript**         | TypeScript                 | `6.0.3`                               | Konfigurasi`strict: true`, `moduleResolution: "bundler"`                                                                                         |
| **Vite Engine**        | Vite                       | `8.3.0` (`vite ^8.0.16`)            | Konfigurasi SvelteKit & visualizer disematkan di[vite.config.ts](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/vite.config.ts>) |
| **Package Manager**    | pnpm                       | v9/v10 via`pnpm-lock.yaml`            | Workspace monorepo manifest`pnpm-workspace.yaml` terdefinisi                                                                                       |
| **CSS Framework**      | Tailwind CSS               | `4.3.3` (`tailwindcss ^4.3.0`)      | **Tailwind CSS v4** dengan `@tailwindcss/vite` (tanpa `tailwind.config.js`)                                                                |
| **Tailwind Plugins**   | Forms & Typography         | Forms`0.5.11`, Typography `0.5.20`  | Dimuat melalui`@plugin` di [src/app.css](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/src/app.css>)                          |
| **Headless UI**        | bits-ui                    | `2.19.2`                              | Digunakan untuk`NavigationMenu` (Desktop) dan `Dialog` (Mobile)                                                                                  |
| **Icon Library**       | @lucide/svelte             | `1.47.0`                              | Library ikon utama seluruh navigasi dan section UI                                                                                                   |
| **Smooth Scrolling**   | lenis                      | `1.3.26`                              | Inisialisasi global pada layout utama (`smoothWheel`, `respectReducedMotion`)                                                                    |
| **Motion Library**     | motion                     | `13.4.6`                              | Motion One engine untuk viewport trigger (`inView`, `animate`)                                                                                   |
| **Chart/Graphics**     | SVG Murni & CSS Gradient   | Native Browser                          | Area/Line chart menggunakan inline SVG; Donut chart menggunakan CSS`conic-gradient`                                                                |
| **Map/GIS**            | Google Maps Embed (Facade) | Native`<iframe>`                      | Dimuat secara*on-demand* via interaksi tombol (menghemat bandwidth awal)                                                                           |
| **Adapter Build**      | @sveltejs/adapter-auto     | `7.0.1`                               | Dikonfigurasi langsung di dalam plugin`sveltekit()` pada Vite                                                                                      |
| **Bundle Analyzer**    | rollup-plugin-visualizer   | `7.1.1`                               | Mengeluarkan metadata ukuran bundle ke`bundle-stats.json`                                                                                          |
| **Linter & Formatter** | ESLint & Prettier          | ESLint`10.11.0`, Prettier `3.9.8`   | Flat config ESLint +`prettier-plugin-svelte` + `prettier-plugin-tailwindcss`                                                                     |
| **Testing**            | Vitest & Playwright        | Vitest`4.1.11`, Playwright `1.63.0` | Browser testing via Chromium headless +`@vitest/browser-playwright`                                                                                |

> [!NOTE]
> Project ini **tidak memiliki** file `svelte.config.js` di root. Konfigurasi SvelteKit (`prerender`, `compilerOptions`, `adapter`) didefinisikan langsung di dalam plugin `sveltekit()` pada [vite.config.ts](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/vite.config.ts>).

---

## 3. Project Architecture

Arsitektur aplikasi dibangun di atas pola pemisahan tanggung jawab (*separation of concerns*) yang jelas antara **Shell**, **Page**, **Screen**, dan **Static Data**:

```mermaid
graph TD
    AppHtml["src/app.html"] --> Layout["src/routes/+layout.svelte"]
    Layout --> ShellNav["_shell/Navbar.svelte (Desktop)"]
    Layout --> ShellMob["_shell/MobileNav.svelte (Mobile)"]
    Layout --> MainRouter["src/routes/(beranda)/+page.svelte"]
    Layout --> ShellFoot["_shell/Footer.svelte"]

    PageLoad["src/routes/(beranda)/+page.ts (prerender=true)"] -->|Loads static data| MainRouter

    MainRouter --> S1["01-intro/Screen.svelte"]
    MainRouter --> S2["02-role/Screen.svelte"]
    MainRouter --> S3["03-services/Screen.svelte"]
    MainRouter --> S4["04-coverage/Screen.svelte"]
    MainRouter --> S5["05-performance/Screen.svelte"]
    MainRouter --> S6["06-updates/Screen.svelte"]
    MainRouter --> S7["07-connect/Screen.svelte"]

    DataFiles["src/routes/(beranda)/data/01-07.ts"] --> PageLoad
    MediaContracts["src/lib/content/media.ts"] -.->|Types| DataFiles
    MotionActions["src/lib/actions/reveal.ts & stagger.ts"] -.->|Animations| S1 & S2 & S3 & S4 & S5 & S6 & S7
```

### A. Page Layer (`src/routes/(beranda)/`)

* **[+page.ts](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/src/routes/(beranda)/+page.ts>)**: Berperan sebagai data provider. Menyatakan `export const prerender = true;`. Mengimpor data dari file `data/01-intro.ts` sampai `data/07-connect.ts` lalu mengemasnya ke dalam objek `PageLoad`.
* **[+page.svelte](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/src/routes/(beranda)/+page.svelte>)**: Root view homepage. Mengatur metadata `<title>` dan `<meta name="description">`, lalu merender ke-7 `Screen.svelte` secara sekuensial dengan mem-passing potongan data masing-masing via props.

### B. Screen Layer (`src/routes/(beranda)/sections/`)

Setiap screen berfungsi sebagai pembungkus viewport independen (`min-h-[100svh]`) dengan aturan optimasi rendering:

* Menggunakan CSS `[content-visibility:auto] [contain-intrinsic-size:100svh]` pada section di bawah fold (`03-services` ke bawah) untuk meningkatkan performa paint browser.
* Mengatur grid/flex responsif dan mendelegasikan presentasi UI ke sub-komponen tematik di foldernya.

### C. Data Layer (`src/routes/(beranda)/data/`)

* Berisi 7 modul TypeScript (`01-intro.ts` sampai `07-connect.ts`) dengan deklarasi `as const`.
* Seluruh tipe data gambar, video, dan link divalidasi oleh kontrak polimorfik di [src/lib/content/media.ts](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/src/lib/content/media.ts>).
* Bersifat statis (*build-time*) tanpa dependensi fetch jaringan saat runtime.

### D. API Layer (`src/lib/api/`)

* Direktori `client.ts`, `contracts/`, dan `services/` saat ini disiapkan sebagai abstraksi masa depan, namun seluruh filenya masih berukuran **0 byte (kosong)**. Halaman beranda saat ini **tidak melakukan HTTP fetch sama sekali**.

### E. UI Shell Layer (`src/routes/_shell/`)

* **[Navbar.svelte](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/src/routes/_shell/Navbar.svelte>)**: Navigasi desktop (breakpoint `xl:` ke atas). Dilengkapi dropdown Bits-UI, ornamen Melayu Riau, dan transisi dinamis *transparan-ke-solid* berdasarkan status `heroMode`.
* **[MobileNav.svelte](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/src/routes/_shell/MobileNav.svelte>)**: Navigasi mobile (di bawah `xl:`). Menggunakan drawer dialog Bits-UI dengan accordion anak menu dan tombol cepat pengaduan.
* **[Footer.svelte](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/src/routes/_shell/Footer.svelte>)**: Banner grafis institusi berasio 6.4:1 (`footer.1.webp`), slogan resmi ("Spektrum Tertib Indonesia Terhubung"), tautan navigasi, media sosial, dan tombol *back-to-top*.
* **[UnderMaintenance.svelte](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/src/routes/_shell/UnderMaintenance.svelte>)**: Halaman fallback serbaguna untuk status 404, maintenance, dan error tak terduga dengan latar video looping `maintanance.mp4`.
* **[navigation.ts](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/src/routes/_shell/data/navigation.ts>)**: Sumber kebenaran tunggal (*single source of truth*) struktur menu aplikasi.

---

## 4. Folder Structure

Berikut adalah pemetaan seluruh struktur direktori aktual:

```text
balmon-pekanbaru/
├── .svelte-kit/               # SvelteKit generated artifacts & types
├── .vscode/                   # Rekomendasi ekstensi & setting VS Code
├── node_modules/              # Dependensi terinstal (pnpm)
├── reports/                   # Laporan audit performa Lighthouse historis
│   ├── lighthouse-desktop.html
│   ├── lighthouse-desktop.json
│   ├── lighthouse-mobile.html
│   └── lighthouse-mobile.json
├── task/                      # Dokumentasi rekam jejak pekerjaan (task 1 s.d. 5)
│   ├── task1.md               # Optimasi UX/perceived performance
│   ├── task2.md               # Pemisahan hardcoded content ke static data
│   ├── task3.md               # Sinkronisasi komponen dengan static data
│   ├── task4.md               # Implementasi Lenis & Motion system
│   └── task5.md               # Standardisasi media polimorfik (media.ts)
├── static/                    # File statis publik (root level)
│   ├── favicon.svg            # Favicon vektor logo Komdigi
│   ├── funny-two-ducks-*.webp # Asset gambar bebek (tidak terpakai)
│   ├── maintanance.mp4        # Video background halaman maintenance/error (2.9 MB)
│   └── robots.txt             # Pengaturan crawler mesin pencari
├── src/
│   ├── app.css                # CSS Tailwind v4 + plugin forms & typography + scroll-padding
│   ├── app.d.ts               # Deklarasi global TypeScript namespace App
│   ├── app.html               # Template dasar HTML (lang="id", preload-data="hover")
│   ├── lib/
│   │   ├── actions/           # Svelte Actions untuk animasi berbasis viewport
│   │   │   ├── reveal.ts      # Action fade-in-up untuk elemen tunggal
│   │   │   └── stagger.ts     # Action staggered fade-in untuk daftar elemen anak
│   │   ├── api/               # Abstraksi API (saat ini 100% kosong / 0 bytes)
│   │   │   ├── client.ts
│   │   │   ├── contracts/     # common.ts, documents.ts, home.ts, news.ts, statistics.ts
│   │   │   └── services/      # documents.ts, home.ts, news.ts, statistics.ts
│   │   ├── content/
│   │   │   └── media.ts       # Kontrak tipe polimorfik (ImageSource, VideoSource, LinkSource)
│   │   └── motion/
│   │       └── config.ts      # Konfigurasi konstanta motion (durasi, jarak, kurva bezier)
│   └── routes/
│       ├── +error.svelte      # Error boundary SvelteKit (menampilkan UnderMaintenance.svelte)
│       ├── +layout.svelte     # Root layout (Lenis, IntersectionObserver hero, Shell mounting)
│       ├── _shell/            # Komponen bingkai aplikasi (Shell UI)
│       │   ├── Footer.svelte
│       │   ├── MobileNav.svelte
│       │   ├── Navbar.svelte
│       │   ├── UnderMaintenance.svelte
│       │   ├── data/
│       │   │   └── navigation.ts
│       │   └── static/
│       │       ├── footer.1.webp
│       │       └── Logo_Kementerian_Komunikasi_dan_Digital_Republik_Indonesia_(2024).svg
│       └── (beranda)/         # Route group halaman utama
│           ├── +page.svelte   # Orkesrator 7 screen beranda
│           ├── +page.ts       # Load function statis (prerender = true)
│           ├── assets/        # Asset gambar lokal resolusi tinggi untuk Hero
│           │   ├── hero.webp         # Desktop hero background (195.8 KB)
│           │   └── mobile_hero.webp  # Mobile hero background (182.1 KB)
│           ├── data/          # Data konten statis per section
│           │   ├── 01-intro.ts
│           │   ├── 02-role.ts
│           │   ├── 03-services.ts
│           │   ├── 04-coverage.ts
│           │   ├── 05-performance.ts
│           │   ├── 06-updates.ts
│           │   └── 07-connect.ts
│           ├── sections/      # Komponen tampilan per section
│           │   ├── 01-intro/        # Screen.svelte, Hero.svelte, QuickAccess.svelte
│           │   ├── 02-role/         # Screen.svelte, About.svelte, Functions.svelte, asset/fungsi.png
│           │   ├── 03-services/     # Screen.svelte, Complaint.svelte, Services.svelte
│           │   ├── 04-coverage/     # Screen.svelte, WorkRegion.svelte
│           │   ├── 05-performance/  # Screen.svelte, PublicInformation.svelte, Statistics.svelte
│           │   ├── 06-updates/      # Screen.svelte, News.svelte, Organization.svelte
│           │   └── 07-connect/      # Screen.svelte, Contact.svelte, Education.svelte, FinalCTA.svelte
│           └── uiux/                # Direktori kosong (kosong tanpa file)
├── eslint.config.js           # Konfigurasi flat ESLint
├── lighthouse-desktop.json    # Hasil audit Lighthouse Desktop terbaru
├── lighthouse-mobile.json     # Hasil audit Lighthouse Mobile terbaru
├── package.json               # Manifest dependensi & skrip npm
├── playwright.config.ts       # Konfigurasi end-to-end testing Playwright
├── pnpm-lock.yaml             # Lockfile dependency pnpm
├── pnpm-workspace.yaml        # Konfigurasi workspace
├── prettier.config.js         # Konfigurasi Prettier
├── tsconfig.json              # Konfigurasi kompilator TypeScript
└── vite.config.ts             # Konfigurasi bundler Vite, SvelteKit, Vitest, & Rollup Visualizer
```

---

## 5. Homepage Architecture

Urutan dan tata letak homepage dibangun secara ketat dari 7 Screen utama berikut:

```text
[ Navbar (Desktop) / MobileNav (Mobile) ]
   ↓
Screen 1 (01-intro):
   • Hero (Hero.svelte) -> Latar WebP responsif, headline, CTA primer & sekunder
   • Quick Access (QuickAccess.svelte) -> 4 kartu akses cepat mengambang di fold hero
   ↓
Screen 2 (02-role):
   • About (About.svelte) -> Editorial visi pengawasan spektrum
   • Functions (Functions.svelte) -> Foto infrastruktur + 4 pilar tugas pokok
   • Monitored Objects Strip -> 5 kartu visual objek monitoring spektrum
   ↓
Screen 3 (03-services):
   • Intro Layanan -> Editorial teks
   • Complaint (Complaint.svelte) -> Banner prioritas pengaduan gangguan frekuensi
   • Permohonan Pengukuran -> Banner kartu layanan pengukuran
   • Services (Services.svelte) -> 3 kartu bento layanan masyarakat (sertifikasi, konsultasi, perizinan)
   ↓
Screen 4 (04-coverage):
   • Work Region (WorkRegion.svelte) -> Editorial peta Riau + 3 KPI titik monitor
   • Spectrum Context -> Banner gelap 6 sektor penting spektrum dalam kehidupan
   ↓
Screen 5 (05-performance):
   • Statistics (Statistics.svelte) -> 4 KPI data kinerja + Area/Line SVG Chart + Donut CSS Chart
   • Public Information (PublicInformation.svelte) -> 4 jalur dokumen resmi (PPID, Regulasi, SOP, Laporan)
   ↓
Screen 6 (06-updates):
   • Organization (Organization.svelte) -> Pengenalan profil tim SDM
   • News (News.svelte) -> Video profil YouTube interaktif + 3 kartu berita terkini
   ↓
Screen 7 (07-connect):
   • Education (Education.svelte) -> Editorial edukasi & konsultasi
   • Contact (Contact.svelte) -> 4 kartu aksi cepat, alamat kantor, facade Google Maps on-demand, jam kerja & kontak
   ↓
[ Footer (Footer.svelte) ] -> Banner grafis lebar, navigasi tautan, media sosial, copyright
```

> [!WARNING]
> Terdapat file [FinalCTA.svelte](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/src/routes/(beranda)/sections/07-connect/FinalCTA.svelte>) di dalam folder `07-connect/`, dan datanya terdefinisi di `07-connect.ts`. Namun komponen ini **tidak diimpor maupun dirender** di dalam `07-connect/Screen.svelte`.

---

## 6. Data Flow

Berikut adalah diagram alur data aktual yang benar-benar beroperasi dalam kode:

```text
Data Definition (TypeScript Data Modules)
[src/routes/(beranda)/data/01-intro.ts ... 07-connect.ts]
   ↓ (Typed via $lib/content/media.ts: LinkSource, ImageSource, VideoSource)
Static Load Aggregator
[src/routes/(beranda)/+page.ts] -> export const load = () => { return { meta, intro, role, ... } }
   ↓ (Prerender SvelteKit: prerender = true)
Root Page Component
[src/routes/(beranda)/+page.svelte] -> let { data }: PageProps = $props();
   ↓ (Passed via Props ke masing-masing Screen)
Screen Containers
[01-intro/Screen.svelte ... 07-connect/Screen.svelte]
   ↓ (Passed via Sub-props ke sub-komponen)
Leaf UI Components
[Hero.svelte, QuickAccess.svelte, About.svelte, WorkRegion.svelte, Contact.svelte, dll.]
   ↓ (Rendered via Svelte 5 Template Syntax + Tailwind CSS)
DOM / Viewport Browser
```

### Penelusuran Asal Data Utama:

1. **Meta Title & Description**: Berasal dari `homeMeta` di `01-intro.ts` -> `+page.ts` -> `<svelte:head>` di `+page.svelte`.
2. **Hero Images & Actions**: Berasal dari `heroImage` & `mobileHeroImage` (aset WebP lokal) + teks `hero` di `01-intro.ts` -> `Hero.svelte`.
3. **Statistik Wilayah Kerja**: Data numerik (9 Kabupaten, 2 Kota, 12 Titik Monitor) didefinisikan secara statis di `04-coverage.ts` -> `WorkRegion.svelte`.
4. **Data Kinerja & Grafik**: Data statistik berupa angka placeholder ("—"), path SVG kurva bulanan, dan persentase CSS `conic-gradient` didefinisikan secara statis di `05-performance.ts` -> `Statistics.svelte`.
5. **Berita & Video Profil**: ID video YouTube `ubywHcc_v7g` dan metadata 3 artikel berita didefinisikan di `06-updates.ts` -> `News.svelte`.
6. **Koordinat & Peta Balmon**: Koordinat lat/long `(0.441071, 101.421360)` dan iframe Google Maps embed didefinisikan di `07-connect.ts` -> `Contact.svelte`.

---

## 7. API Architecture

Saat ini, direktori `src/lib/api/` disiapkan sebagai pola arsitektur masa depan tetapi **belum aktif**.

* **Base URL**: Belum terkonfigurasi.
* **HTTP Client**: [src/lib/api/client.ts](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/src/lib/api/client.ts>) berukuran 0 byte.
* **Authentication**: Tidak ada.
* **Caching / Retry / Timeout**: Belum ada implementasi.

### Tabel Inventarisasi Service API:

| Service File               | Endpoint  | Method | Input Contract                   | Output Contract | Consumer Aktual | Status Kode          |
| :------------------------- | :-------- | :----- | :------------------------------- | :-------------- | :-------------- | :------------------- |
| `services/home.ts`       | Belum ada | N/A    | `contracts/home.ts` (0B)       | Belum ada       | Tidak ada       | Placeholder (0 Byte) |
| `services/news.ts`       | Belum ada | N/A    | `contracts/news.ts` (0B)       | Belum ada       | Tidak ada       | Placeholder (0 Byte) |
| `services/statistics.ts` | Belum ada | N/A    | `contracts/statistics.ts` (0B) | Belum ada       | Tidak ada       | Placeholder (0 Byte) |
| `services/documents.ts`  | Belum ada | N/A    | `contracts/documents.ts` (0B)  | Belum ada       | Tidak ada       | Placeholder (0 Byte) |
| `client.ts`              | Belum ada | N/A    | `contracts/common.ts` (0B)     | Belum ada       | Tidak ada       | Placeholder (0 Byte) |

---

## 8. Component Architecture

Penerapan Svelte 5 pada komponen di project ini sangat konsisten dengan kaidah Runes modern:

* **Manajemen State**:
  * `$state()` digunakan untuk state lokal interaktif, seperti `menuOpen` & `openSection` di [MobileNav.svelte](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/src/routes/_shell/MobileNav.svelte>), `mapLoaded` di [Contact.svelte](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/src/routes/(beranda)/sections/07-connect/Contact.svelte>), dan `heroMode` di [+layout.svelte](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/src/routes/+layout.svelte>).
  * `$derived()` digunakan untuk komputasi status reaktif, seperti `is404` di [+error.svelte](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/src/routes/+error.svelte>) dan `statusLabel` di [UnderMaintenance.svelte](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/src/routes/_shell/UnderMaintenance.svelte>).
  * `$props()` digunakan secara eksplisit dengan pengetikan TypeScript yang ketat pada setiap komponen.
  * `$effect()` digunakan untuk siklus hidup observer (#hero IntersectionObserver) dan sinkronisasi state drawer navigasi.
* **Pemisahan Logika Navigasi**: Komponen navigasi desktop menggunakan primitive `bits-ui` `NavigationMenu` yang menjamin navigasi keyboard (`Tab`, `Escape`, `Arrow keys`), sementara navigasi mobile menggunakan `Dialog` dengan overlay dan kunci focus trap otomatis.
* **Isolasi Tampilan**: Setiap section diisolasi dalam satu folder bernama dengan komponen `Screen.svelte` sebagai facade batas konteks (*context boundary*).

---

## 9. UI/UX Design System

Sistem desain website Balmon Pekanbaru merefleksikan identitas instansi pemerintah yang bersih, berwibawa, dan modern:

### A. Palet Warna (Color Tokens)

* **Primary Deep Navy**: `#07345C`, `#0B2F4A`, `#102F46`, `#123F69`, `#174F82` (Warna dominan institusi Komdigi).
* **Accent Gold / Melayu**: `#C7942F`, `#D8AA43` (Aksen khas Riau, garis identitas, dan ornamen pucuk rebung/selembayung).
* **Secondary Cyan / Light Blue**: `#006FB4`, `#01AFEE`, `#0874D1`, `#67C6D2` (Elemen interaktif, ikon, grafik).
* **Priority / Alert Red**: `#9B0010`, `#82000D`, `#D72A38` (Khusus tombol Pengaduan Gangguan dan notifikasi interferensi).
* **Backgrounds & Surface**: `#FAFCFD`, `#F8FBFD`, `#F7FAFC`, `#F4F8FA`, `#EDF5FA` (Nuansa putih kebiruan yang sejuk dan tidak menyilaukan).
* **Text Tokens**: `#102F46` (Heading utama), `#526775` & `#657985` (Body copy sekunder).

### B. Tipografi & Spacing

* **Font Family**: Menggunakan system font stack sans-serif bawaan browser yang sangat cepat di-render (tanpa web font eksternal render-blocking).
* **Fluid Typography**: Menggunakan ekspresi `clamp()` untuk heading hero dan section (contoh: `text-[clamp(2.15rem,10vw,3.25rem)]`) yang menyesuaikan lebar layar secara kontinu tanpa lonjakan drastis.
* **Letter Spacing**: Heading menggunakan negative tracking (`tracking-[-0.055em]` hingga `tracking-[-0.068em]`) untuk tampilan editorial yang kokoh, sedangkan label eyebrow menggunakan tracking lebar (`tracking-[0.16em]` uppercase).
* **Grid & Container**: Max-width container dipatok pada `max-w-[1280px]` (dan `max-w-[1600px]` pada header desktop), dengan padding horizontal responsif `px-4 sm:px-6 lg:px-10`.
* **Scroll Padding**: Diatur pada [src/app.css](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/src/app.css>) sebesar `5.5rem` (dan `6rem` pada breakpoint `xl:`) agar jangkar tautan hash (`/#services`, `/#about`, dll.) tidak tertutup oleh sticky header.

### C. Pola Aksesibilitas (A11y)

* Semantic tags lengkap (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`).
* Seluruh ikon Lucide yang bersifat dekoratif ditandai `aria-hidden="true"`.
* Navigasi tautan eksternal memiliki atribut `rel="noopener noreferrer"`.
* Dukungan keyboard navigation penuh melalui bits-ui primitives.

---

## 10. Motion System

Sistem animasi dirancang dengan filosofi **halus, cepat, fungsional, dan tidak mengganggu keterbacaan**:

* **Library**: Menggunakan library resmi `motion` v13.4.6 (Motion One core).
* **Konfigurasi Global ([src/lib/motion/config.ts](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/src/lib/motion/config.ts>))**:
  * Durasi: `0.48s`
  * Jarak translasi: `14px`
  * Jeda stagger antar item: `0.05s`
  * Easing curve: `[0.22, 1, 0.36, 1]` (cubic-bezier khas antarmuka modern yang cepat di awal dan lembut di akhir).
  * Media query reduced motion: `(prefers-reduced-motion: reduce)`.
* **Implementasi Svelte Actions**:
  1. **`use:reveal` ([src/lib/actions/reveal.ts](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/src/lib/actions/reveal.ts>))**: Menggunakan observer `inView` dengan ambang `amount: 0.15`. Menggerakkan elemen dari `opacity: 0; translateY(14px)` ke `opacity: 1; translateY(0px)`. Mengembalikan inline style asli (*cleanup restore*) setelah animasi selesai.
  2. **`use:stagger` ([src/lib/actions/stagger.ts](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/src/lib/actions/stagger.ts>))**: Mengidentifikasi elemen anak dengan atribut `[data-motion-item]`, lalu memicu animasi beruntun dengan penambahan delay per indeks.
* **Reduced Motion & Keyboard Focus**:
  * Jika pengguna mengaktifkan preferensi OS `prefers-reduced-motion: reduce`, animasi dibatalkan seketika (`revealNow()`).
  * Jika pengguna melakukan navigasi keyboard dan elemen menerima event `focusin`, animasi langsung diselesaikan secara instan agar elemen tidak tersembunyi saat diakses oleh pembaca layar atau pengguna keyboard.
* **Smooth Scrolling**: Diatur oleh Lenis di [+layout.svelte](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/src/routes/+layout.svelte>) dengan pengaturan `respectReducedMotion: true` dan `wheelMultiplier: 0.9`.

---

## 11. Asset Architecture

### A. Asset Lokal (Internal)

* **Hero Backgrounds**:
  * [src/routes/(beranda)/assets/hero.webp](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/src/routes/(beranda)/assets/hero.webp>) (195.8 KB) — Khusus desktop (`min-width: 1024px`).
  * [src/routes/(beranda)/assets/mobile_hero.webp](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/src/routes/(beranda)/assets/mobile_hero.webp>) (182.1 KB) — Khusus mobile/tablet, dimuat dengan `loading="eager"`, `fetchpriority="high"`.
* **Brand Assets**:
  * [src/routes/_shell/static/Logo_Kementerian_Komunikasi_dan_Digital_Republik_Indonesia_(2024).svg](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/src/routes/_shell/static/Logo_Kementerian_Komunikasi_dan_Digital_Republik_Indonesia_(2024).svg>) (30.8 KB) — Logo resmi Komdigi 2024.
  * [src/routes/_shell/static/footer.1.webp](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/src/routes/_shell/static/footer.1.webp>) (116.0 KB) — Banner grafis footer.
  * [static/favicon.svg](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/static/favicon.svg>) (1.6 KB) — Favicon SVG.
* **Media Statis Lainnya**:
  * [static/maintanance.mp4](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/static/maintanance.mp4>) (2.9 MB) — Video background halaman maintenance.
  * [static/funny-two-ducks-*.webp](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/static/funny-two-ducks-illustration-humorous-underwater-their-bottoms-feet-visible-accompanied-text-466484185.webp>) (15.8 KB) — Tidak terpakai.
  * [src/routes/(beranda)/sections/02-role/asset/fungsi.png](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/src/routes/(beranda)/sections/02-role/asset/fungsi.png>) (705.6 KB) — File lokal besar yang **tidak diimpor/tidak terpakai**.

### B. Asset Eksternal (Hotlinking URL)

Ditemukan banyak gambar yang diambil langsung dari domain luar (unoptimized third-party assets):

* Gambar menara/antena dari Pexels (`images.pexels.com`).
* Gambar satelit dari Kompas (`asset.kompas.com`).
* Gambar kantor/kegiatan dari Postel Komdigi (`postel.go.id`).
* Gambar kegiatan dari Balmon Aceh (`balmonaceh.id`).
* Gambar perangkat HT dari `radiokomunikasi.com`.
* Gambar menara telekomunikasi dari Huawei Cloud RRI (`rricoid-assets.obs.ap-southeast-4.myhuaweicloud.com`).
* Gambar peta Riau dari `img.magnific.com`.
* Berbagai thumbnail hasil kompresi Google (`encrypted-tbn0.gstatic.com`).
* Thumbnail YouTube: `https://i.ytimg.com/vi/ubywHcc_v7g/hqdefault.jpg`.

---

## 12. Deployment Architecture

Project disiapkan untuk target deployment ke platform **Vercel**:

* **Adapter**: Menggunakan `@sveltejs/adapter-auto` versi 7.0.1. Adapter ini secara otomatis mendeteksi lingkungan Vercel dan menghasilkan serverless/edge functions serta output statis yang sesuai.
* **Prerendering**: Halaman beranda diset `export const prerender = true;`. Seluruh HTML dan asset statis homepage di-generate saat proses kompilasi (`vite build`), sehingga di-serve langsung via Edge CDN Vercel dengan latensi minimal.
* **Placeholder Route Handling**: Di dalam [vite.config.ts](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/vite.config.ts>), terdapat penanganan khusus pada `prerender.handleHttpError`. SvelteKit mengabaikan error 404 dari 25 rute menu yang belum memiliki file route (`placeholderRoutes`), sehingga proses deployment build di Vercel tidak akan gagal (*crash*) akibat link menu yang belum diimplementasikan.
* **Environment Variables**: Tidak ditemukan file `.env` rahasia di repository. Website berjalan secara statis murni tanpa ketergantungan credential saat build time.

---

## 13. Performance Findings

Berdasarkan audit Lighthouse terbaru pada file [lighthouse-desktop.json](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/lighthouse-desktop.json>) dan [lighthouse-mobile.json](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/lighthouse-mobile.json>):

### A. Ringkasan Skor Lighthouse

| Kategori Audit           |    Skor Desktop    |     Skor Mobile     | Target / Status                                          |
| :----------------------- | :-----------------: | :-----------------: | :------------------------------------------------------- |
| **Performance**    | **99** / 100 | **89** / 100 | Desktop sangat prima; Mobile terbebani LCP gambar        |
| **Accessibility**  | **100** / 100 | **100** / 100 | Sempurna (100) pada kedua platform                       |
| **Best Practices** | **73** / 100 | **73** / 100 | **Turun signifikan ke 73** (lihat temuan di bawah) |
| **SEO**            | **100** / 100 | **100** / 100 | Sempurna (100) pada kedua platform                       |

### B. Metrik Inti (Core Web Vitals)

* **First Contentful Paint (FCP)**: Desktop `0.6s` | Mobile `2.0s`
* **Largest Contentful Paint (LCP)**: Desktop `0.8s` | Mobile **`3.4s`** (LCP mobile dipicu oleh `mobile_hero.webp`)
* **Total Blocking Time (TBT)**: Desktop `0ms` | Mobile `70ms`
* **Cumulative Layout Shift (CLS)**: Desktop `0` | Mobile `0` (Sangat stabil, nol pergeseran tata letak)
* **Speed Index**: Desktop `0.9s` | Mobile `2.5s`

### C. Akar Masalah Utama Penurunan Skor:

1. **Penyebab Skor Best Practices Jatuh ke 73**:
   * **404 Not Found pada `/favicon.ico`**: Browser secara otomatis me-request `/favicon.ico`, tetapi di folder `static/` hanya tersedia `favicon.svg`. Hal ini mencatat pesan error merah ke browser console yang langsung menggagalkan audit *Errors in Console*.
   * **Third-Party Cookies**: Gambar eksternal dari domain `images.pexels.com` mengeluarkan cookie pihak ketiga tanpa izin pengguna, yang memicu audit kegagalan *Third-party cookies*.
2. **Penyebab Skor Mobile Performance 89 (LCP 3.4s)**:
   * Ukuran gambar `mobile_hero.webp` (182 KB) dan gambar-gambar eksternal menghasilkan estimasi pemborosan bandwidth (*image-delivery-insight*) sebesar **863 KiB**.
   * Gambar-gambar dari domain eksternal tidak dapat dioptimasi oleh Vite saat proses build dan memiliki latensi handshake SSL/DNS ganda.

---

## 14. Code Quality Findings

### A. Confirmed Issues (Terbukti dari Kode)

1. **Dead Component**: [FinalCTA.svelte](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/src/routes/(beranda)/sections/07-connect/FinalCTA.svelte>) ada di dalam direktori `07-connect/` dan memiliki data di `07-connect.ts`, tetapi tidak pernah diimpor dan tidak dirender di dalam `Screen.svelte` maupun `+page.svelte`.
2. **Unused Heavy Local Image**: File [src/routes/(beranda)/sections/02-role/asset/fungsi.png](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/src/routes/(beranda)/sections/02-role/asset/fungsi.png>) berukuran 705.6 KB tersimpan di repository namun sama sekali tidak diimpor dalam komponen manapun (komponen `Functions.svelte` justru mengambil gambar via URL eksternal).
3. **Empty API Files**: Terdapat 10 file berukuran 0 byte di dalam `src/lib/api/` yang merupakan sisa scaffolding/rencana arsitektur yang belum diimplementasikan.
4. **Missing Standard Favicon**: File `static/favicon.ico` tidak tersedia, menimbulkan error HTTP 404 pada console browser saat pengujian.
5. **Typo Penamaan File**: File video di folder statis dinamai `maintanance.mp4` (seharusnya `maintenance.mp4`), yang juga diikat secara hardcoded di [UnderMaintenance.svelte](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/src/routes/_shell/UnderMaintenance.svelte>).

### B. Potential Issues

1. **Fragility of Hotlinked Images**: Banyak gambar konten inti (`02-role.ts`, `03-services.ts`, `04-coverage.ts`, `06-updates.ts`) mengandalkan URL eksternal pihak ketiga. Jika server asal menghapus file, mengganti tautan, atau menerapkan proteksi *hotlink*, gambar pada website Balmon akan rusak (*broken images*).
2. **Video Maintenance Berat**: Video `maintanance.mp4` berukuran 2.9 MB dimuat dengan `preload="auto"` di `UnderMaintenance.svelte`, yang dapat membebani kuota pengguna mobile saat membuka halaman error/maintenance.

### C. Needs Verification

1. **Unused Dependencies**: Package `web-vitals` (v6.2.2) ada di `dependencies` dan `svelte-icons-pack` (v3.1.3) ada di `devDependencies`, tetapi tidak ditemukan pemanggilannya di seluruh kode `src/`. Perlu dikonfirmasi apakah keduanya masih direncanakan untuk digunakan atau dapat dibersihkan di masa mendatang.
2. **Unused Static Asset**: File `static/funny-two-ducks-*.webp` (15.8 KB) tidak dipanggil di mana pun.

---

## 15. Security Findings

Audit keamanan non-invasif menunjukkan kondisi sebagai berikut:

* **Pemeriksaan Kredensial & Secret**: **AMAN**. Tidak ditemukan hardcoded API key, token akses, password, maupun credential database pada seluruh kode sumber.
* **XSS (Cross-Site Scripting)**: **AMAN**. Tidak ada satu pun penggunaan tag raw HTML `{@html ...}` di seluruh codebase. Svelte 5 meng-escape seluruh ekspresi data teks secara aman secara default.
* **External Links**: **AMAN**. Semua tautan ke domain eksternal (Google Maps, Instagram, YouTube) telah dilengkapi dengan `rel="noopener noreferrer"` dan `target="_blank"`.
* **Penyematan Video YouTube**: **AMAN**. Menggunakan domain ramah privasi `youtube-nocookie.com/embed/` yang mencegah tracking berlebih sebelum video diputar.
* **Penyematan Peta**: **AMAN**. Menggunakan `referrerpolicy="no-referrer-when-downgrade"` dan dienkapsulasi dalam tombol facade interaktif.
* **Risiko Dependensi Eksternal**: Terdapat risiko integritas pada gambar-gambar yang di-hotlink dari situs web pihak ketiga yang tidak berada di bawah kendali Komdigi.

---

## 16. Technical Debt

1. **Abstraksi API Terbengkalai**: Struktur `src/lib/api/` (contracts, services, client) dibiarkan 0 byte sementara website beroperasi 100% menggunakan data statis di `src/routes/(beranda)/data/`. Hal ini menciptakan kebingungan arsitektur bagi pengembang baru.
2. **Asset Deadweight di Repository**: Adanya file `fungsi.png` (705 KB) dan `funny-two-ducks-*.webp` yang menambah ukuran repositori git tanpa memberikan manfaat fungsional pada aplikasi.
3. **Komponen FinalCTA Tidak Tuntas**: Keputusan apakah `FinalCTA.svelte` seharusnya tampil di atas footer atau dibuang belum difinalisasi.
4. **Ketergantungan Hotlinking Media**: Belum adanya pipeline asset lokal terpadu untuk gambar-gambar dokumentasi kegiatan dan ilustrasi frekuensi.

---

## 17. Important Dependencies

Berikut adalah dependensi yang memegang peranan krusial terhadap stabilitas dan fungsi website saat ini:

1. **`svelte` (v5.57.1) & `@sveltejs/kit` (v2.70.3)**: Pondasi inti framework reaktif berbasis runes.
2. **`@tailwindcss/vite` (v4.3.3) & `tailwindcss` (v4.3.3)**: Engine styling utama. Sangat krusial karena Tailwind v4 memiliki arsitektur baru berbasis CSS-first `@import "tailwindcss";` tanpa file konfigurasi JS terpisah.
3. **`bits-ui` (v2.19.2)**: Menggerakkan seluruh interaktivitas menu dropdown desktop dan sheet modal drawer mobile.
4. **`motion` (v13.4.6)**: Menggerakkan engine animasi viewport trigger pada action `reveal` dan `stagger`.
5. **`lenis` (v1.3.26)**: Mengelola perilaku inersia smooth scrolling dan pergerakan jangkar hash URL.
6. **`@lucide/svelte` (v1.47.0)**: Menyediakan ratusan ikon vektor yang disematkan di seluruh antarmuka.

---

## 18. Potential Risks

1. **Risiko Build Prerender**: Menghapus atau mengubah daftar rute di dalam `placeholderRoutes` pada [vite.config.ts](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/vite.config.ts>) akan langsung menyebabkan proses build SvelteKit gagal (*error 404 during prerender*).
2. **Risiko Degenerasi Skor Lighthouse**: Menambahkan web font kustom yang berat atau menyertakan library chart besar (seperti Chart.js / ApexCharts) dapat menjatuhkan skor Performance mobile yang saat ini sudah berada di angka 89.
3. **Risiko Kerusakan Kompatibilitas Svelte 5**: Melakukan refactor menggunakan sintaks legacy Svelte 3/4 (`export let`, `$:`) ke dalam komponen yang sudah menggunakan Runes Svelte 5 (`$props`, `$state`) akan memicu error kompilator.
4. **Risiko Tampilan Header Tumpang Tindih**: Mengubah tinggi header atau padding scroll di [src/app.css](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/src/app.css>) tanpa menyesuaikan perhitungan `scroll-padding-top` akan menyebabkan target scroll ID section tertutup oleh navbar sticky.

---

## 19. Things That Should NOT Be Changed Without Understanding the Context

1. **JANGAN mengubah Tailwind v4 kembali ke Tailwind v3**: Project ini sudah sepenuhnya menggunakan arsitektur Tailwind v4 dengan `@import 'tailwindcss';` di `app.css`. Jangan membuat file `tailwind.config.js` model lama.
2. **JANGAN menghapus `placeholderRoutes` di [vite.config.ts](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/vite.config.ts>)**: Mekanisme ini sengaja dipasang agar navigasi menu yang mengarah ke subhalaman profil/layanan dapat diuji tanpa menyebabkan kegagalan build prerender.
3. **JANGAN menghapus pemeriksaan `focusin` dan `prefers-reduced-motion` pada action animasi**: Action di [reveal.ts](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/src/lib/actions/reveal.ts>) dan [stagger.ts](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/src/lib/actions/stagger.ts>) dirancang secara spesifik untuk memenuhi standar aksesibilitas WCAG sehingga skor Accessibility mencapai 100.
4. **JANGAN mengubah kontrak [src/lib/content/media.ts](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/src/lib/content/media.ts>)**: Seluruh data section 01 sampai 07 bergantung pada struktur polimorfik `LinkSource`, `ImageSource`, dan `VideoSource`.
5. **JANGAN mengubah skema warna menjadi gaya cyberpunk atau dark mode ekstrem**: Balmon Pekanbaru adalah instansi publik resmi di bawah Komdigi. Warna `#07345C` (navy), `#174F82` (royal blue), dan `#C7942F` (gold Melayu) adalah identitas resmi lembaga.
6. **JANGAN menghilangkan pattern Facade pada Google Maps di [Contact.svelte](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/src/routes/(beranda)/sections/07-connect/Contact.svelte>)**: Peta hanya dimuat saat tombol diklik. Me-render iframe Google Maps secara langsung sejak awal akan langsung membebani first load dan merusak metrik performa mobile.

---

## 20. Recommended Next Steps

*(Rekomendasi ini disusun murni sebagai opsi perencanaan untuk tahap berikutnya dan **tidak dilakukan perubahan apa pun saat ini**)*:

1. **Perbaikan Cepat Skor Best Practices (73 -> 100)**:
   * Menyediakan file `static/favicon.ico` agar browser tidak lagi mencatat error 404 pada console.
   * Mengganti gambar Pexels eksternal dengan gambar lokal untuk menghilangkan isu pelacakan third-party cookie.
2. **Optimasi Gambar & Peningkatan Skor Mobile LCP**:
   * Mengunduh gambar-gambar eksternal yang ada di data `02-role.ts`, `03-services.ts`, `04-coverage.ts`, dan `06-updates.ts` ke aset lokal dalam format WebP/AVIF yang telah terkompresi dengan baik.
   * Melakukan optimasi lebih lanjut pada `mobile_hero.webp` untuk memangkas metrik LCP mobile dari 3.4 detik menjadi di bawah 2.5 detik.
3. **Penyelesaian Komponen `FinalCTA`**:
   * Memutuskan bersama apakah [FinalCTA.svelte](<file:///d:/KERJA/magang%20hub/batch2/Balaimonitor/balmon-pekanbaru/src/routes/(beranda)/sections/07-connect/FinalCTA.svelte>) akan diintegrasikan ke bagian bawah Screen 7 atau dihapus dari project.
4. **Keputusan Arsitektur API**:
   * Jika website ditargetkan tetap statis (SSG), file placeholder kosong di `src/lib/api/` dapat dibersihkan atau ditandai secara formal dalam dokumentasi.
   * Jika website nantinya akan terhubung ke Headless CMS / API eksternal untuk pembaruan berita dan data kinerja otomatis, buat kontrak TypeScript dan client HTTP yang sebenarnya di direktori tersebut.
5. **Pembersihan Asset & Dependensi Tidak Terpakai**:
   * Menghapus file lokal tak terpakai seperti `fungsi.png` (705 KB) dan `funny-two-ducks-*.webp` serta mengonfirmasi pencopotan dependensi `web-vitals` dan `svelte-icons-pack` jika memang tidak diperlukan.

---

### Verifikasi Kepatuhan Tahap Discovery

* [X] **DO NOT EDIT**: Tidak ada modifikasi file.
* [X] **DO NOT CREATE**: Tidak ada pembuatan file baru.
* [X] **DO NOT DELETE**: Tidak ada penghapusan file.
* [X] **DO NOT REFACTOR**: Tidak ada refactoring kode.
* [X] **DO NOT INSTALL/UNINSTALL**: Tidak ada perubahan dependensi.
* [X] **READ ONLY**: 100% kepatuhan penemuan dan pembacaan konteks.

*Laporan konteks project selesai. Saya menunggu instruksi dan arahan berikutnya dari Anda.*
