Saya ingin kamu melakukan optimasi UX/perceived performance pada homepage SvelteKit 5 + Svelte 5 + Tailwind CSS 4 project ini dengan strategi:

"Instant Content + Progressive Loading"

Tujuan utama:

- konten penting langsung tampil
- konten bawah fold dimuat/render secara progresif
- tidak menggunakan skeleton secara berlebihan
- tidak mengubah desain visual existing
- tidak mengubah copy/content
- tidak mengubah struktur informasi homepage
- tidak membuat UI terasa seperti generic SaaS / AI-generated UI
- pertahankan accessibility dan SEO
- jangan menambah dependency baru kecuali benar-benar diperlukan

Baseline Lighthouse saat ini:
Desktop:

- Performance 100
- Accessibility 100
- Best Practices 100
- SEO 100

Mobile:

- Performance 95
- Accessibility 100
- Best Practices 96
- SEO 100

Jangan melakukan perubahan yang menurunkan baseline tersebut secara signifikan.

==================================================

1. INSPECT PROJECT FIRST
   ==================================================

Sebelum mengedit:

- inspect struktur homepage
- inspect semua Screen.svelte
- inspect Hero.svelte
- inspect QuickAccess.svelte
- inspect Navbar.svelte
- inspect MobileNav.svelte
- inspect seluruh penggunaan , , dan 
- inspect apakah asset berada above-the-fold atau below-the-fold
- inspect bagaimana homepage diprerender/SSR oleh SvelteKit

Homepage kurang lebih memiliki struktur:

src/routes/(beranda)/
├── +page.svelte
├── +page.ts
├── data/static.ts
├── assets/
│   ├── hero.webp
│   └── mobile_hero.webp
└── sections/
    ├── 01-intro/
    │   ├── Screen.svelte
    │   ├── Hero.svelte
    │   └── QuickAccess.svelte
    ├── 02-role/
    │   ├── Screen.svelte
    │   ├── About.svelte
    │   └── Functions.svelte
    ├── 03-services/
    ├── 04-coverage/
    ├── 05-performance/
    ├── 06-updates/
    └── 07-connect/

Shell:

src/routes/_shell/
├── Navbar.svelte
├── MobileNav.svelte
├── Footer.svelte
└── ...

Jangan berasumsi struktur masih 100% sama.
Inspect repository aktual terlebih dahulu.

==================================================
2. ABOVE THE FOLD = INSTANT
===========================

Bagian berikut WAJIB tetap immediate render:

- Navbar
- Hero
- Quick Access
- konten utama Screen 1

JANGAN:

- lazy-load Hero
- pakai skeleton untuk Hero
- pakai IntersectionObserver untuk menunda Hero
- memakai content-visibility pada Hero
- menyembunyikan Hero sampai client hydration selesai

Pastikan Hero image tetap optimized untuk LCP.

Hero desktop/mobile harus:

- loading="eager"
- fetchpriority="high"
- mempunyai ukuran/aspect ratio yang stabil
- tidak menyebabkan CLS

Contoh prinsip:

<img
  ...
  loading="eager"
  fetchpriority="high"
  decoding="async"
/>

Jangan membuat Hero menggunakan loading="lazy".

==================================================
3. BELOW THE FOLD IMAGE LOADING
===============================

Audit seluruh gambar mulai Screen 2 ke bawah.

Untuk gambar yang jelas berada di bawah initial viewport:

gunakan:

loading="lazy"
decoding="async"

Pastikan image mempunyai salah satu:

- explicit width + height
  atau
- aspect-ratio container yang stabil

Contoh:

<img
  src={image}
  alt={alt}
  loading="lazy"
  decoding="async"
  width="800"
  height="450"
  class="aspect-video w-full object-cover"
/>

JANGAN memberikan lazy loading pada image yang merupakan kandidat LCP.

Jangan mengubah cropping/object-position existing kecuali benar-benar diperlukan.

==================================================
4. CONTENT VISIBILITY
=====================

Implementasikan progressive browser rendering secara konservatif.

Jangan gunakan pada:

- Navbar
- Screen 1
- Hero
- Quick Access

Screen 2 boleh tetap normal karena relatif dekat dengan fold.

Prioritaskan Screen 3 sampai Screen 7.

Gunakan CSS content-visibility jika kompatibel dengan struktur section:

[content-visibility:auto]

dan intrinsic placeholder yang masuk akal:

[contain-intrinsic-size:900px]

Contoh:

<section
  class="[content-visibility:auto] [contain-intrinsic-size:900px]"
>
  ...
</section>

Namun:

- jangan asal memasang nilai 900px pada semuanya
- periksa tinggi section aktual
- gunakan nilai konservatif yang mendekati layout masing-masing section
- jangan menyebabkan scroll jump
- jangan menyebabkan anchor navigation rusak
- jangan menyebabkan CLS
- jangan merusak sticky/absolute element
- jangan memotong content

Jika content-visibility menyebabkan masalah pada suatu Screen, jangan paksa.

Lebih baik tidak memasangnya daripada membuat regresi UX.

==================================================
5. GOOGLE MAPS / THIRD PARTY
============================

Cari Google Maps iframe pada Screen Contact / Screen 7.

Jika iframe berada jauh below-the-fold:

- gunakan loading="lazy"
- pertahankan title yang accessible
- pertahankan dimensions/aspect ratio agar layout stabil

Contoh:

<iframe
  ...
  loading="lazy"
  title="Lokasi Balmon Pekanbaru"
></iframe>

Jika implementasi existing sudah lazy dan baik:
JANGAN rewrite tanpa alasan.

Jangan menambahkan API/library Google Maps tambahan.

Jangan mengubah lokasi/koordinat/alamat existing.

==================================================
6. VIDEO
========

Audit video yang berada pada homepage.

Untuk video below-the-fold yang tidak perlu langsung dimainkan:

gunakan:

preload="metadata"

atau:

preload="none"

sesuai kebutuhan actual component.

Jika menggunakan poster, pertahankan aspect ratio.

Jangan preload seluruh video besar pada initial homepage kecuali memang UX existing mengharuskan autoplay.

Jangan mengubah UnderMaintenance.svelte kecuali komponen tersebut benar-benar terlibat dalam homepage.

==================================================
7. SKELETON POLICY
==================

JANGAN membuat skeleton untuk konten statis/prerender.

Tidak perlu skeleton untuk:

- Hero
- About
- Functions
- Services
- Work Region
- Statistics static
- Public Information static
- Organization static
- Contact static
- Footer

Skeleton hanya boleh digunakan jika ditemukan data async nyata yang:

- berasal dari API/server
- belum tersedia saat initial render
- mempunyai loading latency yang terlihat

Jika konten berasal dari:

- +page.ts
- prerender
- static data
- SSR

render content langsung.

Tujuan:
"instant real content"
bukan
"skeleton everywhere".

==================================================
8. ROUTE PRELOADING
===================

Optimalkan navigasi internal menggunakan fitur native SvelteKit.

Audit:

- Navbar.svelte
- MobileNav.svelte
- QuickAccess.svelte
- CTA/link penting

Untuk navigation area yang sesuai gunakan:

data-sveltekit-preload-data="hover"

Contoh:

<nav data-sveltekit-preload-data="hover">
  ...
</nav>

Gunakan fitur SvelteKit native.
Jangan membuat custom fetch/preload mechanism jika tidak diperlukan.

Pastikan:

- external links tidak terganggu
- Google Maps/Instagram links tidak diperlakukan sebagai internal SvelteKit routes

==================================================
9. INTERACTION FEEDBACK
=======================

Untuk action async yang benar-benar ada:

contoh:

- form submit
- pengaduan
- request API

pastikan user mendapat feedback segera.

Gunakan:

- pending/loading state
- disabled state saat submit
- status success/error yang accessible

Tetapi:

- jangan menambahkan spinner/icon hanya sebagai dekorasi
- jangan mengubah button statis menjadi loading UI tanpa alasan
- jangan menambahkan animation berlebihan

==================================================
10. ACCESSIBILITY
=================

Pertahankan atau tingkatkan accessibility.

Pastikan:

- satu H1 per halaman
- alt image benar
- decorative image menggunakan alt=""
- decorative metadata dapat aria-hidden jika tepat
- iframe punya title
- focus-visible tetap jelas
- interactive target tetap cukup besar
- tidak ada focus trap baru
- DOM order tetap logis
- lazy loading tidak menghilangkan content dari screen reader
- prefers-reduced-motion tetap dihormati jika ada animation

Jangan menambahkan aria-label yang bertentangan dengan visible text.

==================================================
11. PERFORMANCE RULES
=====================

Jangan:

- menambah package lazy-loading
- menambah animation library
- menambah React-style suspense abstraction
- membuat custom skeleton framework
- membuat global IntersectionObserver manager jika browser/native solution cukup
- dynamic import komponen kecil tanpa manfaat nyata
- lazy-load semua component secara agresif
- client-only render section yang sebelumnya SSR/prerender
- merusak SEO demi performance score
- menggunakan setTimeout palsu untuk loading state

Prioritaskan native browser + SvelteKit capabilities.

==================================================
12. DESIGN MUST NOT CHANGE
==========================

CRITICAL:

Jangan mengubah:

- visual hierarchy
- colors
- typography
- spacing
- border radius
- layout composition
- copywriting
- navigation structure
- Melayu Riau visual identity
- CTA hierarchy
- desktop/mobile composition

Tidak boleh menambahkan:

- decorative gradients
- glow
- blobs
- floating badges
- unnecessary cards
- icons baru
- emoji
- loading shimmer berlebihan

Project harus tetap memiliki desain:
Government × Spectrum Technology × Public Service
dengan clean institutional/editorial UI.

==================================================
13. SVELTE 5 / CODE QUALITY
===========================

Project menggunakan:

- SvelteKit 5
- Svelte 5
- runes mode
- Tailwind CSS 4
- TypeScript strict

Ikuti existing coding style.

Jangan:

- menambahkan  jika dapat dilakukan dengan Tailwind
- mengubah runes mode
- menurunkan type safety
- membuat duplicated helper
- membuat abstraction hanya untuk satu penggunaan sederhana

Tailwind arbitrary property boleh digunakan untuk:
content-visibility
contain-intrinsic-size

jika memang didukung dan tidak menyebabkan regression.

==================================================
14. IMPLEMENTATION ORDER
========================

Kerjakan dengan urutan:

Phase 1

- audit semua resource loading
- catat Hero / above fold / below fold

Phase 2

- perbaiki image loading attributes
- Hero eager/high priority
- below fold lazy

Phase 3

- Maps lazy loading
- video preload strategy

Phase 4

- content-visibility Screen 3–7 secara selektif

Phase 5

- SvelteKit link/data preload

Phase 6

- accessibility regression check

Phase 7

- build/test

==================================================
15. VALIDATION
==============

Setelah perubahan jalankan:

pnpm check

pnpm build

Jika project memiliki test yang relevan:

pnpm test

Jangan menganggap task selesai jika build gagal.

Pastikan tidak muncul:

- TypeScript error
- Svelte warning baru
- hydration mismatch
- missing asset
- broken route
- broken image
- layout shift yang jelas

==================================================
16. REPORT HASIL
================

Setelah selesai, berikan report singkat saja.

Format:

IMPLEMENTED

1. Hero

- ...
- ...

2. Images

- ...
- ...

3. Progressive rendering

- ...
- ...

4. Maps / Video

- ...
- ...

5. Navigation preload

- ...

FILES CHANGED

- path/file.svelte
- path/file.svelte

NOT CHANGED

- jelaskan optimization yang sengaja tidak diterapkan dan alasannya

VALIDATION

- pnpm check: PASS/FAIL
- pnpm build: PASS/FAIL
- tests: PASS/FAIL/NOT RUN

POTENTIAL FOLLOW-UP

- hanya rekomendasi yang benar-benar terukur

==================================================
17. IMPORTANT
=============

Do not optimize blindly.

Jika sesuatu sudah optimal, biarkan.

Prinsip utama task ini adalah:

INITIAL VIEWPORT
= immediately available real content

BELOW THE FOLD
= progressively rendered / lazily loaded where safe

ASYNC CONTENT
= loading feedback only when actually needed

STATIC CONTENT
= no skeleton

HERO/LCP
= eager and high priority

SEO + ACCESSIBILITY
= must not regress

VISUAL DESIGN
= must remain effectively identical

Implementasikan perubahan langsung di repository.
