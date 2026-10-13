# Data Inventory: 14 Source Content & Homepage Files Audit

**Project:** Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru (Balmon Pekanbaru)
**Methodology:** Doubt-Driven Development (DDD), SOLID, Contract-First Architecture
**Audit Scope:** 7 Domain Content Modules (`src/lib/content/`) & 7 Homepage Data Modules (`src/routes/(beranda)/data/`)
**Timestamp:** 2026-10-13
**Status:** Canonical Baseline Established (Gate T1 Pass)

---

## 1. Executive Summary & Field Classification System

Every field in the existing 14 TypeScript static content files has been audited, cataloged, and assigned one of the following architectural classifications:

- **`BACKEND_DOMAIN`**: Substantive business/institutional data that belongs in a database/CMS and must reside in canonical modular JSON and backend REST API contracts.
- **`FRONTEND_PRESENTATION`**: Visual styling, asset imports (e.g. Vite WebP assets), layout flags, aspect ratios, and UI-specific display metadata. Must remain in frontend components or mappers.
- **`FRONTEND_CONFIGURATION`**: Presentation limits, pagination limits, route parameters, or component wiring settings.
- **`DERIVED`**: Values computed deterministically from backend domain data (e.g. formatted strings, district counts, slug lookups).
- **`NEEDS_VERIFICATION`**: Substantive assertions or claims that lack verified primary source documentation (e.g. unverified survey metrics, conflicting titles). Must be tracked in the Verification Register.
- **`DEPRECATED_CANDIDATE`**: Redundant, duplicate, or orphaned data fields identified during audit.

---

## 2. File-by-File Source Inventory

### 2.1 Domain Content Modules (`src/lib/content/`)

#### 2.1.1 `src/lib/content/contact.ts`

- **Total Lines:** 63
- **Primary Export:** `contactData: ContactData`, `getContact()`
- **Canonical Owner:** `contacts`
- **Field Breakdown:**
  | Field Path               | Existing Type  | Value / Description                                        | Classification          | Canonical Owner | Target File            | Consumers                                            |
  | ------------------------ | -------------- | ---------------------------------------------------------- | ----------------------- | --------------- | ---------------------- | ---------------------------------------------------- |
  | `officeName`             | `string`       | "Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru" | `BACKEND_DOMAIN`        | `contacts`      | `contacts/office.json` | `kontak/+page.ts`, `services.ts`, `07-connect.ts`    |
  | `parentAgency`           | `string`       | "Kementerian Komunikasi dan Digital Republik Indonesia"    | `BACKEND_DOMAIN`        | `contacts`      | `contacts/office.json` | `kontak/+page.ts`                                    |
  | `address.text`           | `string`       | "Jl. Soekarno - Hatta No. 244, Arengka Atas..."            | `BACKEND_DOMAIN`        | `contacts`      | `contacts/office.json` | `kontak/+page.ts`, `07-connect.ts`                   |
  | `address.city`           | `string`       | "Pekanbaru"                                                | `BACKEND_DOMAIN`        | `contacts`      | `contacts/office.json` | `kontak/+page.ts`                                    |
  | `address.postalCode`     | `string`       | "28125"                                                    | `BACKEND_DOMAIN`        | `contacts`      | `contacts/office.json` | `kontak/+page.ts`, `07-connect.ts`                   |
  | `address.directions`     | `string`       | "Berada di jalur utama Soekarno-Hatta..."                  | `BACKEND_DOMAIN`        | `contacts`      | `contacts/office.json` | `kontak/+page.ts`, `07-connect.ts`                   |
  | `phone.label`            | `string`       | "(0761) 65735"                                             | `BACKEND_DOMAIN`        | `contacts`      | `contacts/office.json` | `kontak/+page.ts`, `services.ts`, `07-connect.ts`    |
  | `phone.href`             | `string`       | "tel:+6276165735"                                          | `DERIVED`               | `contacts`      | `contacts/office.json` | `kontak/+page.ts`, `07-connect.ts`                   |
  | `whatsapp.label`         | `string`       | "0811-7512-748"                                            | `BACKEND_DOMAIN`        | `contacts`      | `contacts/office.json` | `kontak/+page.ts`, `07-connect.ts`, `03-services.ts` |
  | `whatsapp.href`          | `string`       | WhatsApp API deep link                                     | `DERIVED`               | `contacts`      | `contacts/office.json` | `services.ts`, `03-services.ts`, `07-connect.ts`     |
  | `email.label`            | `string`       | "upt_pekanbaru@postel.go.id"                               | `BACKEND_DOMAIN`        | `contacts`      | `contacts/office.json` | `kontak/+page.ts`, `services.ts`, `07-connect.ts`    |
  | `email.href`             | `string`       | "mailto:upt_pekanbaru@postel.go.id"                        | `DERIVED`               | `contacts`      | `contacts/office.json` | `kontak/+page.ts`, `07-connect.ts`                   |
  | `serviceHours.days`      | `string`       | "Senin – Jumat"                                            | `BACKEND_DOMAIN`        | `contacts`      | `contacts/office.json` | `kontak/+page.ts`, `07-connect.ts`                   |
  | `serviceHours.time`      | `string`       | "08.00 – 16.00 WIB"                                        | `BACKEND_DOMAIN`        | `contacts`      | `contacts/office.json` | `kontak/+page.ts`, `03-services.ts`, `07-connect.ts` |
  | `serviceHours.note`      | `string`       | "Hari Sabtu, Minggu, dan Hari Libur Nasional tutup..."     | `BACKEND_DOMAIN`        | `contacts`      | `contacts/office.json` | `kontak/+page.ts`                                    |
  | `map.latitude`           | `number`       | `0.4410711688313704`                                       | `BACKEND_DOMAIN`        | `contacts`      | `contacts/office.json` | `kontak/+page.ts`, `07-connect.ts`                   |
  | `map.longitude`          | `number`       | `101.42136007621846`                                       | `BACKEND_DOMAIN`        | `contacts`      | `contacts/office.json` | `kontak/+page.ts`, `07-connect.ts`                   |
  | `map.googleMapsTarget`   | `string`       | Web search URL                                             | `DERIVED`               | `contacts`      | `contacts/office.json` | `07-connect.ts`                                      |
  | `map.googleMapsEmbedUrl` | `string`       | Embed iframe URL                                           | `DERIVED`               | `contacts`      | `contacts/office.json` | `kontak/+page.ts`, `07-connect.ts`                   |
  | `map.title`              | `string`       | "Peta Lokasi Kantor Balmon Pekanbaru"                      | `FRONTEND_PRESENTATION` | `contacts`      | Mapper / Presenter     | `07-connect.ts`                                      |
  | `socials.instagram`      | `{label, url}` | `@balmon_pekanbaru`                                        | `BACKEND_DOMAIN`        | `contacts`      | `contacts/office.json` | `kontak/+page.ts`, `07-connect.ts`                   |

#### 2.1.2 `src/lib/content/home.ts`

- **Total Lines:** 5
- **Primary Export:** `homeConfig: { featuredServicesLimit: 4, latestNewsLimit: 3 }`
- **Canonical Owner:** `site_content`
- **Field Breakdown:**
  | Field Path              | Existing Type | Value | Classification           | Canonical Owner | Target File                  | Consumers      |
  | ----------------------- | ------------- | ----- | ------------------------ | --------------- | ---------------------------- | -------------- |
  | `featuredServicesLimit` | `number`      | `4`   | `FRONTEND_CONFIGURATION` | `site_content`  | `site_content/homepage.json` | General config |
  | `latestNewsLimit`       | `number`      | `3`   | `FRONTEND_CONFIGURATION` | `site_content`  | `site_content/homepage.json` | General config |

#### 2.1.3 `src/lib/content/media.ts`

- **Total Lines:** 51
- **Primary Export:** Contract types (`ImageSource`, `ImageMedia`, `VideoSource`, `VideoMedia`, `LinkSource`)
- **Canonical Owner:** `contracts` (Cross-domain shared contracts)
- **Classification:** `FRONTEND_PRESENTATION` & `CONTRACT_DEFINITION`. Remains as TypeScript contracts in `$lib/contracts/types/media.ts` and `$lib/content/media.ts` for backward compatibility.

#### 2.1.4 `src/lib/content/profile.ts`

- **Total Lines:** 205
- **Primary Export:** `profileData: ProfileData`, `getProfile()`
- **Canonical Owners:** `institution`, `coverage` (territory), `performance` (metrics)
- **Field Breakdown:**
  | Field Path             | Existing Type           | Description                                        | Classification                          | Canonical Owner      | Target File                         | Consumers         |
  | ---------------------- | ----------------------- | -------------------------------------------------- | --------------------------------------- | -------------------- | ----------------------------------- | ----------------- |
  | `eyebrow`              | `string`                | "Profil Instansi Resmi"                            | `FRONTEND_PRESENTATION`                 | `site_content`       | `institution/profile.json`          | `profil/+page.ts` |
  | `name`                 | `string`                | Institutional Name                                 | `BACKEND_DOMAIN`                        | `institution`        | `institution/profile.json`          | `profil/+page.ts` |
  | `parentAgency`         | `string`                | Parent Directorate / Ministry                      | `BACKEND_DOMAIN`                        | `institution`        | `institution/profile.json`          | `profil/+page.ts` |
  | `about`                | `string`                | Institutional summary paragraph                    | `BACKEND_DOMAIN`                        | `institution`        | `institution/profile.json`          | `profil/+page.ts` |
  | `vision`               | `string`                | Official Vision Statement                          | `BACKEND_DOMAIN`                        | `institution`        | `institution/profile.json`          | `profil/+page.ts` |
  | `missions`             | `string[]`              | 4 Mission Items                                    | `BACKEND_DOMAIN`                        | `institution`        | `institution/profile.json`          | `profil/+page.ts` |
  | `dataSource`           | `DataSource`            | Citation to LAKIP 2025                             | `BACKEND_DOMAIN`                        | `public_information` | `public_information/documents.json` | `profil/+page.ts` |
  | `territory.*`          | `object`                | Province, 12 Kab/Kota, 89.935 km², Station stats   | `BACKEND_DOMAIN`                        | `coverage`           | `coverage/summary.json`             | `profil/+page.ts` |
  | `metrics`              | `PublicMetric[]`        | IKM (3.92), IIPP (3.96), SLA 100%, PrimaAksi 2.534 | `BACKEND_DOMAIN`                        | `performance`        | `performance/metrics-2025.json`     | `profil/+page.ts` |
  | `functions`            | `OperationalFunction[]` | 9 Mandated Operational Functions                   | `BACKEND_DOMAIN`                        | `institution`        | `institution/functions.json`        | `profil/+page.ts` |
  | `legalBasis`           | `string[]`              | 6 Primary Laws and Regulations                     | `BACKEND_DOMAIN`                        | `institution`        | `institution/legal-bases.json`      | `profil/+page.ts` |
  | `organization.leaders` | `OrganizationLeader[]`  | Leadership team (Plt. Kepala & 4 Team Leads)       | `BACKEND_DOMAIN` / `NEEDS_VERIFICATION` | `institution`        | `institution/organization.json`     | `profil/+page.ts` |

#### 2.1.5 `src/lib/content/public-info.ts`

- **Total Lines:** 150
- **Primary Export:** `publicDocumentsData`, `ppidData`, `getPublicInformation()`, `getDocuments()`, `getPpid()`
- **Canonical Owner:** `public_information`
- **Field Breakdown:**
  | Field Path                  | Existing Type      | Description                                                                                                                 | Classification          | Canonical Owner      | Target File                         | Consumers                                             |
  | --------------------------- | ------------------ | --------------------------------------------------------------------------------------------------------------------------- | ----------------------- | -------------------- | ----------------------------------- | ----------------------------------------------------- |
  | `source.*`                  | `OfficialSource`   | 6 Publisher registries (JDIH, BPK, DJPP, DJID, ePPID, Sarpel)                                                               | `BACKEND_DOMAIN`        | `public_information` | `public_information/documents.json` | Internal                                              |
  | `publicDocumentsData[0..9]` | `PublicDocument[]` | 10 Documents (UU 36/1999, UU 14/2008, PP 61/2010, PP 46/2021, Permen 8/2026, Sosialisasi 2026, SOP, LAKIP 2024, LAKIP 2025) | `BACKEND_DOMAIN`        | `public_information` | `public_information/documents.json` | `informasi-publik/+page.ts`, `05-performance.ts`      |
  | `ppidData`                  | `PpidInfo`         | Procedures, Rights, Contact, Desk location, Source                                                                          | `BACKEND_DOMAIN`        | `public_information` | `public_information/ppid.json`      | `informasi-publik/ppid/+page.ts`, `05-performance.ts` |
  | `getPublicInformation()`    | Function           | Eyebrow, Title, Description                                                                                                 | `FRONTEND_PRESENTATION` | `site_content`       | Mapper / Presenter                  | `informasi-publik/+page.ts`                           |

#### 2.1.6 `src/lib/content/publications.ts`

- **Total Lines:** 425
- **Primary Export:** `newsArticles`, `educationTopics`, `featuredSpectrumVideo`, getter functions
- **Canonical Owner:** `publications`
- **Field Breakdown:**
  | Field Path              | Existing Type      | Description                                                                                                | Classification   | Canonical Owner | Target File                        | Consumers                                                                                              |
  | ----------------------- | ------------------ | ---------------------------------------------------------------------------------------------------------- | ---------------- | --------------- | ---------------------------------- | ------------------------------------------------------------------------------------------------------ |
  | `featuredSpectrumVideo` | `VideoMedia`       | YouTube Video ID `j7YUD0ZfuRw` (Operasi Langit Bersih)                                                     | `BACKEND_DOMAIN` | `publications`  | `publications/featured-video.json` | `06-updates.ts`, `publications.ts`                                                                     |
  | `newsArticles[0..7]`    | `NewsArticle[]`    | 8 News Articles (slug, title, excerpt, content, publishedAt, category, source, image, featured, published) | `BACKEND_DOMAIN` | `publications`  | `publications/articles.json`       | `publikasi/+page.ts`, `publikasi/berita/+page.ts`, `publikasi/berita/[slug]/+page.ts`, `06-updates.ts` |
  | `educationTopics[0..6]` | `EducationTopic[]` | 7 Educational Topics (spektrum, isr, gangguan, repeater, sertifikasi, tasfri, gnss)                        | `BACKEND_DOMAIN` | `publications`  | `publications/education.json`      | `edukasi/+page.ts`                                                                                     |

#### 2.1.7 `src/lib/content/services.ts`

- **Total Lines:** 169
- **Primary Export:** `sarpelSource`, `officialServiceUrls`, `officialServiceLinks`, `servicesData`, `complaintData`, `serviceFaqData`, getters
- **Canonical Owner:** `services`
- **Field Breakdown:**
  | Field Path                   | Existing Type           | Description                                                      | Classification   | Canonical Owner | Target File               | Consumers                                               |
  | ---------------------------- | ----------------------- | ---------------------------------------------------------------- | ---------------- | --------------- | ------------------------- | ------------------------------------------------------- |
  | `sarpelSource`               | `object`                | Linktree Sarpel citation                                         | `BACKEND_DOMAIN` | `services`      | `services/portals.json`   | `services.ts`                                           |
  | `officialServiceUrls.*`      | `object`                | 8 official service portal URLs                                   | `BACKEND_DOMAIN` | `services`      | `services/portals.json`   | `services.ts`, `03-services.ts`                         |
  | `officialServiceLinks[0..7]` | `OfficialServiceLink[]` | 8 official external portals                                      | `BACKEND_DOMAIN` | `services`      | `services/portals.json`   | `layanan/+page.svelte`, `layanan/+page.ts`              |
  | `servicesData[0..3]`         | `ServiceItem[]`         | 4 Core Services (Pengukuran, Sertifikasi, Konsultasi, Perizinan) | `BACKEND_DOMAIN` | `services`      | `services/catalog.json`   | `layanan/+page.ts`, `03-services.ts`                    |
  | `complaintData`              | `ComplaintInfo`         | Interference complaint procedure, requirements, channels         | `BACKEND_DOMAIN` | `services`      | `services/complaint.json` | `layanan/pengaduan-gangguan/+page.ts`, `03-services.ts` |
  | `serviceFaqData[0..3]`       | `ServiceFaqItem[]`      | 4 FAQs                                                           | `BACKEND_DOMAIN` | `services`      | `services/faqs.json`      | `layanan/+page.ts`                                      |

---

### 2.2 Homepage Data Modules (`src/routes/(beranda)/data/`)

#### 2.2.1 `01-intro.ts`

- **Canonical Owner:** `site_content`
- **Fields:**
  - `homeMeta`: `title`, `description` (`FRONTEND_CONFIGURATION` / `site_content/homepage.json`)
  - `hero`: `eyebrow`, `title`, `description`, `action`, `slogan` (`BACKEND_DOMAIN` / `site_content/hero.json`)
  - `hero.background`: desktop & mobile `.webp` assets (`FRONTEND_PRESENTATION` / Vite bundler assets, mapped via asset registry)
  - `quickAccess`: 4 items (`BACKEND_DOMAIN` / `site_content/homepage.json`)

#### 2.2.2 `02-role.ts`

- **Canonical Owners:** `institution`, `coverage`, `performance`, `site_content`
- **Fields:**
  - `dataSource`: LAKIP 2025 citation (`BACKEND_DOMAIN` -> `public_information/documents.json`)
  - `about`: Eyebrow, titles, institutional summary, territory metrics (`BACKEND_DOMAIN` -> `institution/profile.json` & `coverage/summary.json`)
  - `functions`: 4 pilar items (monitoring, inspeksi, penertiban, gangguan) (`BACKEND_DOMAIN` -> `institution/functions.json` & `performance/metrics-2025.json`)
  - `functions.image`: `MainVisual1.webp` (`FRONTEND_PRESENTATION` -> Vite import)
  - `monitoredObjects`: 5 objects (Radio/TV, Seluler, Microwave, Maritim, Komrad) (`BACKEND_DOMAIN` -> `coverage/spectrum-applications.json`, images are `FRONTEND_PRESENTATION`)
  - `quote`: Renstra 2025-2029 quote (`BACKEND_DOMAIN` -> `institution/profile.json`)

#### 2.2.3 `03-services.ts`

- **Canonical Owners:** `services`, `performance`, `contacts`
- **Fields:**
  - `dataSource`: LAKIP 2025 citation (`BACKEND_DOMAIN` -> `public_information/documents.json`)
  - `services.heading`, `description`: Editorial (`BACKEND_DOMAIN` -> `site_content/homepage.json`)
  - `services.statsHighlight`: IKM 3.92, IPAK 3.96, SLA 1x24 Jam (`BACKEND_DOMAIN` -> `performance/metrics-2025.json`)
  - `services.measurement`: Program PrimaAksi, 63 stasiun, 2.534 site (`BACKEND_DOMAIN` -> `services/catalog.json` & `performance/metrics-2025.json`)
  - `services.items`: 3 cards (Sertifikasi UNAR/MOTS, WAYAN WA, ISR) (`BACKEND_DOMAIN` -> `services/catalog.json`)
  - `complaint`: Harmful interference card (`BACKEND_DOMAIN` -> `services/complaint.json`)
  - `homepageServicePortals`: Portal links (`DERIVED` from `services/portals.json` & `contacts/office.json`)

#### 2.2.4 `04-coverage.ts`

- **Canonical Owner:** `coverage`
- **Fields:**
  - `dataSource`: LAKIP 2025 citation (`BACKEND_DOMAIN` -> `public_information/documents.json`)
  - `workRegion`: 12 Kab/Kota, 89.936 km², 10 Kab, 2 Kota, 100% monitoring (`BACKEND_DOMAIN` -> `coverage/summary.json`)
  - `workRegion.map`: `Peta Infografis Provinsi Riau.webp` (`FRONTEND_PRESENTATION` -> Vite import)
  - `workRegion.districts`: 12 Districts with area, population, total ISR, monitored ISR (`BACKEND_DOMAIN` -> `coverage/districts.json`)
  - `spectrumContext.items`: 6 Applications (aeronautical, maritime, cellular, broadcasting, public protection, fixed transport) (`BACKEND_DOMAIN` -> `coverage/spectrum-applications.json`)

#### 2.2.5 `05-performance.ts`

- **Canonical Owners:** `performance`, `public_information`
- **Fields:**
  - `statistics.metrics`: 784 ISR, 6.360 inspeksi, 100% gangguan, 3.92 IKM (`BACKEND_DOMAIN` -> `performance/metrics-2025.json`)
  - `statistics.chart`: SMFR SLA 92% availability, 12 months, SVG paths (`BACKEND_DOMAIN` metadata + `FRONTEND_PRESENTATION` SVG paths -> `performance/metrics-2025.json`)
  - `statistics.distribution`: Volume perizinan & sertifikasi (SPP 175, UNAR 101, MOTS 97, Tagihan 78, Total 451) (`BACKEND_DOMAIN` -> `performance/distribution-2025.json`)
  - `publicInformation.items`: 4 link items (PPID, Regulasi, Standar Layanan, LAKIP) (`DERIVED` from `public_information/documents.json` & `ppid.json`)
  - `publicInformation.surveyReport`: Missing reference candidate (`lap-survei-kepuasan-upt-pekanbaru` is null in baseline) (`NEEDS_VERIFICATION`)

#### 2.2.6 `06-updates.ts`

- **Canonical Owners:** `publications`, `institution`
- **Fields:**
  - `organization`: Section intro linking to `/profil#struktur-organisasi` (`BACKEND_DOMAIN` -> `site_content/homepage.json`)
  - `news.video`: `featuredSpectrumVideo` (`BACKEND_DOMAIN` -> `publications/featured-video.json`)
  - `news.items`: Latest 3 articles with formatted dates (`DERIVED` from `publications/articles.json`)

#### 2.2.7 `07-connect.ts`

- **Canonical Owners:** `contacts`, `site_content`
- **Fields:**
  - `education`: Header linking to `/edukasi` (`BACKEND_DOMAIN` -> `site_content/homepage.json`)
  - `contact.*`: Office address, coordinates, map targets, phone, email, WhatsApp, Instagram, hours (`DERIVED` from `contacts/office.json`)
  - `contact.actions`: 4 CTA navigation tiles (`BACKEND_DOMAIN` -> `site_content/homepage.json`)
  - `finalCTA`: Brand and closing action (`BACKEND_DOMAIN` -> `site_content/homepage.json`)

---

## 3. Duplication & Shared Facts Register

| Substantive Fact                                                            | Occurrences in Existing Code                                                                          | Canonical Single Owner | Canonical File                                          |
| --------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ---------------------- | ------------------------------------------------------- |
| Office Address, Phone, WA, Email                                            | `contact.ts`, `services.ts`, `03-services.ts`, `07-connect.ts`, `kontak/+page.ts`                     | `contacts`             | `src/lib/data/contacts/office.json`                     |
| Official Service Portal URLs (ISR, Billing, Gangguan, dll.)                 | `services.ts`, `03-services.ts`, `layanan/+page.svelte`                                               | `services`             | `src/lib/data/services/portals.json`                    |
| LAKIP 2025 Document Metadata                                                | `profile.ts`, `public-info.ts`, `02-role.ts`, `03-services.ts`, `04-coverage.ts`, `05-performance.ts` | `public_information`   | `src/lib/data/public_information/documents.json`        |
| Riau Territory & District Stats (12 Kab/Kota, 89.935 km²)                   | `profile.ts`, `02-role.ts`, `04-coverage.ts`                                                          | `coverage`             | `src/lib/data/coverage/summary.json` & `districts.json` |
| Key 2025 Performance Metrics (784 ISR, 6.360 Inspeksi, IKM 3.92, IPAK 3.96) | `profile.ts`, `02-role.ts`, `03-services.ts`, `05-performance.ts`                                     | `performance`          | `src/lib/data/performance/metrics-2025.json`            |
| Featured YouTube Video (`j7YUD0ZfuRw`)                                      | `publications.ts`, `06-updates.ts`                                                                    | `publications`         | `src/lib/data/publications/featured-video.json`         |
| Operational Functions (9 Mandates)                                          | `profile.ts`, `02-role.ts` (4 pillars)                                                                | `institution`          | `src/lib/data/institution/functions.json`               |

---

## 4. Asset Handling Strategy (Vite Bundler vs Modular JSON)

The repository uses Vite bundler imports for local `.webp` images in `src/routes/(beranda)/sections/.../asset/` and `src/routes/(beranda)/assets/`.
JSON files cannot and must not contain TypeScript `import ... from '*.webp'` statements.

**Solution:**

1. Canonical JSON stores media descriptors with type `'local'` and an asset key (e.g. `"assetKey": "hero-desktop"`, `"assetKey": "role-main-visual"`) or remote URLs with type `'url'`.
2. A dedicated `asset-registry.ts` bridges asset keys to Vite bundler imports.
3. Mappers merge the DTO data with the resolved Vite asset URLs to produce the exact `ImageMedia` shapes required by existing `.svelte` components.
