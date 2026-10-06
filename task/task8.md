

TASK: IMPROVE UI/UX SELURUH HALAMAN INTERNAL BALMON PEKANBARU

Project:
Website publik Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru.

Stack existing:

* SvelteKit 5
* Svelte 5
* TypeScript strict
* Tailwind CSS 4
* shadcn-svelte
* Bits UI
* @lucide/svelte
* Noto Sans Variable
* pnpm

# ============================================================

GOAL

Improve UI/UX seluruh halaman baru agar terasa:

Apple-clean
× Swiss editorial
× Government institutional
× Spectrum technology
× Public service

Karakter:

* minimalist
* elegant
* premium tetapi tidak mewah berlebihan
* modern institutional
* sangat mudah dipahami masyarakat
* mobile-first
* responsive
* accessible
* fast
* anti AI-slop
* tidak terasa seperti template SaaS
* tidak terlalu banyak card
* tidak terlalu banyak icon
* tidak dekoratif tanpa fungsi

Homepage existing sudah memiliki visual language sendiri.

JANGAN redesign homepage secara besar-besaran.
Gunakan homepage sebagai visual reference agar halaman internal terasa satu produk.

# ============================================================

SCOPE ROUTES

Improve:

/profil

/layanan

/layanan/pengaduan-gangguan

/informasi-publik

/informasi-publik/ppid

/publikasi

/publikasi/berita

/publikasi/berita/[slug]

/edukasi

/kontak

Inspect seluruh source aktual sebelum coding.

# ============================================================

CONTENT SOURCE

Data existing berada di:

src/lib/content/
├── contact.ts
├── home.ts
├── media.ts
├── profile.ts
├── public-info.ts
├── publications.ts
└── services.ts

WAJIB menggunakan data tersebut.

Jangan duplicate data ke +page.svelte.

Jangan hardcode ulang content yang sudah tersedia pada lib/content.

Jangan mengarang:

* pejabat
* nomor telepon
* alamat
* regulasi
* statistik
* tanggal
* email
* SLA
* dokumen
* layanan

UI harus mengikuti data aktual.

# ============================================================

DATA FLOW LOCK

Pertahankan:

lib/content/*.ts
↓
+page.ts
↓
+page.svelte

JANGAN mengubah arsitektur data menjadi:
repositories/
DTO/
adapters/
entities/
models/
use-cases/

Project ini dikelola SOLO DEVELOPER.

Keep architecture simple.

# ============================================================

DESIGN SYSTEM

Pertahankan font:
Noto Sans Variable.

Color direction existing:

Primary blue:
#006FB4

Institutional:
#174F82
#1761A0
#123F69

Deep heading:
#102F46
#0B2F4A

Technology accent:
#01AFEE

Complaint / danger only:
#9B0010

Gold accent sangat hemat:
#C7942F
#D8AA43

Background:
#F7FAFC
#F8FBFD
#FFFFFF

Muted:
#687D8A

Border:
#DCE7EE
#E3EBF0

Jangan memperkenalkan palette baru tanpa alasan.

# ============================================================

GOLDEN RATIO

Gunakan Golden Ratio secara subtle, bukan literal di semua tempat.

Prioritaskan proporsi:

38.2% / 61.8%

atau:

5fr / 8fr

Contoh:

* editorial introduction 5fr
* primary information 8fr

Untuk layout lain gunakan:
3fr / 5fr
atau
5fr / 8fr

Jangan memaksakan golden ratio jika merusak usability.

Mobile harus reflow menjadi satu kolom.

# ============================================================

25 UI/UX PRINCIPLES YANG WAJIB DITERAPKAN

Terapkan secara nyata:

1. Visual Hierarchy
2. Proximity
3. Similarity
4. Common Region
5. Figure-Ground
6. Continuity
7. Prägnanz / simplicity
8. Von Restorff Effect
9. Fitts’s Law
10. Hick’s Law
11. Miller’s Law
12. Jakob’s Law
13. Tesler’s Law
14. Doherty Threshold
15. Serial Position Effect
16. Aesthetic-Usability Effect
17. Affordance
18. Clear Feedback
19. Consistency
20. Accessibility
21. Progressive Disclosure
22. Recognition over Recall
23. Readable Line Length
24. Responsive Reflow
25. Performance-Conscious Design

Jangan hanya menuliskan prinsipnya.
Implementasikan dalam layout dan interaction.

# ============================================================

CORE UX RULE

Setiap halaman harus bisa menjawab dalam beberapa detik:

1. Saya sedang di mana?
2. Halaman ini untuk apa?
3. Informasi utama apa?
4. Apa yang bisa saya lakukan selanjutnya?

User journey penting harus membutuhkan sesedikit mungkin klik.

# ============================================================

PAGE SHELL

Semua internal page harus mempunyai visual rhythm konsisten:

Navbar existing

→ compact editorial page header

→ main content

→ contextual next action

→ Footer existing

Jangan menggunakan huge SaaS hero untuk internal pages.

Page Header ideal:

Eyebrow kecil
H1 besar tetapi terkendali
Intro singkat
optional contextual metadata/action

Desktop tidak perlu memenuhi satu layar.

Mobile:
headline tidak boleh overwhelming.

# ============================================================

TYPOGRAPHY

Gunakan hierarchy yang jelas.

H1:
strong institutional headline.

H2:
section title.

H3:
sub-content.

Body:
mudah dibaca.

Batasi paragraph sekitar:
60–75 karakter per baris.

Gunakan:
max-w-[65ch]
atau ukuran serupa.

Jangan membuat:
text-[8px]
text-[9px]

untuk informasi penting.

Body mobile minimum nyaman sekitar:
14–16px.

Metadata boleh lebih kecil.

# ============================================================

SPACING

Gunakan spacing system konsisten.

Prefer:
4
6
8
10
12
16
20
24

Jangan random:
mt-[37px]
px-[53px]
gap-[29px]

kecuali ada alasan layout yang kuat.

Section harus punya breathing room.

# ============================================================

CARDS

Jangan membuat semua hal menjadi card.

Card hanya untuk object yang memang independen:

* service
* article
* document
* FAQ grouping bila perlu

Tentang, visi, misi, text editorial:
tidak perlu semuanya dimasukkan card.

Prefer:
white space
typography
separator
grid

daripada nested cards.

# ============================================================

BORDER / SHADOW / RADIUS

Minimal.

Gunakan border tipis.

Shadow sangat ringan atau tidak ada.

Hindari:

* floating card
* glassmorphism
* huge shadow
* repeated backdrop blur
* 30px radius di semua elemen

Radius harus konsisten.

# ============================================================

ICONS

Gunakan @lucide/svelte.

Icon hanya jika membantu recognition.

Jangan icon di setiap heading.

Jangan icon dekoratif.

Ukuran konsisten.

# ============================================================

SHADCN-SVELTE

Gunakan existing shadcn components jika sesuai:

Button
Card
Badge
Separator

Boleh menambahkan komponen shadcn hanya jika benar-benar membantu UX.

Candidate yang masuk akal:

Accordion → FAQ
Input → search dokumen/berita
Select atau Tabs → filter sederhana
Breadcrumb → nested pages

JANGAN install banyak komponen sekaligus.

Sebelum install:
cek apakah component sudah ada.

Jika perlu install:
gunakan command pendek.

Contoh:
pnpm dlx shadcn-svelte@latest add accordion

Jangan install UI framework lain jika shadcn/Bits UI sudah cukup.

# ============================================================

MOBILE FIRST

DESAIN MOBILE DULU.

Target:
320px+
375px
390px
430px

Lalu:
tablet
desktop

Mobile:

* satu column utama
* horizontal overflow hanya jika benar-benar membantu
* tidak ada overlap
* tidak ada fixed height berbahaya
* touch target minimal ±44px
* button mudah ditekan
* text readable
* jangan mengandalkan hover
* jangan hidden content penting
* jangan desktop grid yang hanya diperkecil

Use:

min-w-0
overflow-safe
flex-wrap
responsive grid

secara benar.

# ============================================================

DESKTOP

Gunakan editorial asymmetric grids.

Prefer:
5fr / 8fr
3fr / 5fr
4fr / 6fr

Jangan semuanya:
grid-cols-3 equal cards.

Gunakan hierarchy visual lebih kuat daripada symmetry sempurna.

# ============================================================

/profil

Tujuan:
memahami Balmon sebagai institusi.

Sections:

#tentang
#visi-misi
#tugas-fungsi
#struktur-organisasi

Design direction:

Page header editorial.

Tentang:
golden-ratio split.
Left = label/context.
Right = narrative.

Visi & Misi:
Visi sebagai statement besar.
Misi sebagai ordered editorial list.
Hindari banyak card.

Tugas & Fungsi:
gunakan structured grid/list.
Boleh menggunakan subtle numbered system.

Struktur Organisasi:
buat hierarchy mudah dipahami.
Jangan membuat diagram terlalu kompleks untuk mobile.

Gunakan scroll-margin untuk anchor agar sticky navbar tidak menutup heading.

# ============================================================

/layanan

Tujuan:
user menemukan layanan dengan cepat.

Prioritas:
scanability.

Page intro
→ service overview
→ service details
→ FAQ
→ complaint CTA

Service cards:
tidak terlalu tinggi.
Judul + summary + clear action.

Jangan semua informasi persyaratan langsung dibuka.

Gunakan progressive disclosure jika content panjang.

#pengukuran
#konsultasi
#sertifikasi
#faq

Pastikan anchor bekerja.

# ============================================================

/layanan/pengaduan-gangguan

Ini ACTION PAGE.

Prioritas tertinggi:
task completion.

Visual hierarchy:

1. Apa yang terjadi?
2. Apa yang harus disiapkan?
3. Bagaimana melapor?
4. Kanal pengaduan.
5. What happens next.

Gunakan red #9B0010 hanya pada primary complaint action/warning.

Jangan membuat seluruh page merah.

Steps harus mudah discan.

Jika form belum terkoneksi backend:
jangan fake success.

# ============================================================

/informasi-publik

Ini DOCUMENT DISCOVERY PAGE.

Prioritaskan:

Search
Category
Results

Query existing:
?kategori=regulasi
?kategori=sop
?kategori=laporan

Category control harus:

* clearly selected
* keyboard accessible
* shareable URL

Document item harus menampilkan metadata penting saja:

title
category
year
file/action

Jangan membuat card berukuran besar untuk dokumen sederhana.

Desktop bisa gunakan clean list/table hybrid.
Mobile gunakan stacked row/card minimal.

# ============================================================

/informasi-publik/ppid

Government information page.

Harus terasa:
serius
jelas
formal
tidak intimidating.

Hierarchy:

PPID intro
→ layanan informasi
→ prosedur
→ requirement
→ contact/action

Gunakan numbered steps untuk process.

# ============================================================

/publikasi

Hub page.

Bukan duplicate `/berita`.

Tampilkan:

Featured/latest news
Berita & kegiatan entry
Edukasi entry

Gunakan editorial layout.

Satu featured story bisa lebih besar.
Artikel lain lebih kecil.

# ============================================================

/publikasi/berita

News archive.

Prioritaskan:
scanability + reading discovery.

Article structure:

image
category/date
title
excerpt

Jangan taruh terlalu banyak badges.

Desktop:
editorial grid / list.

Mobile:
single-column.

Jika jumlah berita sedikit:
jangan membuat pagination/filter kompleks.

# ============================================================

/publikasi/berita/[slug]

ARTICLE READER.

Prioritas:
readability.

Article max width:
~65–72ch.

Image boleh lebih lebar daripada body.

Hierarchy:

breadcrumb/back
category/date
H1
lead/excerpt
hero image
article content

Jangan:

* sidebar berat
* ads
* unrelated cards
* floating share toolbar

Back to news di akhir.

# ============================================================

/edukasi

Tujuan:
masyarakat awam memahami spektrum.

Gunakan bahasa visual informatif.

Topik harus mudah dipindai.

Prefer:
numbering
simple diagram-like layout
short explanations

Jangan membuat tampilan seperti blog generic.

# ============================================================

/kontak

Task page.

Prioritas informasi:

1. lokasi
2. directions/map
3. telephone
4. email
5. service hours

Mobile:
map/location context lebih awal.

Actions harus langsung:

tel:
mailto:
maps direction

Jangan membuat data kontak hanya plain text jika bisa actionable.

# ============================================================

NAVIGATION UX

Jangan redesign besar Navbar/MobileNav.

Pastikan current page state jelas.

Profil aktif untuk /profil*

Layanan aktif untuk /layanan*

Informasi Publik aktif untuk /informasi-publik*

Publikasi aktif untuk:
/publikasi*
/edukasi

Kontak aktif untuk /kontak

Mega menu desktop tetap ringan.

Mobile menu:
accordion/collapsible jelas.

Pengaduan tetap sebagai priority CTA.

# ============================================================

ANCHOR UX

Untuk:

/profil#tentang
/profil#visi-misi
/profil#tugas-fungsi
/profil#struktur-organisasi

/layanan#pengukuran
/layanan#konsultasi
/layanan#sertifikasi
/layanan#faq

Pastikan section menggunakan:

scroll-mt-…

agar tidak tertutup navbar sticky.

# ============================================================

INTERACTION

Interaction harus subtle.

Hover:
background
border
text
arrow movement kecil

Animation:
150–250ms.

Prefer:
opacity
transform

Hindari:
transition-all

Hindari:
large scale
parallax
scroll hijacking

Scale maksimum jika memang dipakai:
~1.01

# ============================================================

SMOOTHNESS

Smooth = performance + predictable motion.

Jangan menambahkan JS untuk sesuatu yang CSS bisa lakukan.

Tidak perlu animasi reveal pada setiap object.

Existing reveal/stagger boleh digunakan secara hemat.

Jika animation tidak menambah comprehension:
jangan pakai.

Respect prefers-reduced-motion.

# ============================================================

PERFORMANCE

Performance adalah bagian dari UX.

Rules:

* no new heavy JS dependency
* no GSAP
* no unnecessary carousel
* no eager iframe
* no huge images
* lazy load below-fold image
* decoding=“async”
* LCP image jangan lazy
* avoid excessive blur
* avoid nested shadows
* avoid excessive DOM wrappers
* avoid hydration jika tidak perlu
* native CSS > JS interaction bila memungkinkan

Do not regress homepage Lighthouse.

Current expectation:
desktop near-perfect.
mobile must remain performant.

# ============================================================

CODE STYLE

PENTING:
Saya tidak mau code terlalu panjang ke bawah.

Tulis code compact tetapi tetap readable.

Prefer:

...

Jangan memecah satu tag menjadi 10–15 baris jika props sedikit.

Contoh prefer:

Lihat Layanan

daripada setiap prop satu baris.

Imports kelompokkan secara rapi tetapi singkat.

Jangan membuat comment panjang.

Comment hanya bila logic tidak obvious.

Jangan membuat component file hanya untuk 5 baris markup.

Target:
mudah dibaca SOLO DEVELOPER.

# ============================================================

NO OVERENGINEERING

Jangan membuat:

PageLayout.svelte
PageContainer.svelte
PageSection.svelte
PageSectionInner.svelte
GenericCard.svelte
UniversalCard.svelte

hanya demi abstraction.

Rule:

Jika UI hanya digunakan 1 kali:
keep local.

Jika pattern benar-benar digunakan 3+ halaman dan identik:
baru pertimbangkan shared component.

# ============================================================

ACCESSIBILITY

Target Lighthouse accessibility 100 jika realistis.

Wajib:

* one H1
* correct heading order
* semantic nav/main/section/article
* aria-label jika perlu
* current navigation state
* visible focus
* keyboard navigation
* adequate contrast
* alt image
* decorative alt=""
* button bukan div clickable
* link bukan div clickable
* 44px touch target
* reduced motion

# ============================================================

SEO

Pertahankan/improve:

unique title
meta description
semantic heading
article metadata
descriptive link text

Jangan keyword stuffing.

# ============================================================

ANTI AI-SLOP

DILARANG:

* gradient blobs
* random glowing orb
* decorative abstract circles
* floating pills everywhere
* meaningless badges
* excessive emojis
* huge generic hero
* endless rounded cards
* random icons
* repeated “innovation” visual
* excessive gradient text
* excessive border radius
* fake statistics
* stock SaaS layout
* decorative glassmorphism

Gunakan:
content
typography
spacing
grid
hierarchy
photography/data visualization yang memang relevan.

# ============================================================

VISUAL CONTINUITY

Internal pages harus terasa sebagai kelanjutan homepage.

Inspect existing:

src/routes/(beranda)/
src/routes/_shell/
src/app.css

Reuse:
max width
spacing rhythm
font
color
button feeling
border
responsive strategy

Jangan menciptakan design system kedua.

# ============================================================

SHADCN POLICY

Audit existing component terlebih dahulu.

Existing kemungkinan:
badge
button
card
separator

Gunakan ini jika cocok.

Jika butuh tambahan:
pilih paling minimal.

Contoh:
accordion untuk FAQ.

Jangan otomatis install:
dialog
drawer
tabs
popover
command
carousel
tooltip

kecuali ada kebutuhan nyata.

# ============================================================

QUALITY CHECK PER PAGE

Untuk setiap page cek:

* purpose jelas?
* H1 jelas?
* hierarchy jelas?
* CTA jelas?
* readable?
* mobile nyaman?
* desktop tidak terlalu kosong?
* tidak terlalu ramai?
* contrast AA?
* keyboard usable?
* link jelas?
* tidak ada dead end?
* tidak ada content duplication?
* tidak ada unnecessary JS?
* tidak ada layout shift?
* visual selaras homepage?

# ============================================================

IMPLEMENTATION STRATEGY

Kerjakan secara bertahap:

1. Inspect current code.
2. Tentukan visual tokens dari homepage.
3. Improve /profil.
4. Improve /layanan.
5. Improve pengaduan.
6. Improve informasi publik.
7. Improve PPID.
8. Improve publikasi.
9. Improve berita listing.
10. Improve article reader.
11. Improve edukasi.
12. Improve kontak.
13. Audit Navbar active states.
14. Mobile QA.
15. Accessibility QA.
16. Performance QA.

Jangan redesign homepage.

# ============================================================

VALIDATION

Setelah selesai:

pnpm exec svelte-kit sync
pnpm check
pnpm build

Semua harus PASS.

Lalu inspect git diff.

Pastikan tidak ada:

* unrelated rewrite
* massive architecture change
* duplicate data
* new dependency tanpa alasan
* accidental homepage redesign

# ============================================================

COMMAND POLICY

Gunakan command pendek.

Contoh:

pnpm check
pnpm build

Jika perlu shadcn:

pnpm dlx shadcn-svelte@latest add accordion

Hindari shell script panjang jika command sederhana cukup.

# ============================================================

FINAL REPORT

Report singkat saja:

UI_UX_STATUS =
PASS / NEEDS_WORK

MOBILE_FIRST =
PASS / FAIL

ACCESSIBILITY =
PASS / NEEDS_WORK

PERFORMANCE =
PASS / NEEDS_WORK

DESIGN_CONSISTENCY =
PASS / NEEDS_WORK

OVERENGINEERING =
NONE / FOUND

Kemudian list singkat:

* files modified
* component added
* dependency added jika ada
* pnpm check result
* pnpm build result

STOP setelah implementasi dan validation.
