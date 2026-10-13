# Data Mapping Specification: TypeScript to Modular JSON & DTO Contracts

**Project:** Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru
**Architectural Pattern:** Modular JSON → Validated DTO → Static Repository → View-Model Mapper → SvelteKit 5
**Version:** 1.0.0
**Date:** 2026-10-13
**Status:** Canonical Baseline Specification

---

## 1. Domain Division & Canonical JSON Targets

The 14 legacy TypeScript content and homepage data files are mapped into 8 canonical domain modules:

| Domain ID | Canonical JSON Directory | Target JSON Files | Primary Purpose |
|---|---|---|---|
| `contacts` | `src/lib/data/contacts/` | `office.json` | Physical address, phone, email, WhatsApp, maps, service hours, social media |
| `services` | `src/lib/data/services/` | `catalog.json`, `portals.json`, `faqs.json`, `complaint.json` | 4 core service catalog items, 8 external portal links, FAQs, harmful interference complaint workflow |
| `public_information` | `src/lib/data/public_information/` | `documents.json`, `ppid.json` | Public regulations, legal documents, LAKIP reports, PPID structure and procedures |
| `publications` | `src/lib/data/publications/` | `articles.json`, `education.json`, `featured-video.json` | News articles, educational spectrum topics, featured YouTube video |
| `institution` | `src/lib/data/institution/` | `profile.json`, `functions.json`, `organization.json`, `legal-bases.json` | Vision, missions, 9 statutory functions, leadership team, legal foundations |
| `coverage` | `src/lib/data/coverage/` | `districts.json`, `spectrum-applications.json`, `summary.json` | 12 Riau districts, spectrum user sectors, territorial metrics |
| `performance` | `src/lib/data/performance/` | `metrics-2025.json`, `distribution-2025.json`, `reports.json` | LAKIP 2025 metrics, SMFR availability SLA, public service output distribution |
| `site_content` | `src/lib/data/site_content/` | `hero.json`, `homepage.json` | Editorial headlines, slogan, quick access tiles, CTAs, navigation cards |

---

## 2. Field-Level Source-to-Target Mapping Table

| File | Export/Object | Field Path | Existing Type | Existing Value | Classification | Domain Owner | Target JSON | DTO Field | Transformation | Consumers | Evidence / Note |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `contact.ts` | `contactData` | `officeName` | `string` | "Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru" | `BACKEND_DOMAIN` | `contacts` | `contacts/office.json` | `officeName` | Direct copy | `kontak/+page.ts`, `services.ts`, `07-connect.ts` | Verified official name |
| `contact.ts` | `contactData` | `parentAgency` | `string` | "Kementerian Komunikasi dan Digital Republik Indonesia" | `BACKEND_DOMAIN` | `contacts` | `contacts/office.json` | `parentAgency` | Direct copy | `kontak/+page.ts` | Verified official parent agency |
| `contact.ts` | `contactData` | `address.text` | `string` | "Jl. Soekarno - Hatta No. 244, Arengka Atas..." | `BACKEND_DOMAIN` | `contacts` | `contacts/office.json` | `address.street` | Key normalized | `kontak/+page.ts`, `07-connect.ts` | Verified physical office address |
| `contact.ts` | `contactData` | `address.city` | `string` | "Pekanbaru" | `BACKEND_DOMAIN` | `contacts` | `contacts/office.json` | `address.city` | Direct copy | `kontak/+page.ts` | Verified |
| `contact.ts` | `contactData` | `address.postalCode` | `string` | "28125" | `BACKEND_DOMAIN` | `contacts` | `contacts/office.json` | `address.postalCode` | Direct copy | `kontak/+page.ts`, `07-connect.ts` | Verified postal code |
| `contact.ts` | `contactData` | `address.directions` | `string` | "Berada di jalur utama Soekarno-Hatta..." | `BACKEND_DOMAIN` | `contacts` | `contacts/office.json` | `address.directions` | Direct copy | `kontak/+page.ts`, `07-connect.ts` | Office landmark note |
| `contact.ts` | `contactData` | `phone.label` | `string` | "(0761) 65735" | `BACKEND_DOMAIN` | `contacts` | `contacts/office.json` | `phone.display` | Direct copy | `kontak/+page.ts`, `07-connect.ts`, `services.ts` | Fixed landline |
| `contact.ts` | `contactData` | `phone.href` | `string` | "tel:+6276165735" | `DERIVED` | `contacts` | `contacts/office.json` | `phone.uri` | Direct copy | `kontak/+page.ts`, `07-connect.ts` | Standard tel: URI scheme |
| `contact.ts` | `contactData` | `whatsapp.label` | `string` | "0811-7512-748" | `BACKEND_DOMAIN` | `contacts` | `contacts/office.json` | `whatsapp.display` | Direct copy | `kontak/+page.ts`, `07-connect.ts`, `03-services.ts` | Official WAYAN hotline |
| `contact.ts` | `contactData` | `whatsapp.href` | `string` | WhatsApp API deep link | `DERIVED` | `contacts` | `contacts/office.json` | `whatsapp.uri` | Direct copy | `03-services.ts`, `services.ts` | API URI scheme |
| `contact.ts` | `contactData` | `email.label` | `string` | "upt_pekanbaru@postel.go.id" | `BACKEND_DOMAIN` | `contacts` | `contacts/office.json` | `email.display` | Direct copy | `kontak/+page.ts`, `07-connect.ts` | Verified domain postel.go.id |
| `contact.ts` | `contactData` | `email.href` | `string` | "mailto:upt_pekanbaru@postel.go.id" | `DERIVED` | `contacts` | `contacts/office.json` | `email.uri` | Direct copy | `kontak/+page.ts`, `07-connect.ts` | mailto: URI scheme |
| `contact.ts` | `contactData` | `serviceHours.*` | `object` | Days, time, note | `BACKEND_DOMAIN` | `contacts` | `contacts/office.json` | `serviceHours.*` | Direct copy | `kontak/+page.ts`, `03-services.ts`, `07-connect.ts` | Recorded in Verification Register |
| `contact.ts` | `contactData` | `map.latitude` | `number` | `0.4410711688313704` | `BACKEND_DOMAIN` | `contacts` | `contacts/office.json` | `location.latitude` | Direct copy | `kontak/+page.ts`, `07-connect.ts` | Geographic coordinate |
| `contact.ts` | `contactData` | `map.longitude` | `number` | `101.42136007621846` | `BACKEND_DOMAIN` | `contacts` | `contacts/office.json` | `location.longitude` | Direct copy | `kontak/+page.ts`, `07-connect.ts` | Geographic coordinate |
| `contact.ts` | `contactData` | `map.googleMapsEmbedUrl` | `string` | Google Maps iframe embed | `DERIVED` | `contacts` | `contacts/office.json` | `location.embedUrl` | Direct copy | `kontak/+page.ts`, `07-connect.ts` | Embed URL |
| `contact.ts` | `contactData` | `socials.instagram` | `object` | @balmon_pekanbaru & URL | `BACKEND_DOMAIN` | `contacts` | `contacts/office.json` | `socials.instagram` | Direct copy | `kontak/+page.ts`, `07-connect.ts` | Verified Instagram |
| `services.ts` | `officialServiceUrls` | `*` | `object` | 8 portal URLs | `BACKEND_DOMAIN` | `services` | `services/portals.json` | `items[].url` | Normalized into portal list | `services.ts`, `03-services.ts` | Sarpel Linktree baseline |
| `services.ts` | `officialServiceLinks` | `*` | `array` | 8 official portal links | `BACKEND_DOMAIN` | `services` | `services/portals.json` | `items[]` | Direct copy into JSON | `layanan/+page.svelte`, `layanan/+page.ts` | 8 Sarpel links |
| `services.ts` | `servicesData` | `[0..3]` | `array` | 4 Core services | `BACKEND_DOMAIN` | `services` | `services/catalog.json` | `items[]` | Direct copy into JSON | `layanan/+page.ts`, `03-services.ts` | 4 existing catalog items |
| `services.ts` | `complaintData` | `*` | `object` | Harmful interference procedure | `BACKEND_DOMAIN` | `services` | `services/complaint.json` | `*` | Direct copy into JSON | `layanan/pengaduan-gangguan/+page.ts`, `03-services.ts` | Procedure and channels |
| `services.ts` | `serviceFaqData` | `[0..3]` | `array` | 4 FAQs | `BACKEND_DOMAIN` | `services` | `services/faqs.json` | `items[]` | Direct copy into JSON | `layanan/+page.ts` | 4 FAQ questions |
| `public-info.ts` | `publicDocumentsData` | `[0..9]` | `array` | 10 Documents | `BACKEND_DOMAIN` | `public_information` | `public_information/documents.json` | `items[]` | Direct copy into JSON | `informasi-publik/+page.ts`, `05-performance.ts` | Document catalog |
| `public-info.ts` | `ppidData` | `*` | `object` | PPID contact, rights, procedures | `BACKEND_DOMAIN` | `public_information` | `public_information/ppid.json` | `*` | Direct copy into JSON | `informasi-publik/ppid/+page.ts`, `05-performance.ts` | Central PPID info |
| `publications.ts` | `newsArticles` | `[0..7]` | `array` | 8 News articles | `BACKEND_DOMAIN` | `publications` | `publications/articles.json` | `items[]` | Direct copy into JSON | `publikasi/+page.ts`, `06-updates.ts` | 8 published articles |
| `publications.ts` | `educationTopics` | `[0..6]` | `array` | 7 Educational topics | `BACKEND_DOMAIN` | `publications` | `publications/education.json` | `items[]` | Direct copy into JSON | `edukasi/+page.ts` | 7 topics |
| `publications.ts` | `featuredSpectrumVideo` | `*` | `object` | YouTube `j7YUD0ZfuRw` | `BACKEND_DOMAIN` | `publications` | `publications/featured-video.json` | `*` | Direct copy into JSON | `publications.ts`, `06-updates.ts` | YouTube video metadata |
| `profile.ts` | `profileData` | `vision`, `missions` | `string`, `string[]` | Official vision and missions | `BACKEND_DOMAIN` | `institution` | `institution/profile.json` | `vision`, `missions` | Direct copy into JSON | `profil/+page.ts` | Asta Cita aligned |
| `profile.ts` | `profileData` | `functions` | `OperationalFunction[]` | 9 Mandated functions | `BACKEND_DOMAIN` | `institution` | `institution/functions.json` | `items[]` | Direct copy into JSON | `profil/+page.ts` | PM Kominfo 1/2022 |
| `profile.ts` | `profileData` | `legalBasis` | `string[]` | 6 Legal bases | `BACKEND_DOMAIN` | `institution` | `institution/legal-bases.json` | `items[]` | Direct copy into JSON | `profil/+page.ts` | Statutory regulations |
| `profile.ts` | `profileData` | `organization` | `object` | Title, desc, 5 leaders | `BACKEND_DOMAIN` | `institution` | `institution/organization.json` | `*` | Direct copy into JSON | `profil/+page.ts` | Flagged in Verification Register |
| `04-coverage.ts` | `coverage` | `workRegion.districts` | `DistrictCoverage[]` | 12 Riau districts | `BACKEND_DOMAIN` | `coverage` | `coverage/districts.json` | `items[]` | Direct copy into JSON | `04-coverage.ts` | LAKIP 2025 breakdown |
| `04-coverage.ts` | `coverage` | `spectrumContext.items` | `SpectrumApplication[]` | 6 Sector applications | `BACKEND_DOMAIN` | `coverage` | `coverage/spectrum-applications.json` | `items[]` | Direct copy into JSON | `04-coverage.ts` | Sector context |
| `04-coverage.ts` | `coverage` | `workRegion.statistics` | `array` | 10 Kab, 2 Kota, 100%, 89.936 km² | `BACKEND_DOMAIN` | `coverage` | `coverage/summary.json` | `statistics` | Direct copy into JSON | `04-coverage.ts`, `profile.ts` | Summary statistics |
| `05-performance.ts` | `performance` | `statistics.metrics` | `array` | 784 ISR, 6.360 inspeksi, 100%, 3.92 | `BACKEND_DOMAIN` | `performance` | `performance/metrics-2025.json` | `metrics` | Direct copy into JSON | `05-performance.ts`, `profile.ts` | LAKIP 2025 highlights |
| `05-performance.ts` | `performance` | `statistics.chart` | `object` | SLA SMFR 92% availability | `BACKEND_DOMAIN` | `performance` | `performance/metrics-2025.json` | `chart` | Metadata to JSON, SVG to mapper/static | `05-performance.ts` | Preserved in baseline |
| `05-performance.ts` | `performance` | `statistics.distribution` | `object` | Output: SPP 175, UNAR 101, MOTS 97, Piutang 78 | `BACKEND_DOMAIN` | `performance` | `performance/distribution-2025.json` | `*` | Direct copy into JSON | `05-performance.ts` | LAKIP 2025 output |
| `01-intro.ts` | `hero` | `eyebrow`, `title`, `description`, `action`, `slogan` | `object` | Hero text & slogans | `BACKEND_DOMAIN` | `site_content` | `site_content/hero.json` | `*` | Direct copy into JSON | `01-intro.ts` | Editorial intro |
| `01-intro.ts` | `quickAccess` | `[0..3]` | `array` | 4 Quick access cards | `BACKEND_DOMAIN` | `site_content` | `site_content/homepage.json` | `quickAccess` | Direct copy into JSON | `01-intro.ts` | Homepage navigation |
| `01-intro.ts` | `homeMeta` | `title`, `description` | `object` | SEO metadata | `FRONTEND_CONFIGURATION` | `site_content` | `site_content/homepage.json` | `meta` | Direct copy into JSON | `01-intro.ts`, `+page.svelte` | Page metadata |

---

## 3. View-Model Mappers Strategy

To ensure zero breaking changes in Svelte components, each route view-model retains its exact TypeScript shape via dedicated mappers:
- `mapOfficeContactToLegacy(dto: OfficeContactDTO): ContactData`
- `mapServicesToLegacy(catalogDTO, portalsDTO, faqsDTO, complaintDTO)`
- `mapDocumentsToLegacy(documentsDTO, ppidDTO)`
- `mapPublicationsToLegacy(articlesDTO, educationDTO, videoDTO)`
- `mapInstitutionToLegacy(profileDTO, functionsDTO, orgDTO, legalDTO)`
- `mapCoverageToLegacy(districtsDTO, applicationsDTO, summaryDTO)`
- `mapPerformanceToLegacy(metricsDTO, distributionDTO)`
- `mapSiteContentToLegacy(heroDTO, homepageDTO, assets)`

This guarantees that `src/lib/content/*.ts` and `src/routes/(beranda)/data/*.ts` preserve 100% API and type compatibility for all components and load functions.
