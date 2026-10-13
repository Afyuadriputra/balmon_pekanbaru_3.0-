# Task 12: Baseline Consumer Audit & Dependency Architecture

**Project**: Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru
**Document**: Baseline Consumer Audit (Task 12, Phase 12.0)
**Standard**: SOLID Architecture, Doubt-Driven Development, OpenAPI 3.1 Alignment
**Date**: 2026-10-13

---

## 1. Executive Summary & Objective

The objective of Task 12 is to transition the frontend architecture of the Balmon Pekanbaru portal from static-only modular JSON coupling to an **API Provider Switching Architecture**.

Under this architecture:

- Each of the **8 functional domains** can independently resolve data either from **local static modular JSON** (`static`) or from an **upstream REST API** (`api`) based on environment configuration.
- The switching mechanism is configured per-domain without altering UI/UX design, layout, markup, visual assets, or component interfaces.
- The default behavior remains 100% `static`, allowing the application to build and run seamlessly in static hosting environments without requiring a running backend.

This audit maps every consumer path, identifies synchronous and asynchronous coupling points, evaluates deployment constraints, and establishes the formal dependency blueprint.

---

## 2. The 8-Domain Architecture Matrix

| Domain Key           | Canonical JSON Sources                                                                                                          | Repository Interfaces     | OpenAPI Endpoints                                                                                                  | Primary Consumers                                                                                          |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ------------------------- | ------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------- |
| `contacts`           | `contacts/office.json`                                                                                                          | `ContactsReader`          | `GET /contacts`                                                                                                    | `/kontak`, `/layanan/pengaduan-gangguan`, Homepage Section 07 (`connect`)                                  |
| `services`           | `services/catalog.json`<br>`services/portals.json`<br>`services/faqs.json`<br>`services/complaint.json`                         | `ServicesReader`          | `GET /services`<br>`GET /services/{slug}`<br>`GET /portals`<br>`GET /faqs`<br>`GET /complaints`                    | `/layanan`, `/layanan/pengaduan-gangguan`, Homepage Section 03 (`services`)                                |
| `public_information` | `public_information/documents.json`<br>`public_information/ppid.json`                                                           | `PublicInformationReader` | `GET /documents`<br>`GET /documents/{id}`<br>`GET /ppid`                                                           | `/informasi-publik`, `/informasi-publik/ppid`, Homepage Section 02 (`role`)                                |
| `publications`       | `publications/articles.json`<br>`publications/education.json`<br>`publications/featured-video.json`                             | `PublicationsReader`      | `GET /articles`<br>`GET /articles/{slug}`<br>`GET /education`<br>`GET /education/{slug}`                           | `/publikasi`, `/publikasi/berita`, `/publikasi/berita/[slug]`, `/edukasi`, Homepage Section 06 (`updates`) |
| `institution`        | `institution/profile.json`<br>`institution/functions.json`<br>`institution/organization.json`<br>`institution/legal-bases.json` | `InstitutionReader`       | `GET /institution`<br>`GET /institution/functions`<br>`GET /institution/leaders`<br>`GET /institution/legal-bases` | `/profil`, Homepage Section 02 (`role`)                                                                    |
| `coverage`           | `coverage/districts.json`<br>`coverage/spectrum-applications.json`<br>`coverage/summary.json`                                   | `CoverageReader`          | `GET /coverage`<br>`GET /coverage/districts`<br>`GET /coverage/spectrum-applications`                              | Homepage Section 04 (`coverage`)                                                                           |
| `performance`        | `performance/metrics-2025.json`<br>`performance/distribution-2025.json`                                                         | `PerformanceReader`       | `GET /performance`                                                                                                 | Homepage Section 05 (`performance`)                                                                        |
| `site_content`       | `site_content/hero.json`<br>`site_content/homepage.json`                                                                        | `SiteContentReader`       | `GET /site-content/homepage`                                                                                       | Homepage Section 01 (`intro`), Section 02, 06, 07 editorial wrappers                                       |

---

## 3. Route Consumer Dependency Map

The dependency chain for each route follows the canonical flow:
`Route -> SvelteKit Loader (+page.ts) -> Provider Selector -> Selected Repository (Static or API) -> Mapper -> View-Model -> .svelte Component`

### 3.1 Homepage: `/` (`src/routes/(beranda)`)

- **Loader**: `src/routes/(beranda)/+page.ts`
- **Component**: `src/routes/(beranda)/+page.svelte`
- **Sub-components**:
  - `sections/01-intro/Screen.svelte` (receives `data.intro`)
  - `sections/02-role/Screen.svelte` (receives `data.role`)
  - `sections/03-services/Screen.svelte` (receives `data.services`)
  - `sections/04-coverage/Screen.svelte` (receives `data.coverage`)
  - `sections/05-performance/Screen.svelte` (receives `data.performance`)
  - `sections/06-updates/Screen.svelte` (receives `data.updates`)
  - `sections/07-connect/Screen.svelte` (receives `data.connect`)
- **Audit Findings**:
  - In Task 11, `src/routes/(beranda)/+page.ts` imported statically evaluated objects from `data/01-intro.ts` through `data/07-connect.ts`.
  - In Task 12, to allow domain switching (specifically Pilot A `contacts` and Pilot B `publications`), the homepage loader must resolve domain data through the Provider Selector asynchronously so that active API data flows into `data.updates` and `data.connect`.

### 3.2 Contact Page: `/kontak`

- **Loader**: `src/routes/kontak/+page.ts`
- **Component**: `src/routes/kontak/+page.svelte`
- **View-Model Shape**: `ContactData`
- **Data Flow**: `load({ fetch }) -> getContactsRepository({ fetch }) -> getOfficeContact() -> mapOfficeContactToLegacy() -> data.contact`

### 3.3 Services Page: `/layanan`

- **Loader**: `src/routes/layanan/+page.ts`
- **Component**: `src/routes/layanan/+page.svelte`
- **View-Model Shape**: `{ services: ServiceItem[], faq: FaqItem[], portals?: PortalItem[] }`
- **Audit Findings**:
  - `+page.svelte` had a direct call `getOfficialServiceLinks()` from `$lib/content/services`.
  - Wiring `portals` through the loader ensures that when `services=api`, portals are fetched from the API and injected via `data.portals`.

### 3.4 Interference Complaints Page: `/layanan/pengaduan-gangguan`

- **Loader**: `src/routes/layanan/pengaduan-gangguan/+page.ts`
- **Component**: `src/routes/layanan/pengaduan-gangguan/+page.svelte`
- **View-Model Shape**: `{ complaint: ComplaintInfo, contact: ContactData }`
- **Data Flow**: Combines `ServicesReader.getComplaintInfo()` and `ContactsReader.getOfficeContact()`.

### 3.5 Institutional Profile: `/profil`

- **Loader**: `src/routes/profil/+page.ts`
- **Component**: `src/routes/profil/+page.svelte`
- **View-Model Shape**: `{ profile: ProfileData }`
- **Data Flow**: `InstitutionReader.getProfile()`, `getFunctions()`, `getLeaders()`, `getLegalBases()` mapped to legacy profile view-model.

### 3.6 Public Information: `/informasi-publik`

- **Loader**: `src/routes/informasi-publik/+page.ts`
- **Component**: `src/routes/informasi-publik/+page.svelte`
- **View-Model Shape**: `{ info: PublicInfoData, documents: PublicDocument[] }`
- **Data Flow**: `PublicInformationReader.getDocuments()`, `getPpidInfo()`.

### 3.7 PPID Information: `/informasi-publik/ppid`

- **Loader**: `src/routes/informasi-publik/ppid/+page.ts`
- **Component**: `src/routes/informasi-publik/ppid/+page.svelte`
- **View-Model Shape**: `{ ppid: PpidData }`
- **Data Flow**: `PublicInformationReader.getPpidInfo()`.

### 3.8 Publications Overview: `/publikasi`

- **Loader**: `src/routes/publikasi/+page.ts`
- **Component**: `src/routes/publikasi/+page.svelte`
- **View-Model Shape**: `{ latestNews: NewsArticle[], educationTopics: EducationTopic[] }`
- **Data Flow**: `PublicationsReader.getArticles(3)`, `getEducationTopics()`.

### 3.9 News List: `/publikasi/berita`

- **Loader**: `src/routes/publikasi/berita/+page.ts`
- **Component**: `src/routes/publikasi/berita/+page.svelte`
- **View-Model Shape**: `{ articles: NewsArticle[] }`
- **Data Flow**: `PublicationsReader.getArticles()`.

### 3.10 News Detail: `/publikasi/berita/[slug]`

- **Loader**: `src/routes/publikasi/berita/[slug]/+page.ts`
- **Component**: `src/routes/publikasi/berita/[slug]/+page.svelte`
- **View-Model Shape**: `{ article: NewsArticle }`
- **Data Flow**: `PublicationsReader.getArticleBySlug(params.slug)`. Returns 404 if not found.
- **Prerender Entry Generator**: `entries()` iterates through available article slugs.

### 3.11 Education Page: `/edukasi`

- **Loader**: `src/routes/edukasi/+page.ts`
- **Component**: `src/routes/edukasi/+page.svelte`
- **View-Model Shape**: `{ topics: EducationTopic[] }`
- **Data Flow**: `PublicationsReader.getEducationTopics()`.

---

## 4. Shell & Layout Components Audit

- `src/routes/+layout.svelte`: Shell container, responsive header/navbar, footer, Lenis smooth scroll, mobile navigation.
- `src/routes/_shell/Navbar.svelte`, `Brand.svelte`, `MegaMenu.svelte`, `MobileNav.svelte`, `Footer.svelte`, `ComplaintCTA.svelte`:
  - **Audit Finding**: None of these shell components directly query dynamic domain repositories or JSON content.
  - Social media and navigation links are declared in `src/routes/_shell/data/navigation.ts` or scoped constants in `Footer.svelte`.
  - Zero direct coupling to backend APIs; layout integrity is completely isolated and preserved.

---

## 5. Deployment & Runtime Evaluation

1. **Framework & Adapter**:
   - SvelteKit 2.63.0 + Vite 8.0.16.
   - Adapter configured: `@sveltejs/adapter-auto`.
   - All 11 route loaders currently specify `export const prerender = true`.
2. **SSG vs SSR Implications**:
   - When all domains are set to `static`, the site builds as a 100% static site via prerendering.
   - When a domain is switched to `api`:
     - **Build-time SSG**: If environment variables point to a live or mock API at build time, SvelteKit prerenders static HTML snapshots using data fetched during `pnpm build`.
     - **Client-Side Hydration & CSR**: Universal loaders (`+page.ts`) run on both SSR and CSR navigation. When navigating on the client, SvelteKit calls the loader using browser `fetch`. Therefore:
       - No server-only dependencies (`$lib/server`) may be imported into universal loaders.
       - Base URL configuration must be client-safe.
       - Responses must handle CORS and network availability cleanly.
3. **SSG Safety Guardrails**:
   - `export const prerender = true` is preserved on all pages.
   - For dynamic routes like `[slug]`, `entries()` must resolve slugs from the active provider.

---

## 6. Audit Gate 12.0 Verdict

- [x] All 8 domains and 22 JSON canonical sources audited.
- [x] All 11 route loaders and their consumers identified.
- [x] Shell and layout components verified free of hardcoded dynamic couplings.
- [x] Compatibility layers (`$lib/content/*.ts` and `(beranda)/data/*.ts`) identified for seamless view-model preservation.
- [x] Deployment strategy and SSG/CSR boundary confirmed.

**Gate 12.0 Status: PASS**
