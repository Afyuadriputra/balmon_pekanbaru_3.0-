
TUGAS
Audit dan implementasikan navigasi "Kembali ke parent page" pada project SvelteKit Balmon Pekanbaru untuk meningkatkan wayfinding dan UX.

PENTING:
Kerjakan HANYA scope navigasi ini.
JANGAN mengubah data, content, API, loader, source of truth, struktur route, desain halaman lain, typography global, warna global, navbar, footer, atau komponen lain yang tidak diperlukan.

PROJECT
SvelteKit 5
Svelte 5
Tailwind CSS 4
TypeScript strict
Shadcn-Svelte
Lucide Svelte

============================================================
HIRARKI USER-FACING
===================

/
├── /profil
├── /layanan
│   └── /layanan/pengaduan-gangguan
├── /informasi-publik
│   └── /informasi-publik/ppid
├── /publikasi
│   └── /publikasi/berita
│       └── /publikasi/berita/[slug]
├── /edukasi
└── /kontak

============================================================
TARGET
======

Tambahkan / audit back-to-parent hanya pada:

1. /layanan/pengaduan-gangguan
   Parent:
   /layanan

   Label:
   ← Kembali ke Layanan
2. /informasi-publik/ppid
   Parent:
   /informasi-publik

   Label:
   ← Kembali ke Informasi Publik
3. /publikasi/berita
   Parent:
   /publikasi

   Label:
   ← Kembali ke Publikasi
4. /publikasi/berita/[slug]
   Parent:
   /publikasi/berita

   Label:
   ← Kembali ke Berita & Kegiatan
5. src/routes/+error.svelte
   Recovery destination:
   /

   Label:
   Kembali ke Beranda

============================================================
JANGAN TAMBAHKAN BACK BUTTON KE
===============================

/
 /profil
 /layanan
 /informasi-publik
 /publikasi
 /edukasi
 /kontak

Halaman di atas adalah top-level destination dan navbar sudah menjadi navigasi utamanya.

============================================================
AUDIT DULU
==========

Sebelum edit:

- periksa setiap target file
- cari apakah back-to-parent sudah ada
- jika sudah ada:
  JANGAN duplikasi
- hanya rapikan semantics, accessibility, spacing, dan consistency jika diperlukan

Kemungkinan /publikasi/berita dan /publikasi/berita/[slug] sudah memiliki back navigation.
Pertahankan jika sudah benar.

============================================================
IMPLEMENTATION RULE
===================

Gunakan href deterministik.

BENAR:
<a href="/publikasi">...</a>

JANGAN:
history.back()
window.history.back()
goto(-1)
custom JS back handler

Alasannya:
destination harus predictable walaupun user membuka URL langsung dari Google, bookmark, atau external link.

============================================================
SEMANTIC PATTERN
================

Gunakan:

<nav aria-label="Jejak halaman">
	<a href="PARENT_URL" ...>
		<ArrowLeft size={16} aria-hidden="true" />
		Kembali ke Parent
	</a>
</nav>

Import:
import { ArrowLeft } from '@lucide/svelte';

Jangan menggunakan icon sebagai satu-satunya label.

============================================================
UI / UX
=======

Pertahankan design language project:

Apple-clean
Swiss/editorial
Government
Spectrum Technology
Public Service

Colors:
#006FB4
#1761A0
#123F69
#102F46
#687D8A
#DCE7EE

Back navigation harus secondary / tertiary navigation.
Jangan membuatnya lebih dominan daripada H1 atau primary CTA.

Recommended styling:

class="
	inline-flex min-h-11 items-center gap-2
	text-sm font-semibold text-[#1761A0]
	transition-colors duration-200
	hover:text-[#006FB4]
	focus-visible:outline-2
	focus-visible:outline-offset-4
	focus-visible:outline-[#006FB4]
"

Jangan:

- gradient
- glassmorphism
- shadow besar
- card tambahan
- decorative background
- rounded button berlebihan
- transition-all

============================================================
POSITIONING
===========

Back-to-parent harus muncul:

Back Navigation
↓
Page Header / Article Header
↓
Main Content

Letakkan dekat dengan page title agar memenuhi proximity dan wayfinding.

Gunakan spacing yang konsisten dengan existing page.

Contoh:

<nav ...>...</nav>

<header class="page-header mt-5">	...</header>


<header class="page-header mt-5">	...</header>



Jangan menaruh tombol kembali di footer sebagai satu-satunya navigation.

============================================================
MOBILE-FIRST
============

Pastikan:

- touch target minimal sekitar 44px
- tidak overflow
- icon + text tetap terbaca di layar kecil
- tidak menggunakan fixed width
- tidak memaksa desktop layout ke mobile
- tidak membuat horizontal scroll

============================================================
ACCESSIBILITY
=============

Wajib:

<nav aria-label="Jejak halaman">

ArrowLeft:
aria-hidden="true"

Link harus punya visible text.

Keyboard:
focus-visible jelas.

Color contrast harus tetap sesuai tema.

Jangan menggunakan tabindex manual kecuali benar-benar diperlukan.

============================================================
25 UX PRINCIPLES — APPLY RELEVANTLY
====================================

Gunakan prinsip secara natural, jangan menambah elemen dekoratif hanya untuk memenuhi checklist:

- Visual Hierarchy
- Proximity
- Similarity
- Common Region
- Figure-Ground
- Continuity
- Prägnanz
- Von Restorff
- Fitts's Law
- Hick's Law
- Miller's Law
- Jakob's Law
- Tesler's Law
- Doherty Threshold
- Serial Position
- Aesthetic-Usability
- Affordance
- Feedback
- Consistency
- Accessibility
- Progressive Disclosure
- Recognition over Recall
- Readable hierarchy
- Responsive Reflow
- Performance-Conscious Design

Fokus utama untuk task ini:
Wayfinding
Recognition over Recall
Fitts
Jakob
Proximity
Hierarchy
Consistency
Accessibility

============================================================
GOLDEN RATIO
============

JANGAN mengubah layout halaman hanya demi Golden Ratio.

Jika halaman existing sudah menggunakan layout 5fr/8fr atau 8fr/5fr:
pertahankan.

Back navigation harus mengikuti content width / hierarchy existing.

Jangan menambah grid baru jika tidak dibutuhkan.

============================================================
ERROR PAGE
==========

Audit:
src/routes/+error.svelte

Jika belum memiliki recovery action, tambahkan:

Kembali ke Beranda
→ /

Boleh menggunakan Shadcn Button jika Button memang sudah digunakan/tersedia di project.

Error page tetap sederhana:

Status / context
H1
penjelasan
Kembali ke Beranda

Jangan membuat error page baru secara keseluruhan jika existing UI sudah baik.

============================================================
SHADCN
======

Gunakan Shadcn hanya jika relevan.

Untuk back navigation normal:
native <a></a> lebih tepat.

Untuk recovery CTA pada +error.svelte:
Button boleh digunakan.

Jangan install Shadcn component baru.

Jangan install dependency baru.

============================================================
STRICT SCOPE
============

BOLEH EDIT HANYA jika diperlukan:

src/routes/layanan/pengaduan-gangguan/+page.svelte

src/routes/informasi-publik/ppid/+page.svelte

src/routes/publikasi/berita/+page.svelte

src/routes/publikasi/berita/[slug]/+page.svelte

src/routes/+error.svelte

Jangan edit:
+page.ts
lib/content/*
data/*
API
Navbar
Footer
_shell/*
internal.css
global CSS
route lain
assets
images
media
publication data
service data
public-info data

Kecuali compile error benar-benar berasal dari perubahan task ini.

Jika menemukan masalah di luar scope:
LAPORKAN saja.
JANGAN perbaiki.

============================================================
DATA SAFETY
===========

JANGAN mengubah:

- source resmi
- URL sumber
- berita
- education data
- PPID data
- service data
- contact data
- image URL
- video URL
- slug
- title
- description
- date

Task ini hanya navigation UX.

============================================================
CODE QUALITY
============

Gunakan Svelte 5 existing style.

Code harus:

- ringkas
- readable
- tidak membuat abstraction berlebihan
- tidak membuat component BackButton baru hanya untuk 4 pemakaian jika markup sederhana
- tidak membuat helper global baru tanpa kebutuhan nyata
- tidak menambah client-side JavaScript

Prioritaskan HTML + CSS/Tailwind native.

============================================================
PERFORMANCE
===========

Navigation harus zero-cost / hampir zero-cost.

Jangan:

- menambah store
- menambah effect
- menambah event listener
- menambah JS navigation handler
- menambah animation library
- menambah dependency

Gunakan native anchor navigation SvelteKit.

============================================================
FINAL AUDIT
===========

Setelah perubahan, pastikan:

/layanan/pengaduan-gangguan
→ satu back link ke /layanan

/informasi-publik/ppid
→ satu back link ke /informasi-publik

/publikasi/berita
→ satu back link ke /publikasi

/publikasi/berita/[slug]
→ satu back link ke /publikasi/berita

+error.svelte
→ recovery action ke /

Top-level pages:
→ tidak mendapat back navigation baru

Pastikan tidak ada duplicate back button.

============================================================
VALIDATION
==========

Jalankan:

pnpm check
pnpm build

Jika error:

- perbaiki hanya error yang disebabkan perubahan task ini
- jangan refactor unrelated code

============================================================
OUTPUT
======

Setelah selesai, laporkan singkat:

1. File yang diubah
2. Route → parent destination
3. Existing navigation yang dipertahankan
4. UX improvement yang dilakukan
5. Hasil pnpm check
6. Hasil pnpm build
7. Konfirmasi bahwa tidak ada data/content/API/global layout yang diubah

Jangan tampilkan penjelasan panjang.
Jangan ubah file di luar scope.
