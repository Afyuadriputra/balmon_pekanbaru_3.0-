# Task 13 — Audit konten canonical

Tanggal audit: 2026-10-14. Audit membaca 22 JSON dalam delapan domain. Tidak ada canonical JSON yang diedit oleh audit ini. Semua ukuran teks menggunakan Unicode code point (Python `len`), termasuk whitespace; p95 memakai nearest rank. Path `[]` menggabungkan semua elemen pada tingkat array yang sama. `n` adalah jumlah observasi, bukan jumlah field wajib. Properti objek dan array turut diinventarisasi agar tidak ada struktur yang terlewat.

Inventaris berisi **315 path field/struktur per file**, termasuk root `$`. Required/optional ditentukan schema, bukan disimpulkan dari frekuensi existing. Statistik ini merupakan evidence sumber, bukan klaim validasi schema atau kelulusan browser.

## Pemetaan dan integritas awal

Schema berada di `src/lib/contracts/schemas/`; JSON modular memakai `#/properties/<key>`, kecuali contacts yang memakai schema root. Domain underscore dipetakan ke nama schema dengan hyphen.

| JSON relatif terhadap src/lib/data | Schema / subschema | SHA-256 awal |
| --- | --- | --- |
| `contacts/office.json` | `contacts.schema.json` / `$` | `2f17c8b42b34f507efa2d0b8b16d273c0152e9f88261a368ee70c4367a8425ba` |
| `coverage/districts.json` | `coverage.schema.json` / `districts` | `8081941d1b0bbbdc9c4687506997b167baf458abccc6b3818ed93830bbc19a25` |
| `coverage/spectrum-applications.json` | `coverage.schema.json` / `spectrumApplications` | `fd163e9ccd688cb24708a91447011388a49c2727a7db03d74b8ffe941c3c3b17` |
| `coverage/summary.json` | `coverage.schema.json` / `summary` | `c06ab18e0dcba0787ff34f555846a18280ee91226fab9489f6331437d6cdd2b0` |
| `institution/functions.json` | `institution.schema.json` / `functions` | `2abb87f454f812cafb39206a13739eceb5508aa3dad9d2e0da0dfc15c6f39d09` |
| `institution/legal-bases.json` | `institution.schema.json` / `legalBases` | `bbcbb28cd8a689dd9b062bd4a6b82d25ec85dc9e0e3946291610eb9451896f22` |
| `institution/organization.json` | `institution.schema.json` / `organization` | `3030b6837cf6f5c555e583f57ac45e0af0b7952e2555a5ef34dbc43651cd671c` |
| `institution/profile.json` | `institution.schema.json` / `profile` | `1ecaf410dba8ce17b935fd8fdca7342418d836797d4b090228474e7a19d3cfb9` |
| `performance/distribution-2025.json` | `performance.schema.json` / `distribution` | `732e416f94e6e3fbac7ea7cd1c46aa23741f068304e2f90eddfe618cd4fbad41` |
| `performance/metrics-2025.json` | `performance.schema.json` / `metrics` | `e32dcc18708073391f2d07f2694cbeec84b1fe06a9bbafa444c8ecd4d2e2de08` |
| `performance/reports.json` | `performance.schema.json` / `reports (missing at baseline)` | `c46733edc8d69c7ed4b185d102c83dbe663d37558ae8789e132b64d99878ff84` |
| `public_information/documents.json` | `public-information.schema.json` / `documents` | `1b065cf549585a02a5777a91ef63f88b3c8f875e07e9e68bf2b9ac85aa52423c` |
| `public_information/ppid.json` | `public-information.schema.json` / `ppid` | `6af63fded1611f267e5b541fc8972275d22540a0a3f043c9fcd04f47b74aa767` |
| `publications/articles.json` | `publications.schema.json` / `articles` | `3c3fd287b3d920cc7d36acdc8973bb696877299956686a97d9e929fa3f58370d` |
| `publications/education.json` | `publications.schema.json` / `education` | `ae74de92a58f8459e764d9a213604d0658d6c44af87fd6513594d68f3043d3dd` |
| `publications/featured-video.json` | `publications.schema.json` / `featuredVideo` | `3b29513af5ed83fc0406c6152c88d2c92f4533dcaf5ebf442e27cc66e67abf9c` |
| `services/catalog.json` | `services.schema.json` / `catalog` | `8abafc15068b3b0b2a1cacae6b8f9001f6cbb49fe433c4dab288dd847d9f02bf` |
| `services/complaint.json` | `services.schema.json` / `complaint` | `ab27244a7b19865c2a41e11f300c4ba1b86f41a657cb8d02a33ababa57cd5ae1` |
| `services/faqs.json` | `services.schema.json` / `faqs` | `f38ac9bdac420cd41d456d737b1046af56d6f54a64cc09f2cc86fb01ce32c925` |
| `services/portals.json` | `services.schema.json` / `portals` | `926dd0b65c151ab2209e057034eb2762803eb63f4f4451a37e529d6f4661288e` |
| `site_content/hero.json` | `site-content.schema.json` / `hero` | `bcfb068eed44975da0511d4452f5c9b1fa818fb7fe422218c8b57d3c15c30e54` |
| `site_content/homepage.json` | `site-content.schema.json` / `homepage` | `54aaa70cc8576b47cde76f2e52d0aa2bd142c1358f0fe0a3107be8c4110e0389` |

**Temuan struktur:** `performance/reports.json` belum memiliki subschema pada baseline (`performance.schema.json` hanya version, metrics, distribution). Tambahkan subschema reports secara kompatibel; jangan validasi array reports terhadap wrapper performance. `institution/organization.json` adalah objek leaders dan harus divalidasi sebelum repository mengambil `.leaders`.

## Klasifikasi dan ownership

| Kode | Aturan | Severity, dasar, exemption |
| --- | --- | --- |
| H | Schema shape/type, required, enum; format ID/slug, tanggal, URL yang aman; integer dan rentang numerik yang memiliki arti domain | Error; sumber schema. Tidak ada generic maxLength. Keunikan identitas dan integritas referensi diperiksa terpisah pada koleksi/domain yang tepat. |
| S | Kandidat budget editorial: judul berita 140, excerpt 240, ringkasan edukasi 240, ringkasan layanan 200, deskripsi dokumen 300, hero title 90, hero description 220, CTA label 35 code point | Warning saja; nilai kandidat berasal Task 13 dan perlu dicocokkan dengan evidence UI. Jangan jadikan maxLength atau truncate canonical. |
| P | Wrapping token, min-width, ukuran fleksibel, media responsif, preview/detail, empty state, display limit | UI saja; tidak membatasi isi atau total records. Browser evidence diperlukan sebelum mengklaim aman. |
| E | Nama/posisi resmi, alamat, judul dokumen/regulasi, dasar hukum, isi berita/artikel, informasi layanan wajib | Bebas batas editorial generik; tetap tunduk pada struktur dan keamanan teknis. Teks lengkap harus tetap dapat diakses. |

Kode pada inventaris memberi ownership yang berlaku: seluruh path H untuk struktur; string konten diberi P; E hanya untuk sumber resmi dan S hanya pada path budget konkret. P tidak berarti overflow telah terbukti. Angka, boolean, null, ID, slug, URL, tanggal, asset key dan konfigurasi teknis tidak mempunyai budget editorial.

## Consumer dan risiko yang ditemukan melalui source inspection

- **contacts**: `src/routes/kontak/+page.ts; src/routes/(beranda)/+page.ts; src/routes/layanan/pengaduan-gangguan/+page.ts`. Repository: `src/lib/repositories/static/contacts.repository.ts`; mapper: `src/lib/mappers/contacts.mapper.ts`.
- **coverage**: `src/routes/profil/+page.ts; src/routes/(beranda)/data/04-coverage.ts`. Repository: `src/lib/repositories/static/coverage.repository.ts`; mapper: `src/lib/mappers/coverage.mapper.ts`.
- **institution**: `src/routes/profil/+page.ts; src/routes/(beranda)/data/02-role.ts; src/routes/(beranda)/data/06-updates.ts`. Repository: `src/lib/repositories/static/institution.repository.ts`; mapper: `src/lib/mappers/institution.mapper.ts`.
- **performance**: `src/routes/(beranda)/data/05-performance.ts`. Repository: `src/lib/repositories/static/performance.repository.ts`; mapper: `src/lib/mappers/performance.mapper.ts`.
- **public_information**: `src/routes/informasi-publik/+page.ts; src/routes/informasi-publik/ppid/+page.ts; src/routes/profil/+page.ts`. Repository: `src/lib/repositories/static/public-information.repository.ts`; mapper: `src/lib/mappers/public-information.mapper.ts`.
- **publications**: `src/routes/publikasi/+page.ts; src/routes/publikasi/berita/+page.ts; src/routes/publikasi/berita/[slug]/+page.ts; src/routes/edukasi/+page.ts; src/routes/(beranda)/+page.ts`. Repository: `src/lib/repositories/static/publications.repository.ts`; mapper: `src/lib/mappers/publications.mapper.ts`.
- **services**: `src/routes/layanan/+page.ts; src/routes/layanan/pengaduan-gangguan/+page.ts; src/routes/(beranda)/data/03-services.ts`. Repository: `src/lib/repositories/static/services.repository.ts`; mapper: `src/lib/mappers/services.mapper.ts`.
- **site_content**: `src/routes/(beranda)/+page.ts`. Repository: `src/lib/repositories/static/site-content.repository.ts`; mapper: `src/lib/mappers/site-content.mapper.ts`.

Reports belum memiliki method reader atau consumer UI aktif; tetap wajib mendapat validasi build. Data homepage juga memuat editorial yang tidak seluruhnya menjadi konten dinamis halaman. Consumer adalah rantai domain, bukan klaim bahwa setiap field dirender.

Evidence risiko source: `QuickAccess.svelte` memakai clamp label/deskripsi; `NewsCard.svelte` memakai clamp judul serta mempunyai detail berita; `FinalCTA.svelte` dan `Hero.svelte` memakai truncate pada teks; `Contact.svelte` clamp informasi kontak; `MegaMenu.svelte` truncate label navigasi. Audit browser perlu membuktikan akses teks penuh pada kasus yang dipotong. `SpectrumCard.svelte` memakai object-cover pada media spektrum, sehingga infografis perlu diperiksa untuk kehilangan informasi. `RiauMap.svelte` mempunyai min-width 620px yang harus ditampung scroll region, bukan memicu overflow dokumen. `+layout.svelte` sudah memakai overflow-x-clip: ukuran dokumen saja tidak cukup membuktikan tidak ada clipping.

Mapper performance memiliki `.slice(0, 4)` sebagai display limit; ini bukan alasan membatasi koleksi canonical. Baseline static repositories mengembalikan JSON melalui type assertion tanpa runtime schema check. Script baseline `scripts/data/validate.js` memeriksa parse, subset identity/reference dan parity tetapi belum schema validation.

## Inventaris setiap field

### contacts/office.json

Consumer domain: `src/routes/kontak/+page.ts; src/routes/(beranda)/+page.ts; src/routes/layanan/pengaduan-gangguan/+page.ts`.

| Path | Tipe; n | Statistik aktual | Klasifikasi |
| --- | --- | --- | --- |
| `$` | object; 1 | — | H |
| `$.$schema` | string; 1 | chars min=44, p95=44, max=44; kosong=0 | H |
| `$.officeName` | string; 1 | chars min=56, p95=56, max=56; kosong=0 | H + P + E |
| `$.parentAgency` | string; 1 | chars min=53, p95=53, max=53; kosong=0 | H + P + E |
| `$.address` | object; 1 | — | H |
| `$.address.street` | string; 1 | chars min=59, p95=59, max=59; kosong=0 | H + P + E |
| `$.address.city` | string; 1 | chars min=9, p95=9, max=9; kosong=0 | H + P + E |
| `$.address.postalCode` | string; 1 | chars min=5, p95=5, max=5; kosong=0 | H + P + E |
| `$.address.directions` | string; 1 | chars min=98, p95=98, max=98; kosong=0 | H + P + E |
| `$.phone` | object; 1 | — | H |
| `$.phone.display` | string; 1 | chars min=12, p95=12, max=12; kosong=0 | H + P |
| `$.phone.uri` | string; 1 | chars min=15, p95=15, max=15; kosong=0 | H |
| `$.whatsapp` | object; 1 | — | H |
| `$.whatsapp.display` | string; 1 | chars min=13, p95=13, max=13; kosong=0 | H + P |
| `$.whatsapp.uri` | string; 1 | chars min=85, p95=85, max=85; kosong=0 | H |
| `$.email` | object; 1 | — | H |
| `$.email.display` | string; 1 | chars min=26, p95=26, max=26; kosong=0 | H + P |
| `$.email.uri` | string; 1 | chars min=33, p95=33, max=33; kosong=0 | H |
| `$.serviceHours` | object; 1 | — | H |
| `$.serviceHours.days` | string; 1 | chars min=13, p95=13, max=13; kosong=0 | H + P |
| `$.serviceHours.time` | string; 1 | chars min=17, p95=17, max=17; kosong=0 | H + P |
| `$.serviceHours.note` | string; 1 | chars min=113, p95=113, max=113; kosong=0 | H + P |
| `$.location` | object; 1 | — | H |
| `$.location.latitude` | number; 1 | min=0.4410711688313704, max=0.4410711688313704; decimal=1 | H |
| `$.location.longitude` | number; 1 | min=101.42136007621846, max=101.42136007621846; decimal=1 | H |
| `$.location.targetUrl` | string; 1 | chars min=85, p95=85, max=85; kosong=0 | H |
| `$.location.embedUrl` | string; 1 | chars min=91, p95=91, max=91; kosong=0 | H |
| `$.socials` | object; 1 | — | H |
| `$.socials.instagram` | object; 1 | — | H |
| `$.socials.instagram.label` | string; 1 | chars min=17, p95=17, max=17; kosong=0 | H + P |
| `$.socials.instagram.url` | string; 1 | chars min=43, p95=43, max=43; kosong=0 | H |

### coverage/districts.json

Consumer domain: `src/routes/profil/+page.ts; src/routes/(beranda)/data/04-coverage.ts`.

| Path | Tipe; n | Statistik aktual | Klasifikasi |
| --- | --- | --- | --- |
| `$` | array; 1 | items min=12, max=12 | H |
| `$[]` | object; 12 | — | H |
| `$[].name` | string; 12 | chars min=9, p95=22, max=22; kosong=0 | H + P + E |
| `$[].type` | string; 12 | chars min=4, p95=9, max=9; kosong=0 | H |
| `$[].areaKm2` | number; 12 | min=632.26, max=13408.72; decimal=12 | H |
| `$[].population` | number; 12 | min=212000, max=1036560; decimal=0 | H |
| `$[].totalIsr` | number; 12 | min=15, max=193; decimal=0 | H |
| `$[].monitoredIsr` | number; 12 | min=14, max=191; decimal=0 | H |

### coverage/spectrum-applications.json

Consumer domain: `src/routes/profil/+page.ts; src/routes/(beranda)/data/04-coverage.ts`.

| Path | Tipe; n | Statistik aktual | Klasifikasi |
| --- | --- | --- | --- |
| `$` | array; 1 | items min=6, max=6 | H |
| `$[]` | object; 6 | — | H |
| `$[].id` | string; 6 | chars min=8, p95=17, max=17; kosong=0 | H |
| `$[].label` | string; 6 | chars min=23, p95=31, max=31; kosong=0 | H + P |
| `$[].serviceCategory` | string; 6 | chars min=20, p95=35, max=35; kosong=0 | H + P |
| `$[].frequencyBand` | string; 6 | chars min=13, p95=30, max=30; kosong=0 | H + P |
| `$[].userSector` | string; 6 | chars min=43, p95=49, max=49; kosong=0 | H + P |
| `$[].criticality` | string; 6 | chars min=6, p95=7, max=7; kosong=0 | H + P |
| `$[].description` | string; 6 | chars min=104, p95=138, max=138; kosong=0 | H + P |
| `$[].imageUrl` | string; 6 | chars min=61, p95=203, max=203; kosong=0 | H |
| `$[].imageAlt` | string; 6 | chars min=34, p95=46, max=46; kosong=0 | H + P |

### coverage/summary.json

Consumer domain: `src/routes/profil/+page.ts; src/routes/(beranda)/data/04-coverage.ts`.

| Path | Tipe; n | Statistik aktual | Klasifikasi |
| --- | --- | --- | --- |
| `$` | object; 1 | — | H |
| `$.province` | string; 1 | chars min=4, p95=4, max=4; kosong=0 | H + P |
| `$.coverageArea` | string; 1 | chars min=35, p95=35, max=35; kosong=0 | H + P |
| `$.areaKm2` | string; 1 | chars min=13, p95=13, max=13; kosong=0 | H + P |
| `$.infrastructure` | string; 1 | chars min=96, p95=96, max=96; kosong=0 | H + P |
| `$.statistics` | array; 1 | items min=4, max=4 | H |
| `$.statistics[]` | object; 4 | — | H |
| `$.statistics[].value` | string; 4 | chars min=1, p95=10, max=10; kosong=0 | H + P |
| `$.statistics[].label` | string; 4 | chars min=4, p95=18, max=18; kosong=0 | H + P |
| `$.statistics[].description` | string; 4 | chars min=43, p95=51, max=51; kosong=0 | H + P |

### institution/functions.json

Consumer domain: `src/routes/profil/+page.ts; src/routes/(beranda)/data/02-role.ts; src/routes/(beranda)/data/06-updates.ts`.

| Path | Tipe; n | Statistik aktual | Klasifikasi |
| --- | --- | --- | --- |
| `$` | array; 1 | items min=9, max=9 | H |
| `$[]` | object; 9 | — | H |
| `$[].code` | string; 9 | chars min=2, p95=2, max=2; kosong=0 | H |
| `$[].title` | string; 9 | chars min=21, p95=27, max=27; kosong=0 | H + P |
| `$[].description` | string; 9 | chars min=73, p95=93, max=93; kosong=0 | H + P |
| `$[].icon` | string; 9 | chars min=5, p95=12, max=12; kosong=0 | H |
| `$[].metric` | string; 9 | chars min=23, p95=35, max=35; kosong=0 | H + P |

### institution/legal-bases.json

Consumer domain: `src/routes/profil/+page.ts; src/routes/(beranda)/data/02-role.ts; src/routes/(beranda)/data/06-updates.ts`.

| Path | Tipe; n | Statistik aktual | Klasifikasi |
| --- | --- | --- | --- |
| `$` | array; 1 | items min=6, max=6 | H |
| `$[]` | object; 6 | — | H |
| `$[].id` | string; 6 | chars min=10, p95=16, max=16; kosong=0 | H |
| `$[].title` | string; 6 | chars min=58, p95=111, max=111; kosong=0 | H + P + E |

### institution/organization.json

Consumer domain: `src/routes/profil/+page.ts; src/routes/(beranda)/data/02-role.ts; src/routes/(beranda)/data/06-updates.ts`.

| Path | Tipe; n | Statistik aktual | Klasifikasi |
| --- | --- | --- | --- |
| `$` | object; 1 | — | H |
| `$.title` | string; 1 | chars min=30, p95=30, max=30; kosong=0 | H + P |
| `$.description` | string; 1 | chars min=137, p95=137, max=137; kosong=0 | H + P |
| `$.leaders` | array; 1 | items min=5, max=5 | H |
| `$.leaders[]` | object; 5 | — | H |
| `$.leaders[].name` | string; 5 | chars min=21, p95=26, max=26; kosong=0 | H + P + E |
| `$.leaders[].role` | string; 5 | chars min=21, p95=48, max=48; kosong=0 | H + P + E |
| `$.leaders[].grade` | string; 5 | chars min=14, p95=37, max=37; kosong=0 | H + P + E |

### institution/profile.json

Consumer domain: `src/routes/profil/+page.ts; src/routes/(beranda)/data/02-role.ts; src/routes/(beranda)/data/06-updates.ts`.

| Path | Tipe; n | Statistik aktual | Klasifikasi |
| --- | --- | --- | --- |
| `$` | object; 1 | — | H |
| `$.eyebrow` | string; 1 | chars min=21, p95=21, max=21; kosong=0 | H + P |
| `$.name` | string; 1 | chars min=56, p95=56, max=56; kosong=0 | H + P + E |
| `$.parentAgency` | string; 1 | chars min=96, p95=96, max=96; kosong=0 | H + P + E |
| `$.about` | string; 1 | chars min=432, p95=432, max=432; kosong=0 | H + P + E |
| `$.vision` | string; 1 | chars min=182, p95=182, max=182; kosong=0 | H + P + E |
| `$.missions` | array; 1 | items min=4, max=4 | H |
| `$.missions[]` | string; 4 | chars min=101, p95=140, max=140; kosong=0 | H + P + E |
| `$.quote` | object; 1 | — | H |
| `$.quote.eyebrow` | string; 1 | chars min=27, p95=27, max=27; kosong=0 | H + P + E |
| `$.quote.text` | string; 1 | chars min=74, p95=74, max=74; kosong=0 | H + P + E |
| `$.quote.accent` | string; 1 | chars min=60, p95=60, max=60; kosong=0 | H + P + E |
| `$.quote.source` | string; 1 | chars min=52, p95=52, max=52; kosong=0 | H + P + E |

### performance/distribution-2025.json

Consumer domain: `src/routes/(beranda)/data/05-performance.ts`.

| Path | Tipe; n | Statistik aktual | Klasifikasi |
| --- | --- | --- | --- |
| `$` | object; 1 | — | H |
| `$.eyebrow` | string; 1 | chars min=21, p95=21, max=21; kosong=0 | H + P |
| `$.title` | string; 1 | chars min=30, p95=30, max=30; kosong=0 | H + P |
| `$.year` | string; 1 | chars min=4, p95=4, max=4; kosong=0 | H |
| `$.totalValue` | string; 1 | chars min=3, p95=3, max=3; kosong=0 | H + P |
| `$.totalLabel` | string; 1 | chars min=12, p95=12, max=12; kosong=0 | H + P |
| `$.gradient` | string; 1 | chars min=94, p95=94, max=94; kosong=0 | H |
| `$.items` | array; 1 | items min=4, max=4 | H |
| `$.items[]` | object; 4 | — | H |
| `$.items[].label` | string; 4 | chars min=23, p95=26, max=26; kosong=0 | H + P |
| `$.items[].color` | string; 4 | chars min=7, p95=7, max=7; kosong=0 | H |
| `$.items[].count` | number; 4 | min=78, max=175; decimal=0 | H |

### performance/metrics-2025.json

Consumer domain: `src/routes/(beranda)/data/05-performance.ts`.

| Path | Tipe; n | Statistik aktual | Klasifikasi |
| --- | --- | --- | --- |
| `$` | object; 1 | — | H |
| `$.year` | number; 1 | min=2025, max=2025; decimal=0 | H |
| `$.eyebrow` | string; 1 | chars min=21, p95=21, max=21; kosong=0 | H + P |
| `$.title` | object; 1 | — | H |
| `$.title.first` | string; 1 | chars min=13, p95=13, max=13; kosong=0 | H + P |
| `$.title.second` | string; 1 | chars min=13, p95=13, max=13; kosong=0 | H + P |
| `$.description` | string; 1 | chars min=150, p95=150, max=150; kosong=0 | H + P |
| `$.documentId` | string; 1 | chars min=14, p95=14, max=14; kosong=0 | H |
| `$.metrics` | array; 1 | items min=6, max=6 | H |
| `$.metrics[]` | object; 6 | — | H |
| `$.metrics[].id` | string; 6 | chars min=3, p95=20, max=20; kosong=0 | H |
| `$.metrics[].value` | string; 6 | chars min=4, p95=11, max=11; kosong=0 | H + P |
| `$.metrics[].label` | string; 6 | chars min=25, p95=38, max=38; kosong=0 | H + P |
| `$.metrics[].caption` | string; 6 | chars min=28, p95=35, max=35; kosong=0 | H + P |
| `$.metrics[].icon` | string; 4 | chars min=11, p95=14, max=14; kosong=0 | H |
| `$.metrics[].highlight` | boolean; 1 | — | H |
| `$.chart` | object; 1 | — | H |
| `$.chart.eyebrow` | string; 1 | chars min=20, p95=20, max=20; kosong=0 | H + P |
| `$.chart.title` | string; 1 | chars min=46, p95=46, max=46; kosong=0 | H + P |
| `$.chart.year` | string; 1 | chars min=4, p95=4, max=4; kosong=0 | H |
| `$.chart.months` | array; 1 | items min=12, max=12 | H |
| `$.chart.months[]` | string; 12 | chars min=3, p95=3, max=3; kosong=0 | H + P |
| `$.chart.averageAvailability` | string; 1 | chars min=26, p95=26, max=26; kosong=0 | H + P |
| `$.chart.targetAvailability` | string; 1 | chars min=3, p95=3, max=3; kosong=0 | H + P |
| `$.chart.areaPath` | string; 1 | chars min=177, p95=177, max=177; kosong=0 | H |
| `$.chart.linePath` | string; 1 | chars min=159, p95=159, max=159; kosong=0 | H |

### performance/reports.json

Consumer domain: `src/routes/(beranda)/data/05-performance.ts`.

| Path | Tipe; n | Statistik aktual | Klasifikasi |
| --- | --- | --- | --- |
| `$` | array; 1 | items min=1, max=1 | H |
| `$[]` | object; 1 | — | H |
| `$[].id` | string; 1 | chars min=14, p95=14, max=14; kosong=0 | H |
| `$[].year` | number; 1 | min=2025, max=2025; decimal=0 | H |
| `$[].documentId` | string; 1 | chars min=14, p95=14, max=14; kosong=0 | H |
| `$[].title` | string; 1 | chars min=77, p95=77, max=77; kosong=0 | H + P + E |
| `$[].ikm` | number; 1 | min=3.92, max=3.92; decimal=1 | H |
| `$[].ipak` | number; 1 | min=3.96, max=3.96; decimal=1 | H |
| `$[].slaAvailability` | number; 1 | min=92.0, max=92.0; decimal=0 | H |
| `$[].totalOutput` | number; 1 | min=451, max=451; decimal=0 | H |

### public_information/documents.json

Consumer domain: `src/routes/informasi-publik/+page.ts; src/routes/informasi-publik/ppid/+page.ts; src/routes/profil/+page.ts`.

| Path | Tipe; n | Statistik aktual | Klasifikasi |
| --- | --- | --- | --- |
| `$` | array; 1 | items min=10, max=10 | H |
| `$[]` | object; 10 | — | H |
| `$[].id` | string; 10 | chars min=14, p95=27, max=27; kosong=0 | H |
| `$[].title` | string; 10 | chars min=22, p95=116, max=116; kosong=0 | H + P + E |
| `$[].category` | string; 10 | chars min=7, p95=8, max=8; kosong=0 | H |
| `$[].year` | string; 10 | chars min=4, p95=4, max=4; kosong=0 | H |
| `$[].description` | string; 10 | chars min=56, p95=98, max=98; kosong=0 | H + P + S 300 |
| `$[].source` | object; 10 | — | H |
| `$[].source.label` | string; 10 | chars min=15, p95=41, max=41; kosong=0 | H + P + E |
| `$[].source.publisher` | string; 10 | chars min=34, p95=56, max=56; kosong=0 | H + P + E |
| `$[].source.url` | string; 10 | chars min=46, p95=130, max=130; kosong=0 | H |
| `$[].number` | string; 5 | chars min=20, p95=31, max=31; kosong=0 | H + P |

### public_information/ppid.json

Consumer domain: `src/routes/informasi-publik/+page.ts; src/routes/informasi-publik/ppid/+page.ts; src/routes/profil/+page.ts`.

| Path | Tipe; n | Statistik aktual | Klasifikasi |
| --- | --- | --- | --- |
| `$` | object; 1 | — | H |
| `$.eyebrow` | string; 1 | chars min=28, p95=28, max=28; kosong=0 | H + P |
| `$.title` | string; 1 | chars min=39, p95=39, max=39; kosong=0 | H + P |
| `$.description` | string; 1 | chars min=110, p95=110, max=110; kosong=0 | H + P |
| `$.legalBasis` | string; 1 | chars min=70, p95=70, max=70; kosong=0 | H + P |
| `$.procedures` | array; 1 | items min=3, max=3 | H |
| `$.procedures[]` | object; 3 | — | H |
| `$.procedures[].step` | string; 3 | chars min=22, p95=34, max=34; kosong=0 | H + P |
| `$.procedures[].detail` | string; 3 | chars min=93, p95=104, max=104; kosong=0 | H + P |
| `$.rights` | array; 1 | items min=3, max=3 | H |
| `$.rights[]` | string; 3 | chars min=66, p95=88, max=88; kosong=0 | H + P |
| `$.contact` | object; 1 | — | H |
| `$.contact.officer` | string; 1 | chars min=39, p95=39, max=39; kosong=0 | H + P |
| `$.contact.email` | string; 1 | chars min=28, p95=28, max=28; kosong=0 | H + P |
| `$.contact.phone` | string; 1 | chars min=12, p95=12, max=12; kosong=0 | H + P |
| `$.contact.deskLocation` | string; 1 | chars min=99, p95=99, max=99; kosong=0 | H + P |
| `$.source` | object; 1 | — | H |
| `$.source.label` | string; 1 | chars min=16, p95=16, max=16; kosong=0 | H + P + E |
| `$.source.publisher` | string; 1 | chars min=34, p95=34, max=34; kosong=0 | H + P + E |
| `$.source.url` | string; 1 | chars min=35, p95=35, max=35; kosong=0 | H |

### publications/articles.json

Consumer domain: `src/routes/publikasi/+page.ts; src/routes/publikasi/berita/+page.ts; src/routes/publikasi/berita/[slug]/+page.ts; src/routes/edukasi/+page.ts; src/routes/(beranda)/+page.ts`.

| Path | Tipe; n | Statistik aktual | Klasifikasi |
| --- | --- | --- | --- |
| `$` | array; 1 | items min=8, max=8 | H |
| `$[]` | object; 8 | — | H |
| `$[].id` | string; 8 | chars min=13, p95=28, max=28; kosong=0 | H |
| `$[].slug` | string; 8 | chars min=28, p95=52, max=52; kosong=0 | H |
| `$[].title` | string; 8 | chars min=62, p95=88, max=88; kosong=0 | H + P + S 140 |
| `$[].excerpt` | string; 8 | chars min=116, p95=180, max=180; kosong=0 | H + P + S 240 |
| `$[].content` | array; 8 | items min=2, max=2 | H |
| `$[].content[]` | string; 16 | chars min=111, p95=197, max=197; kosong=0 | H + P + E |
| `$[].publishedAt` | string; 8 | chars min=10, p95=10, max=10; kosong=0 | H |
| `$[].category` | string; 8 | chars min=3, p95=21, max=21; kosong=0 | H |
| `$[].source` | object; 8 | — | H |
| `$[].source.label` | string; 8 | chars min=41, p95=41, max=41; kosong=0 | H + P + E |
| `$[].source.publisher` | string; 8 | chars min=34, p95=34, max=34; kosong=0 | H + P + E |
| `$[].source.url` | string; 8 | chars min=117, p95=151, max=151; kosong=0 | H |
| `$[].image` | object; 8 | — | H |
| `$[].image.type` | string; 8 | chars min=3, p95=3, max=3; kosong=0 | H |
| `$[].image.url` | string; 8 | chars min=60, p95=116, max=116; kosong=0 | H |
| `$[].image.alt` | string; 8 | chars min=41, p95=60, max=60; kosong=0 | H + P |
| `$[].image.width` | number; 8 | min=1600, max=1600; decimal=0 | H |
| `$[].image.height` | number; 8 | min=900, max=900; decimal=0 | H |
| `$[].featured` | boolean; 8 | — | H |
| `$[].published` | boolean; 8 | — | H |

### publications/education.json

Consumer domain: `src/routes/publikasi/+page.ts; src/routes/publikasi/berita/+page.ts; src/routes/publikasi/berita/[slug]/+page.ts; src/routes/edukasi/+page.ts; src/routes/(beranda)/+page.ts`.

| Path | Tipe; n | Statistik aktual | Klasifikasi |
| --- | --- | --- | --- |
| `$` | array; 1 | items min=7, max=7 | H |
| `$[]` | object; 7 | — | H |
| `$[].id` | string; 7 | chars min=7, p95=15, max=15; kosong=0 | H |
| `$[].slug` | string; 7 | chars min=20, p95=41, max=41; kosong=0 | H |
| `$[].title` | string; 7 | chars min=20, p95=57, max=57; kosong=0 | H + P |
| `$[].summary` | string; 7 | chars min=120, p95=134, max=134; kosong=0 | H + P + S 240 |
| `$[].content` | array; 7 | items min=2, max=2 | H |
| `$[].content[]` | string; 14 | chars min=106, p95=153, max=153; kosong=0 | H + P + E |
| `$[].icon` | string; 7 | chars min=5, p95=16, max=16; kosong=0 | H |
| `$[].source` | object; 7 | — | H |
| `$[].source.label` | string; 7 | chars min=15, p95=41, max=41; kosong=0 | H + P + E |
| `$[].source.publisher` | string; 7 | chars min=34, p95=34, max=34; kosong=0 | H + P + E |
| `$[].source.url` | string; 7 | chars min=79, p95=136, max=136; kosong=0 | H |
| `$[].image` | object; 7 | — | H |
| `$[].image.type` | string; 7 | chars min=3, p95=3, max=3; kosong=0 | H |
| `$[].image.url` | string; 7 | chars min=62, p95=242, max=242; kosong=0 | H |
| `$[].image.alt` | string; 7 | chars min=42, p95=63, max=63; kosong=0 | H + P |
| `$[].videoId` | string; 1 | chars min=11, p95=11, max=11; kosong=0 | H |

### publications/featured-video.json

Consumer domain: `src/routes/publikasi/+page.ts; src/routes/publikasi/berita/+page.ts; src/routes/publikasi/berita/[slug]/+page.ts; src/routes/edukasi/+page.ts; src/routes/(beranda)/+page.ts`.

| Path | Tipe; n | Statistik aktual | Klasifikasi |
| --- | --- | --- | --- |
| `$` | object; 1 | — | H |
| `$.id` | string; 1 | chars min=11, p95=11, max=11; kosong=0 | H |
| `$.eyebrow` | string; 1 | chars min=11, p95=11, max=11; kosong=0 | H + P |
| `$.title` | string; 1 | chars min=65, p95=65, max=65; kosong=0 | H + P |
| `$.ariaLabel` | string; 1 | chars min=44, p95=44, max=44; kosong=0 | H + P |
| `$.youtubeUrl` | string; 1 | chars min=43, p95=43, max=43; kosong=0 | H |
| `$.embedUrl` | string; 1 | chars min=56, p95=56, max=56; kosong=0 | H |
| `$.thumbnailUrl` | string; 1 | chars min=48, p95=48, max=48; kosong=0 | H |
| `$.thumbnailAlt` | string; 1 | chars min=26, p95=26, max=26; kosong=0 | H + P |

### services/catalog.json

Consumer domain: `src/routes/layanan/+page.ts; src/routes/layanan/pengaduan-gangguan/+page.ts; src/routes/(beranda)/data/03-services.ts`.

| Path | Tipe; n | Statistik aktual | Klasifikasi |
| --- | --- | --- | --- |
| `$` | array; 1 | items min=4, max=4 | H |
| `$[]` | object; 4 | — | H |
| `$[].id` | string; 4 | chars min=9, p95=11, max=11; kosong=0 | H |
| `$[].slug` | string; 4 | chars min=9, p95=11, max=11; kosong=0 | H |
| `$[].title` | string; 4 | chars min=29, p95=39, max=39; kosong=0 | H + P |
| `$[].summary` | string; 4 | chars min=59, p95=69, max=69; kosong=0 | H + P + S 200 |
| `$[].description` | string; 4 | chars min=173, p95=199, max=199; kosong=0 | H + P |
| `$[].icon` | string; 4 | chars min=5, p95=14, max=14; kosong=0 | H |
| `$[].featured` | boolean; 4 | — | H |
| `$[].homeOrder` | number; 4 | min=1, max=4; decimal=0 | H |
| `$[].active` | boolean; 4 | — | H |
| `$[].requirements` | array; 3 | items min=2, max=3 | H |
| `$[].requirements[]` | string; 8 | chars min=42, p95=65, max=65; kosong=0 | H + P + E |
| `$[].steps` | array; 1 | items min=4, max=4 | H |
| `$[].steps[]` | string; 4 | chars min=54, p95=57, max=57; kosong=0 | H + P + E |
| `$[].officialUrl` | string; 3 | chars min=25, p95=85, max=85; kosong=0 | H |

### services/complaint.json

Consumer domain: `src/routes/layanan/+page.ts; src/routes/layanan/pengaduan-gangguan/+page.ts; src/routes/(beranda)/data/03-services.ts`.

| Path | Tipe; n | Statistik aktual | Klasifikasi |
| --- | --- | --- | --- |
| `$` | object; 1 | — | H |
| `$.eyebrow` | string; 1 | chars min=19, p95=19, max=19; kosong=0 | H + P |
| `$.title` | string; 1 | chars min=34, p95=34, max=34; kosong=0 | H + P |
| `$.description` | string; 1 | chars min=175, p95=175, max=175; kosong=0 | H + P |
| `$.actionLabel` | string; 1 | chars min=19, p95=19, max=19; kosong=0 | H + P + S 35 |
| `$.requiredInformation` | array; 1 | items min=6, max=6 | H |
| `$.requiredInformation[]` | string; 6 | chars min=55, p95=100, max=100; kosong=0 | H + P + E |
| `$.steps` | array; 1 | items min=5, max=5 | H |
| `$.steps[]` | object; 5 | — | H |
| `$.steps[].title` | string; 5 | chars min=22, p95=33, max=33; kosong=0 | H + P + E |
| `$.steps[].detail` | string; 5 | chars min=94, p95=114, max=114; kosong=0 | H + P + E |
| `$.channels` | object; 1 | — | H |
| `$.channels.phone` | string; 1 | chars min=12, p95=12, max=12; kosong=0 | H + P |
| `$.channels.email` | string; 1 | chars min=26, p95=26, max=26; kosong=0 | H + P |
| `$.channels.office` | string; 1 | chars min=65, p95=65, max=65; kosong=0 | H + P |
| `$.channels.onlinePortal` | string; 1 | chars min=38, p95=38, max=38; kosong=0 | H + P |

### services/faqs.json

Consumer domain: `src/routes/layanan/+page.ts; src/routes/layanan/pengaduan-gangguan/+page.ts; src/routes/(beranda)/data/03-services.ts`.

| Path | Tipe; n | Statistik aktual | Klasifikasi |
| --- | --- | --- | --- |
| `$` | array; 1 | items min=4, max=4 | H |
| `$[]` | object; 4 | — | H |
| `$[].question` | string; 4 | chars min=51, p95=70, max=70; kosong=0 | H + P |
| `$[].answer` | string; 4 | chars min=157, p95=241, max=241; kosong=0 | H + P |

### services/portals.json

Consumer domain: `src/routes/layanan/+page.ts; src/routes/layanan/pengaduan-gangguan/+page.ts; src/routes/(beranda)/data/03-services.ts`.

| Path | Tipe; n | Statistik aktual | Klasifikasi |
| --- | --- | --- | --- |
| `$` | array; 1 | items min=8, max=8 | H |
| `$[]` | object; 8 | — | H |
| `$[].id` | string; 8 | chars min=3, p95=9, max=9; kosong=0 | H |
| `$[].title` | string; 8 | chars min=23, p95=52, max=52; kosong=0 | H + P |
| `$[].category` | string; 8 | chars min=7, p95=10, max=10; kosong=0 | H |
| `$[].url` | string; 8 | chars min=25, p95=52, max=52; kosong=0 | H |
| `$[].sourceUrl` | string; 8 | chars min=35, p95=35, max=35; kosong=0 | H |

### site_content/hero.json

Consumer domain: `src/routes/(beranda)/+page.ts`.

| Path | Tipe; n | Statistik aktual | Klasifikasi |
| --- | --- | --- | --- |
| `$` | object; 1 | — | H |
| `$.eyebrow` | string; 1 | chars min=26, p95=26, max=26; kosong=0 | H + P |
| `$.title` | object; 1 | — | H |
| `$.title.first` | string; 1 | chars min=16, p95=16, max=16; kosong=0 | H + P + S 90 combined title |
| `$.title.second` | string; 1 | chars min=15, p95=15, max=15; kosong=0 | H + P + S 90 combined title |
| `$.description` | string; 1 | chars min=100, p95=100, max=100; kosong=0 | H + P + S 220 |
| `$.action` | object; 1 | — | H |
| `$.action.label` | string; 1 | chars min=13, p95=13, max=13; kosong=0 | H + P + S 35 |
| `$.action.href` | string; 1 | chars min=10, p95=10, max=10; kosong=0 | H |
| `$.slogan` | object; 1 | — | H |
| `$.slogan.label` | string; 1 | chars min=10, p95=10, max=10; kosong=0 | H + P |
| `$.slogan.items` | array; 1 | items min=3, max=3 | H |
| `$.slogan.items[]` | string; 3 | chars min=6, p95=9, max=9; kosong=0 | H + P |
| `$.backgroundAssetKeys` | object; 1 | — | H |
| `$.backgroundAssetKeys.desktop` | string; 1 | chars min=12, p95=12, max=12; kosong=0 | H |
| `$.backgroundAssetKeys.mobile` | string; 1 | chars min=11, p95=11, max=11; kosong=0 | H |

### site_content/homepage.json

Consumer domain: `src/routes/(beranda)/+page.ts`.

| Path | Tipe; n | Statistik aktual | Klasifikasi |
| --- | --- | --- | --- |
| `$` | object; 1 | — | H |
| `$.meta` | object; 1 | — | H |
| `$.meta.title` | string; 1 | chars min=54, p95=54, max=54; kosong=0 | H + P |
| `$.meta.description` | string; 1 | chars min=95, p95=95, max=95; kosong=0 | H + P |
| `$.quickAccess` | array; 1 | items min=4, max=4 | H |
| `$.quickAccess[]` | object; 4 | — | H |
| `$.quickAccess[].label` | string; 4 | chars min=15, p95=19, max=19; kosong=0 | H + P |
| `$.quickAccess[].description` | string; 4 | chars min=24, p95=33, max=33; kosong=0 | H + P |
| `$.quickAccess[].href` | string; 4 | chars min=8, p95=27, max=27; kosong=0 | H |
| `$.quickAccess[].icon` | string; 4 | chars min=5, p95=12, max=12; kosong=0 | H |
| `$.quickAccess[].priority` | boolean; 4 | — | H |
| `$.servicesIntro` | object; 1 | — | H |
| `$.servicesIntro.heading` | object; 1 | — | H |
| `$.servicesIntro.heading.first` | string; 1 | chars min=6, p95=6, max=6; kosong=0 | H + P |
| `$.servicesIntro.heading.second` | string; 1 | chars min=6, p95=6, max=6; kosong=0 | H + P |
| `$.servicesIntro.heading.prefix` | string; 1 | chars min=3, p95=3, max=3; kosong=0 | H + P |
| `$.servicesIntro.heading.accent` | string; 1 | chars min=14, p95=14, max=14; kosong=0 | H + P |
| `$.servicesIntro.description` | string; 1 | chars min=154, p95=154, max=154; kosong=0 | H + P |
| `$.updatesIntro` | object; 1 | — | H |
| `$.updatesIntro.eyebrow` | string; 1 | chars min=19, p95=19, max=19; kosong=0 | H + P |
| `$.updatesIntro.title` | object; 1 | — | H |
| `$.updatesIntro.title.first` | string; 1 | chars min=12, p95=12, max=12; kosong=0 | H + P |
| `$.updatesIntro.title.second` | string; 1 | chars min=15, p95=15, max=15; kosong=0 | H + P |
| `$.updatesIntro.description` | string; 1 | chars min=117, p95=117, max=117; kosong=0 | H + P |
| `$.connectIntro` | object; 1 | — | H |
| `$.connectIntro.eyebrow` | string; 1 | chars min=22, p95=22, max=22; kosong=0 | H + P |
| `$.connectIntro.title` | object; 1 | — | H |
| `$.connectIntro.title.first` | string; 1 | chars min=18, p95=18, max=18; kosong=0 | H + P |
| `$.connectIntro.title.second` | string; 1 | chars min=14, p95=14, max=14; kosong=0 | H + P |
| `$.connectIntro.description` | string; 1 | chars min=88, p95=88, max=88; kosong=0 | H + P |
| `$.finalCTA` | object; 1 | — | H |
| `$.finalCTA.brand` | string; 1 | chars min=16, p95=16, max=16; kosong=0 | H + P |
| `$.finalCTA.title` | string; 1 | chars min=40, p95=40, max=40; kosong=0 | H + P |
| `$.finalCTA.actionLabel` | string; 1 | chars min=16, p95=16, max=16; kosong=0 | H + P + S 35 |
| `$.finalCTA.actionHref` | string; 1 | chars min=8, p95=8, max=8; kosong=0 | H |

## Bukti consumer field yang dirender

| Canonical field | Mapper → consumer aktual |
| --- | --- |
| contacts.officeName / parentAgency / address.street,postalCode,directions | contacts.mapper → kontak/+page.svelte:32,40,42,80; street dipetakan ke address.text |
| contacts.phone,whatsapp,email.display / uri | contacts.mapper → kontak/+page.svelte:88–111; display menjadi label, uri menjadi href |
| contacts.serviceHours.days,time,note / location.embedUrl | contacts.mapper → kontak/+page.svelte:57,122–124; embedUrl menjadi map.googleMapsEmbedUrl |
| institution.profile.name,parentAgency,about,vision,missions | institution.mapper → profil/+page.svelte:40,43,86,172,181 |
| institution.functions[].code,title,description | institution.mapper → profil/+page.svelte:214–232 |
| institution.organization.leaders[].role,name,grade | institution.mapper → profil/+page.svelte:254–270 |
| publications.articles[].title,category,publishedAt,image,source.label | publications.mapper → sections/06-updates/NewsCard.svelte:15–50; date diformat, judul menuju berita/[slug] |
| publications.education[].title,summary,content,source,image,videoId | publications.mapper → edukasi/+page.svelte:68–167; content paragraphs utuh, videoId merujuk featured video |
| site_content.homepage.quickAccess[].label,description,href,icon,priority | site-content.mapper → sections/01-intro/QuickAccess.svelte:22–66; href menjadi target.href |
| site_content.hero.title.first,second / description / action.label,href / slogan | site-content.mapper → sections/01-intro/Hero.svelte; title object tetap utuh, href menjadi action.target.href |

Line numbers mengacu source saat audit; perubahan implementasi dapat menggesernya. Field teknis seperti asset keys digunakan mapper untuk resolusi media, bukan teks editorial. Field lain hanya memiliki consumer domain yang terbukti di atas; tidak diasumsikan semuanya tampil.

## Existing content versus kandidat budget

Hero title gabungan first + spasi + second = 32 code point (16 + 1 + 15), di bawah budget 90; kedua fragmen tidak dinilai terpisah. CTA budget 35 hanya hero.action.label, services.complaint.actionLabel, dan homepage.finalCTA.actionLabel; label navigasi/source bukan CTA editorial.

Tidak ada observasi yang melampaui kandidat budget yang dipetakan di atas. Ini tidak membuktikan layout aman; token panjang dan viewport tetap perlu diuji.

## Batas audit dan tindak lanjut

- Validasi schema aktual, baseline test exit codes, browser enam viewport, screenshot, aksesibilitas, dan checksum akhir dimiliki laporan pengujian/implementasi; audit statistik ini tidak menggantikan hasilnya.
- Tanggal, URL, koordinat, persentase dan indeks harus mengikuti semantik field; jangan menetapkan maksimum berdasarkan nilai existing saja. Angka tahun, jumlah output, IKM/IPAK dan persentase tidak dapat memakai satu rentang universal.
- Jangan menambah maxItems pada total koleksi. Limit preview tetap di consumer existing, dan teks penuh tetap tersedia lewat detail atau perluasan aksesibel.
- Verifikasi checksum akhir terhadap tabel ini. Semua temuan data yang melanggar aturan usulan harus menyebabkan evaluasi aturan serta laporan, bukan mutasi canonical.
- RTK tidak tersedia (`rtk --version`: exit 127); audit memakai pembacaan langsung.
