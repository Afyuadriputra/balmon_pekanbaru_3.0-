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

| ID | Domain | Field | Existing Value | Source File | Evidence | Discrepancy / Observation | Risk | Status | Required Action |
|---|---|---|---|---|---|---|---|---|---|
| `VR-INST-001` | `institution` | `organization.leaders[0]` | "Toninotito, S.T., M.T." (Plt. Kepala Balmon) | `src/lib/content/profile.ts` | News article `news-kabalmon-pekanbaru-2026` mentions "Nikolas, S.T., M.H." dilantik Agustus 2026 | `profile.ts` lists Plt. Toninotito while news states Nikolas dilantik as definitive Head | High | `conflict` | Retain baseline value in `organization.json`; flag for stakeholder sign-off prior to production API release. |
| `VR-INST-002` | `institution` | `organization.leaders[2]` | "Toninotito, S.T., M.T." (Ketua Tim Monitoring & Penertiban) | `src/lib/content/profile.ts` | Internal organizational structure | Same person holds Plt. Kepala and Ketua Tim Monitoring simultaneously | Low | `source_listed` | Normal civil service arrangement when acting head; retain baseline. |
| `VR-COV-001` | `coverage` | `territory.areaKm2` | "89.935,90 km²" (profile) vs "89.936 km²" (coverage) vs sum of districts (86.498,84 km²) | `profile.ts`, `04-coverage.ts` | BPS Riau 2024 / Kemendagri | Profile rounds to 89.935,90 while coverage rounds to 89.936; district sum differs slightly due to marine territorial waters | Medium | `conflict` | Retain explicit source values per file; do not alter numbers silently in JSON. Document in DTO metadata. |
| `VR-COV-002` | `coverage` | `totalIsr` vs `monitoredIsr` | 784 monitored ISR vs 969 total ISR across 12 districts | `04-coverage.ts`, `05-performance.ts` | LAKIP Balmon Pekanbaru 2025 | 784 is monitored ISR across 12 districts; 969 is total active ISR registered | Low | `verified` | Clarified in contract schemas (`monitoredIsr` vs `totalIsr`). |
| `VR-PERF-001` | `performance` | `slaResponse` | "Maks. 1x24 Jam Penanganan Gangguan" | `profile.ts`, `03-services.ts`, `05-performance.ts` | LAKIP 2025 citation | Standard Operating Procedure (SOP) response window vs completion window | Medium | `source_listed` | Retain baseline text; flag in API contract as institutional target SLA. |
| `VR-PERF-002` | `performance` | `statistics.chart` | SVG paths representing 92% SLA availability | `05-performance.ts` | Static bezier curves (`areaPath`, `linePath`) | Visual illustration curve, not a dynamic live database time-series | Medium | `unverified` | Mark SVG data as presentation-only in mapper; retain for 100% visual parity. |
| `VR-PERF-003` | `performance` | `publicInformation.surveyReport` | `lap-survei-kepuasan-upt-pekanbaru` lookup | `05-performance.ts` | Document catalog in `public-info.ts` | ID was missing from `publicDocumentsData`, resulting in runtime `undefined` / `null` | Low | `conflict` | Document was absent from catalog; preserve `surveyReport: null` in baseline mapper for zero regression. |
| `VR-SERV-001` | `services` | `officialServiceLinks` vs `servicesData` | 8 Sarpel links vs 4 internal service catalog items | `services.ts`, `03-services.ts` | Linktree Sarpel (`linktr.ee/sarpel.balmon.pku`) | 8 links are external portals (e-Licensing, Billing, Trouble Ticket, etc.); 4 catalog items are internal informational guides | Low | `verified` | Both retained and classified into distinct canonical schemas (`catalog.json` and `portals.json`). |
| `VR-PUB-001` | `public_information` | `ppidData.contact` | Central Komdigi contact (`Gedung B Lantai 1, Jakarta Pusat`) | `src/lib/content/public-info.ts` | ePPID Kemkomdigi portal | PPID contact points to Central Ministry ePPID rather than local Balmon desk | Medium | `source_listed` | Accurate for central PPID escalation; local Balmon desk information to be added once officially issued. |
| `VR-PUB-002` | `public_information` | `layanan-sosialisasi-2026` | Google Drive folder link | `src/lib/content/public-info.ts` | Linktree Sarpel reference | Third-party cloud storage folder link; active as of baseline | Low | `source_listed` | Preserved in `documents.json`. |
| `VR-PUBL-001` | `publications` | `featuredSpectrumVideo` | YouTube ID `j7YUD0ZfuRw` | `src/lib/content/publications.ts` | Official Ditjen SDPPI/Komdigi YouTube channel | Video covers "Operasi Langit Bersih" | Low | `verified` | Active public video; preserved in `featured-video.json`. |
| `VR-CONT-001` | `contacts` | `serviceHours` | "08.00 – 16.00 WIB" | `src/lib/content/contact.ts` | Profile page & office schedule | Sarpel linktree mentions WhatsApp service hours ending at 15.30 WIB | Low | `pending_review` | Retain 08.00 – 16.00 WIB baseline as primary office schedule; flag WhatsApp hours in DTO metadata. |

---

## 3. Governance Policy for Future API Transition

When the backend REST API is activated in future phases:
1. Fields marked `conflict` or `pending_review` will be reconciled through administrative database inputs verified by Balmon Pekanbaru.
2. The frontend Static Repository fallback must never overwrite verified live API data with unverified static snapshots.
3. Every API response will include a `SourceReferenceDTO` and `VerificationStatus` enum to transparently indicate provenance to consumers.
