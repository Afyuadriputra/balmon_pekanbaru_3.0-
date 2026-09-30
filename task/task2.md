Refactor seluruh homepage SvelteKit ini agar SEMUA content/data hardcoded pada section 02 sampai 07 dipindahkan ke static data masing-masing section.

Pola 01-intro sudah selesai dan HARUS dijadikan referensi arsitektur.

Current structure:

src/routes/(beranda)/
├── +page.svelte
├── +page.ts
├── data/
│ ├── 01-intro.ts
│ ├── 02-role.ts
│ ├── 03-services.ts
│ ├── 04-coverage.ts
│ ├── 05-performance.ts
│ ├── 06-updates.ts
│ └── 07-connect.ts
└── sections/
├── 01-intro/
│ ├── Hero.svelte
│ ├── QuickAccess.svelte
│ └── Screen.svelte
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

GOAL

Gunakan pola data flow:

data/XX-section.ts
↓
+page.ts
↓
+page.svelte
↓
XX-section/Screen.svelte
↓
child components

Jangan import static data langsung dari child component.

==================================================

1. INSPECT FIRST
   ==================================================

Sebelum mengubah apa pun:

- baca seluruh file section 02 sampai 07
- identifikasi semua data/content hardcoded
- identifikasi arrays, cards, stats, labels, links, CTA, copy, metadata, address, phone, email, news mock data, organization data, functions, services, spectrum data, public information data
- identifikasi icon Lucide yang digunakan
- identifikasi asset image yang digunakan
- jangan mengubah desain atau copy

Pindahkan DATA, bukan presentation logic.

================================================== 2. STATIC FILE CONVENTION
=========================

Setiap static file harus memiliki SATU root object utama.

02-role.ts:

export const role = {
about: { ... },
functions: [ ... ]
} as const;

export type RoleData = typeof role;

03-services.ts:

export const services = {
services: [ ... ],
complaint: { ... }
} as const;

export type ServicesData = typeof services;

04-coverage.ts:

export const coverage = {
workRegion: { ... },
spectrumContext: { ... }
} as const;

export type CoverageData = typeof coverage;

05-performance.ts:

export const performance = {
statistics: { ... },
publicInformation: { ... }
} as const;

export type PerformanceData = typeof performance;

06-updates.ts:

export const updates = {
organization: { ... },
news: { ... }
} as const;

export type UpdatesData = typeof updates;

07-connect.ts:

export const connect = {
education: { ... },
contact: { ... },
finalCTA: { ... }
} as const;

export type ConnectData = typeof connect;

Field names boleh disesuaikan dengan source aktual jika struktur existing membutuhkan bentuk berbeda.

JANGAN mengarang content baru.

Gunakan content existing yang saat ini hardcoded di masing-masing component.

================================================== 3. ICON RULE
============

Jangan menyimpan Svelte component dalam static data.

SALAH:

icon: RadioTower

BENAR:

icon: 'radio-tower'

Lalu mapping dilakukan di component:

const icons = {
'radio-tower': RadioTower,
waves: Waves,
...
} as const;

{@const Icon = icons[item.icon]}

Static data harus tetap pure data dan serializable.

================================================== 4. ASSET RULE
=============

Image import yang merupakan presentation asset boleh tetap berada di component jika hanya digunakan untuk rendering.

Contoh:

import functionImage from './asset/fungsi.png';

Jangan memaksa image component/module masuk static data kalau tidak diperlukan.

Tetapi:

- alt text
- caption
- title
- descriptive copy

harus masuk static file section terkait.

================================================== 5. SECTION 02 ROLE
==================

Inspect:

About.svelte
Functions.svelte
Screen.svelte

Pindahkan semua hardcoded content ke:

data/02-role.ts

Expected conceptual shape:

export const role = {
about: {
eyebrow: ...,
title: ...,
description: ...,
...
},

    functions: {
        eyebrow: ...,
        title: ...,
        description: ...,
        items: [...]
    }

} as const;

export type RoleData = typeof role;

Screen.svelte menerima:

let { data }: { data: RoleData } = $props();

Kemudian:

<About data={data.about} />
<Functions data={data.functions} />

About.svelte dan Functions.svelte tidak boleh lagi memiliki content arrays/copy hardcoded.

================================================== 6. SECTION 03 SERVICES
======================

Inspect:

Services.svelte
Complaint.svelte
Screen.svelte

Pindahkan content ke:

data/03-services.ts

Conceptual:

export const services = {
services: {
eyebrow: ...,
title: ...,
description: ...,
items: [...]
},

    complaint: {
        eyebrow: ...,
        title: ...,
        description: ...,
        href: ...,
        ...
    }

} as const;

export type ServicesData = typeof services;

Screen:

<Services data={data.services} />
<Complaint data={data.complaint} />

Pertahankan CTA pengaduan sebagai priority/danger state sesuai UI existing.

================================================== 7. SECTION 04 COVERAGE
======================

Inspect WorkRegion.svelte.

Pindahkan seluruh content/data ke:

data/04-coverage.ts

Termasuk jika ada:

- section heading
- province/city/regency data
- 9 Kabupaten
- 2 Kota
- 12 Titik Monitor
- spectrum labels
- monitoring context
- cards
- frequency-related descriptive copy

Jangan mengarang angka baru.

Gunakan angka existing source.

Conceptual:

export const coverage = {
workRegion: {
...
},
spectrumContext: {
...
}
} as const;

export type CoverageData = typeof coverage;

Screen menerima CoverageData dan meneruskannya ke WorkRegion.

Jika WorkRegion.svelte menampilkan dua bagian sekaligus, boleh menerima seluruh:

<WorkRegion data={data} />

jika itu paling sederhana.

================================================== 8. SECTION 05 PERFORMANCE
=========================

Inspect:

Statistics.svelte
PublicInformation.svelte
Screen.svelte

Pindahkan static/mock/fallback data ke:

data/05-performance.ts

Conceptual:

export const performance = {
statistics: {
eyebrow: ...,
title: ...,
metrics: [...],
...
},

    publicInformation: {
        eyebrow: ...,
        title: ...,
        items: [...]
    }

} as const;

export type PerformanceData = typeof performance;

IMPORTANT:

Section ini kemungkinan akan menjadi API-driven nanti.

Jangan membuat API sekarang.

Static data saat ini tetap dipakai sebagai source.

Strukturnya harus dibuat agar nanti:

performance.statistics

dapat diganti oleh backend tanpa merombak Statistics.svelte.

Jangan mengubah nilai placeholder seperti "—" menjadi angka palsu.

================================================== 9. SECTION 06 UPDATES
=====================

Inspect:

Organization.svelte
News.svelte
Screen.svelte

Pindahkan:

- organization content
- news mock/static data
- headings
- descriptions
- article title
- date
- excerpt
- href
- image metadata jika ada

ke:

data/06-updates.ts

Conceptual:

export const updates = {
organization: {
...
},

    news: {
        eyebrow: ...,
        title: ...,
        items: [...]
    }

} as const;

export type UpdatesData = typeof updates;

News.svelte nantinya harus hanya render:

data.items

Tidak boleh memiliki array news hardcoded lagi.

Section News nantinya akan menggunakan API, tetapi JANGAN implement API sekarang.

================================================== 10. SECTION 07 CONNECT
======================

Inspect:

Education.svelte
Contact.svelte
FinalCTA.svelte
Screen.svelte

Pindahkan seluruh content ke:

data/07-connect.ts

Termasuk:

- education links/actions
- address
- phone
- email
- Instagram
- operating hours
- Google Maps coordinates / URLs jika sekarang hardcoded
- CTA text
- CTA href
- headings
- labels

Conceptual:

export const connect = {
education: {
...
},

    contact: {
        ...
    },

    finalCTA: {
        ...
    }

} as const;

export type ConnectData = typeof connect;

Jika FinalCTA tidak sedang digunakan di Screen existing, jangan paksa menampilkannya.
Cukup pindahkan datanya jika component masih merupakan bagian project.

================================================== 11. UPDATE +page.ts
===================

Setelah semua static selesai, +page.ts harus menjadi orchestrator.

Target:

import type { PageLoad } from './$types';

import {
hero,
homeMeta,
quickAccess
} from './data/01-intro';

import { role } from './data/02-role';
import { services } from './data/03-services';
import { coverage } from './data/04-coverage';
import { performance } from './data/05-performance';
import { updates } from './data/06-updates';
import { connect } from './data/07-connect';

export const prerender = true;

export const load: PageLoad = () => {
return {
meta: homeMeta,

        intro: {
            hero,
            quickAccess
        },

        role,
        services,
        coverage,
        performance,
        updates,
        connect
    };

};

Jika current +page.ts memiliki logic penting lain, pertahankan.

================================================== 12. UPDATE +page.svelte
=======================

Target:

<IntroScreen data={data.intro} />
<RoleScreen data={data.role} />
<ServicesScreen data={data.services} />
<CoverageScreen data={data.coverage} />
<PerformanceScreen data={data.performance} />
<UpdatesScreen data={data.updates} />
<ConnectScreen data={data.connect} />

Jangan mengubah layout/order section.

================================================== 13. SCREEN COMPONENT CONTRACT
=============================

Setiap Screen.svelte harus mengimport type dari static file masing-masing.

Contoh:

import type { RoleData } from '../../data/02-role';

let { data }: { data: RoleData } = $props();

Screen hanya composition.

Jangan duplicate interface secara manual jika bisa menggunakan:

export type RoleData = typeof role;

Pattern yang sama untuk semua section.

================================================== 14. CHILD COMPONENT CONTRACT
============================

Gunakan indexed access type supaya tidak duplicate type.

Contoh About.svelte:

import type { RoleData } from '../../data/02-role';

let {
data
}: {
data: RoleData['about'];
} = $props();

Functions.svelte:

let {
data
}: {
data: RoleData['functions'];
} = $props();

Pattern sama untuk seluruh child component.

Jangan membuat type baru yang menduplikasi schema static.

================================================== 15. DO NOT CHANGE UI
====================

CRITICAL:

Tidak boleh mengubah:

- class Tailwind
- layout
- spacing
- colors
- typography
- breakpoint
- animation
- hover
- responsive behavior
- accessibility behavior
- IDs section
- existing href kecuali data dipindahkan persis
- copywriting
- visual hierarchy

Task ini hanya DATA ARCHITECTURE REFACTOR.

Visual output sebelum dan sesudah harus effectively identical.

================================================== 16. REMOVE HARDCODED CONTENT
============================

Setelah migration:

Cari seluruh section:

src/routes/(beranda)/sections/

Pastikan content business/editorial tidak lagi hardcoded jika seharusnya merupakan data.

Yang boleh tetap hardcoded di UI:

- CSS classes
- aria role generic
- implementation constants
- icon mapping
- structural markup
- width/height technical values
- purely decorative attributes

Yang harus dipindahkan:

- title
- subtitle
- descriptions
- card content
- labels
- links
- CTA
- stats
- dates
- phone/email/address
- article data
- service data
- organization copy
- spectrum copy

================================================== 17. VALIDATE
============

Setelah selesai jalankan:

pnpm exec svelte-kit sync
pnpm check
pnpm build

Harus PASS.

Jangan hentikan task jika masih ada:

- TS2322
- property does not exist
- readonly assignment issue
- never type
- missing prop
- Svelte warning

Perbaiki sampai clean.

================================================== 18. REPORT
==========

Berikan report ringkas:

STATIC DATA
01-intro.ts → existing
02-role.ts → migrated
03-services.ts → migrated
04-coverage.ts → migrated
05-performance.ts → migrated
06-updates.ts → migrated
07-connect.ts → migrated

COMPONENTS UPDATED
list files

DATA FLOW
+page.ts → +page.svelte → Screen → children

VALIDATION
svelte-kit sync: PASS/FAIL
pnpm check: PASS/FAIL
pnpm build: PASS/FAIL

Jangan membuat redesign.
Implementasikan langsung.
