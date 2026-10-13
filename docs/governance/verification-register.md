# Verification Register (Doubt-Driven Development)

**Project:** Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru
**Methodology:** Doubt-Driven Development (DDD) & Evidence-First Validation
**Last Updated:** 2026-10-13
**Status:** Baseline Registered (Gate T1 Pass)

---

## 1. Principles of Verification

1. **Evidence-First**: No fact is assumed true merely because it exists in legacy frontend code.
2. **Transparent Preservation**: Data with known discrepancies or unverified status is preserved transparently in the baseline and tagged accordingly, NOT altered speculatively.
3. **Status Classification**:
   - `verified`: Corroborated with published official regulatory/statutory source.
   - `source_listed`: Associated with a listed URL or institutional reference, awaiting authoritative corroboration.
   - `pending_review`: Reasonable claim requiring official confirmation from Balmon Pekanbaru stakeholders.
   - `conflict`: Contradiction detected between two files or official notices within the project repository.
   - `unverified`: Asset, metric, or statement without verifiable documentation.

---

## 2. Verification Register Table

| ID            | Domain               | Field                                    | Existing Value                                                                           | Source File                                         | Evidence                                                                                         | Discrepancy / Observation                                                                                                    | Risk   | Status           | Required Action                                                                                              |
| ------------- | -------------------- | ---------------------------------------- | ---------------------------------------------------------------------------------------- | --------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------- | ------ | ---------------- | ------------------------------------------------------------------------------------------------------------ |
| `VR-INST-001` | `institution`        | `organization.leaders[0]`                | "Toninotito, S.T., M.T." (Plt. Kepala Balmon)                                            | `src/lib/content/profile.ts`                        | News article `news-kabalmon-pekanbaru-2026` mentions "Nikolas, S.T., M.H." dilantik Agustus 2026 | `profile.ts` lists Plt. Toninotito while news states Nikolas dilantik as definitive Head                                     | High   | `conflict`       | Retain baseline value in `organization.json`; flag for stakeholder sign-off prior to production API release. |
| `VR-INST-002` | `institution`        | `organization.leaders[2]`                | "Toninotito, S.T., M.T." (Ketua Tim Monitoring & Penertiban)                             | `src/lib/content/profile.ts`                        | Internal organizational structure                                                                | Same person holds Plt. Kepala and Ketua Tim Monitoring simultaneously                                                        | Low    | `source_listed`  | Normal civil service arrangement when acting head; retain baseline.                                          |
| `VR-COV-001`  | `coverage`           | `territory.areaKm2`                      | "89.935,90 km²" (profile) vs "89.936 km²" (coverage) vs sum of districts (86.498,84 km²) | `profile.ts`, `04-coverage.ts`                      | BPS Riau 2024 / Kemendagri                                                                       | Profile rounds to 89.935,90 while coverage rounds to 89.936; district sum differs slightly due to marine territorial waters  | Medium | `conflict`       | Retain explicit source values per file; do not alter numbers silently in JSON. Document in DTO metadata.     |
| `VR-COV-002`  | `coverage`           | `totalIsr` vs `monitoredIsr`             | 784 monitored ISR vs 969 total ISR across 12 districts                                   | `04-coverage.ts`, `05-performance.ts`               | LAKIP Balmon Pekanbaru 2025                                                                      | 784 is monitored ISR across 12 districts; 969 is total active ISR registered                                                 | Low    | `verified`       | Clarified in contract schemas (`monitoredIsr` vs `totalIsr`).                                                |
| `VR-PERF-001` | `performance`        | `slaResponse`                            | "Maks. 1x24 Jam Penanganan Gangguan"                                                     | `profile.ts`, `03-services.ts`, `05-performance.ts` | LAKIP 2025 citation                                                                              | Standard Operating Procedure (SOP) response window vs completion window                                                      | Medium | `source_listed`  | Retain baseline text; flag in API contract as institutional target SLA.                                      |
| `VR-PERF-002` | `performance`        | `statistics.chart`                       | SVG paths representing 92% SLA availability                                              | `05-performance.ts`                                 | Static bezier curves (`areaPath`, `linePath`)                                                    | Visual illustration curve, not a dynamic live database time-series                                                           | Medium | `unverified`     | Mark SVG data as presentation-only in mapper; retain for 100% visual parity.                                 |
| `VR-PERF-003` | `performance`        | `publicInformation.surveyReport`         | `lap-survei-kepuasan-upt-pekanbaru` lookup                                               | `05-performance.ts`                                 | Document catalog in `public-info.ts`                                                             | ID was missing from `publicDocumentsData`, resulting in runtime `undefined` / `null`                                         | Low    | `conflict`       | Document was absent from catalog; preserve `surveyReport: null` in baseline mapper for zero regression.      |
| `VR-SERV-001` | `services`           | `officialServiceLinks` vs `servicesData` | 8 Sarpel links vs 4 internal service catalog items                                       | `services.ts`, `03-services.ts`                     | Linktree Sarpel (`linktr.ee/sarpel.balmon.pku`)                                                  | 8 links are external portals (e-Licensing, Billing, Trouble Ticket, etc.); 4 catalog items are internal informational guides | Low    | `verified`       | Both retained and classified into distinct canonical schemas (`catalog.json` and `portals.json`).            |
| `VR-PUB-001`  | `public_information` | `ppidData.contact`                       | Central Komdigi contact (`Gedung B Lantai 1, Jakarta Pusat`)                             | `src/lib/content/public-info.ts`                    | ePPID Kemkomdigi portal                                                                          | PPID contact points to Central Ministry ePPID rather than local Balmon desk                                                  | Medium | `source_listed`  | Accurate for central PPID escalation; local Balmon desk information to be added once officially issued.      |
| `VR-PUB-002`  | `public_information` | `layanan-sosialisasi-2026`               | Google Drive folder link                                                                 | `src/lib/content/public-info.ts`                    | Linktree Sarpel reference                                                                        | Third-party cloud storage folder link; active as of baseline                                                                 | Low    | `source_listed`  | Preserved in `documents.json`.                                                                               |
| `VR-PUBL-001` | `publications`       | `featuredSpectrumVideo`                  | YouTube ID `j7YUD0ZfuRw`                                                                 | `src/lib/content/publications.ts`                   | Official Ditjen SDPPI/Komdigi YouTube channel                                                    | Video covers "Operasi Langit Bersih"                                                                                         | Low    | `verified`       | Active public video; preserved in `featured-video.json`.                                                     |
| `VR-CONT-001` | `contacts`           | `serviceHours`                           | "08.00 – 16.00 WIB"                                                                      | `src/lib/content/contact.ts`                        | Profile page & office schedule                                                                   | Sarpel linktree mentions WhatsApp service hours ending at 15.30 WIB                                                          | Low    | `pending_review` | Retain 08.00 – 16.00 WIB baseline as primary office schedule; flag WhatsApp hours in DTO metadata.           |

---

## 3. Governance Policy for Future API Transition

When the backend REST API is activated in future phases:

1. Fields marked `conflict` or `pending_review` will be reconciled through administrative database inputs verified by Balmon Pekanbaru.
2. The frontend Static Repository fallback must never overwrite verified live API data with unverified static snapshots.
3. Every API response will include a `SourceReferenceDTO` and `VerificationStatus` enum to transparently indicate provenance to consumers.

---

## 4. Task 12 Verification Gates Record (API Provider Switching)

| Gate       | Description                              | Target                                                          | Result   | Evidence / Verification Method                                           |
| ---------- | ---------------------------------------- | --------------------------------------------------------------- | -------- | ------------------------------------------------------------------------ |
| **T12-01** | Repository Interface Audit               | 8 Domain Readers return `Promise<DTO>`                          | **PASS** | `src/lib/repositories/interfaces/index.ts`, Vitest test passed           |
| **T12-02** | Environment Configuration Validation     | Strict validation of `'static' \| 'api'` & URL guard            | **PASS** | `src/lib/config/data-source.ts`, test suite verified                     |
| **T12-03** | Default Static Mode Invariant            | All 8 domains default to `static`                               | **PASS** | `.env.example`, `getDataSourceConfig()`, test suite verified             |
| **T12-04** | Pilot A: Contacts Provider Switching     | Real mock HTTP fetch, schema validation, legacy view-model      | **PASS** | `ApiContactsRepository`, `/kontak` and `(beranda)` Section 07 wired      |
| **T12-05** | Pilot B: Publications Provider Switching | Real mock HTTP fetch, dynamic slug `/berita/[slug]`             | **PASS** | `ApiPublicationsRepository`, `/publikasi`, `/edukasi`, `(beranda)` wired |
| **T12-06** | Mixed-Mode Isolation                     | Simultaneous API & Static domains without cross-leakage         | **PASS** | Vitest test verified: Contacts & Pubs hit HTTP, Services & Cov read JSON |
| **T12-07** | API URL & Query Contract                 | Base URL + endpoint + query params (`limit`, `category`)        | **PASS** | `ApiClient.buildUrl()` verified in test suite                            |
| **T12-08** | Response Runtime Schema Validation       | JSON Schema Draft 2020-12 validation & `ContractViolationError` | **PASS** | `src/lib/contracts/validator.ts`, rejected malformed payload             |
| **T12-09** | HTTP Error Handling                      | 404 handled as `undefined`, 500 throws `HttpError`              | **PASS** | `ApiClient` & `ApiPublicationsRepository` tests passed                   |
| **T12-10** | Timeout and Abort Handling               | Configurable timeout triggers `TimeoutError`                    | **PASS** | `AbortController` in `ApiClient`, Vitest test passed                     |
| **T12-11** | Static/API Behavioral Contract Parity    | Methods on both implementations return identical DTO shapes     | **PASS** | TypeScript compiler + interface compliance check                         |
| **T12-12** | Mapper & View-Model Compatibility        | Legacy view-models preserved with 0% breaking changes           | **PASS** | Mappers in `src/lib/mappers/` verified across all routes                 |
| **T12-13** | Dynamic Route Slug Compatibility         | `[slug]` loader retrieves article, entries() generates slugs    | **PASS** | `src/routes/publikasi/berita/[slug]/+page.ts` prerendered cleanly        |
| **T12-14** | SSR/Hydration Consistency                | Universal loaders run cleanly without hydration mismatch        | **PASS** | Prerender SSG build completed with code 0                                |
| **T12-15** | No Direct-Static Bypass                  | Migrated loaders invoke Provider Selector                       | **PASS** | All 11 loaders updated to call Provider Selector                         |
| **T12-16** | JSON Integrity & Task 11 Regression      | All 22 canonical JSONs remain 100% compliant                    | **PASS** | `node scripts/data/validate.js` passed all 5 gates                       |
| **T12-17** | TypeScript / Svelte Check                | 0 errors and 0 warnings                                         | **PASS** | `pnpm check` returned 0 errors and 0 warnings                            |
| **T12-18** | ESLint Code Quality                      | 0 errors and 0 warnings                                         | **PASS** | `pnpm exec eslint .` returned 0 errors                                   |
| **T12-19** | Production Build                         | Full build and prerendering exit code 0                         | **PASS** | `pnpm build` completed successfully in 1m 33s                            |
| **T12-20** | Visual Non-Regression                    | Zero UI redesign, 0 layout shifts, identical components         | **PASS** | UI markup and styling completely preserved                               |
| **T12-21** | Static Rollback Readiness                | Switching back to static restores local JSON with 0 cache       | **PASS** | Vitest test verified immediate rollback                                  |
| **T12-22** | Deployment Readiness Report              | Complete runbook & architecture audit documents                 | **PASS** | Created `docs/architecture/` and `docs/api/` guides                      |
