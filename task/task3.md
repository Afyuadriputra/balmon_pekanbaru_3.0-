Lakukan refactor minimal pada homepage SvelteKit ini agar seluruh component UI kompatibel dengan static data terbaru.

PENTING:

- JANGAN redesign.
- JANGAN ubah layout.
- JANGAN ubah spacing.
- JANGAN ubah warna.
- JANGAN ubah typography.
- JANGAN ubah breakpoint.
- JANGAN ubah animation/hover.
- JANGAN ubah responsive behavior.
- JANGAN ubah struktur section.
- JANGAN ubah copywriting kecuali field lama memang sudah diganti oleh static data baru.
- JANGAN melakukan refactor besar di luar kebutuhan task.
- Fokus HANYA pada penyesuaian contract static data → component UI.

==================================================
CONTEXT
=======

Static data homepage sekarang berada di:

src/routes/(beranda)/data/
├── 01-intro.ts
├── 02-role.ts
├── 03-services.ts
├── 04-coverage.ts
├── 05-performance.ts
├── 06-updates.ts
└── 07-connect.ts

Components:

src/routes/(beranda)/sections/
├── 01-intro/
├── 02-role/
│ ├── About.svelte
│ ├── Functions.svelte
│ └── Screen.svelte
├── 03-services/
│ ├── Complaint.svelte
│ ├── Services.svelte
│ └── Screen.svelte
├── 04-coverage/
│ ├── WorkRegion.svelte
│ └── Screen.svelte
├── 05-performance/
│ ├── Statistics.svelte
│ ├── PublicInformation.svelte
│ └── Screen.svelte
├── 06-updates/
│ ├── News.svelte
│ ├── Organization.svelte
│ └── Screen.svelte
└── 07-connect/
├── Education.svelte
├── Contact.svelte
├── FinalCTA.svelte
└── Screen.svelte

Beberapa static data image sebelumnya menggunakan field:

imagePlaceholder
ratio

dan sekarang sudah berubah menjadi bentuk seperti:

image: {
src: 'https://...',
alt: '...'
}

Beberapa component masih memakai field lama seperti:

data.imagePlaceholder
item.imagePlaceholder

sehingga sekarang muncul TypeScript error seperti:

Property 'imagePlaceholder' does not exist ...

==================================================
TASK
====

1. INSPECT semua file static data 01-07.
2. INSPECT semua component section 01-07.
3. Cocokkan property yang dipakai component dengan bentuk static data terbaru.
4. Perbaiki HANYA mismatch tersebut.
5. Jangan mengubah visual output kecuali mengganti placeholder image dengan image sebenarnya dari static data.

==================================================
IMAGE MIGRATION RULE
====================

Jika static data sekarang memiliki:

image: {
src: string,
alt: string
}

maka component harus render:

<img
    src={data.image.src}
    alt={data.image.alt}
    loading="lazy"
    decoding="async"
    class="..."
/>

Gunakan class visual EXISTING.

Jangan membuat class baru jika tidak diperlukan.

Jika parent container saat ini sudah seperti:

<div class="relative aspect-[4/3] overflow-hidden ...">
