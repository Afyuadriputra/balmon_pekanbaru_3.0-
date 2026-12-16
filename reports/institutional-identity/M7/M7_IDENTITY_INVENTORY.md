# M7 — Institutional Identity Inventory
**Project:** Balmon Pekanbaru 3.0  
**New Official Name:** `Balai Monitor Spektrum Frekuensi Radio dan Infrastruktur Digital Kelas I Pekanbaru`  
**Short Name (Preserved):** `Balmon Pekanbaru`  

| File | Line / Symbol | Current / Baseline Value | Classification | Treatment | Verification |
|---|---|---|---|---|---|
| `src/lib/components/molecules/Brand.svelte` | L64, L83 | `Balai Monitor Spektrum Frekuensi Radio` / `Kelas I Pekanbaru` | Active UI branding | **Updated** via `INSTITUTION_IDENTITY` (Variant A/B/C) | Verified |
| `src/lib/components/organisms/shell/Footer.svelte` | L178 | `© 2026 Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru` | Active UI branding | **Updated** to `INSTITUTION_IDENTITY.officialName` | Verified |
| `src/lib/components/organisms/shell/Footer.svelte` | L41 (`footer-banner.webp`) | Raster banner image (`Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru`) | Raster branding asset | **Preserved** (official raster asset; logged for external asset update) | Verified |
| `src/routes/+layout.svelte` | `<svelte:head>` | Tidak ada `og:site_name` | SEO metadata | **Added** `<meta property="og:site_name" content={INSTITUTION_IDENTITY.officialName} />` | Verified |
| `src/routes/profil/+page.svelte` | L15–19 | `Profil Balmon SFR Kelas I Pekanbaru \| ...` | SEO metadata | **Updated** to `Profil \| Balmon Pekanbaru` + deskripsi nama resmi baru | Verified |
| `src/lib/data/contacts/office.json` | L3 (`officeName`) | `Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru` | Canonical CMS JSON (`src/lib/data/**`) | **Reported** (protected by CMS contract & Gate T6; perlu pembaruan di CMS) | Verified |
| `src/lib/data/institution/profile.json` | L3, L5 (`name`, `about`) | `Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru` | Canonical CMS JSON (`src/lib/data/**`) | **Reported** (protected by CMS contract & Gate T6; perlu pembaruan di CMS) | Verified |
| `src/lib/data/institution/organization.json` | L7 | `... dan Infrastruktur Digital Kelas I Pekanbaru` | Canonical CMS JSON | **Already current** | Verified |
| `src/lib/data/publications/articles.json` | L84, L87 | `... dan Infrastruktur Digital Kelas I Pekanbaru` | Canonical CMS JSON | **Already current** | Verified |
| `src/lib/data/performance/reports.json`, `documents.json`, `profile.ts`, `+page.server.ts`, `02-role.ts`, `03-services.ts` | Judul `Laporan Kinerja ... 2024/2025` | `Laporan Kinerja Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru ...` | Historical documents | **Preserved** (dokumen historis terbitan 2024/2025) | Verified |
| `src/lib/repositories/provider.test.ts` | L153, L461 | Assertion terhadap `office.json` | Test fixture | **Preserved** (menguji kontrak `office.json`) | Verified |
