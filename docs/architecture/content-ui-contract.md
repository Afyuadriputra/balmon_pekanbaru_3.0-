# Balmon Pekanbaru — Content Constraints & UI Resilience Contract

## 00. Status and Purpose

- **Document Version**: 1.0.0
- **Standard**: JSON Schema Draft 2020-12, OpenAPI 3.1, W3C WCAG 2.1 AA
- **Architecture Philosophy**: **Store Complete Data → Validate Semantics → Prepare Presentation → Render Safely.**
- **Scope**: All 8 canonical data domains (`contacts`, `institution`, `services`, `public_information`, `publications`, `coverage`, `performance`, `site_content`), both Static JSON and REST API providers, mappers, and UI consumers.

This contract establishes authoritative boundaries ensuring that content received from static JSON or remote REST APIs never causes unhandled exceptions, visual breakage, document-level horizontal overflow, layout shift, or silent content loss.

---

## 01. Four-Tier Constraint Hierarchy

Every content rule and data constraint belongs strictly to one of four tiers:

```mermaid
flowchart TD
    HC["Tier 1: Hard Constraints (HC)<br/>Technical & Semantic Validation<br/>Action: Hard Reject (ContractViolationError)"] --> SCB["Tier 2: Soft Content Budgets (SCB)<br/>Editorial Length Targets<br/>Action: Warn / Flag (Zero Data Truncation)"]
    SCB --> PC["Tier 3: Presentation Constraints (PC)<br/>CSS & Component Layout Wrapping<br/>Action: Responsive Containment (min-w-0, overflow-wrap)"]
    PC --> OE["Tier 4: Official Exemptions (OE)<br/>Statutory & Legal Entities<br/>Action: Protected from Arbitrary Truncation"]
```

### 1. Tier 1: Hard Constraints (HC)
Technical and semantic invariants enforced at runtime before data enters mappers or components.
- **Enforcement Engine**: Ajv 2020-12 (`validateSchema`, `assertValidContract`, `assertStaticContract`).
- **Enforcement Consequence**: Immediate rejection (`ContractViolationError` with path and reason). In production, triggers graceful error boundaries or safe fallback without corrupting state.
- **Rules**:
  1. **Schema Conformity**: Data structure must strictly match domain schema shapes (`object`, `array`, `string`, `number`, `integer`, `boolean`).
  2. **Required Fields**: Mandatory properties must be present and non-null (unless explicitly marked `["type", "null"]`).
  3. **Identity Uniqueness**: In collections (`articles`, `education`, `documents`, `districts`, `services`), all `id` and `slug` fields must be globally unique within their domain.
  4. **Strict Integer Semantics**: Fields designated as `integer` (e.g., district `population`, `totalIsr`, `monitoredIsr`, `year`, `width`, `height`) must reject fractional values (e.g. `1.5`), `NaN`, and `Infinity`.
  5. **Semantic Numeric Bounds**:
     - Monitored & total counts: `minimum: 0`.
     - Percentage metrics (e.g., SLA, coverage): `minimum: 0.0`, `maximum: 100.0`.
     - Media dimensions (`width`, `height`): `type: "integer"`, `minimum: 1`.
     - Rating metrics (IKM, IPAK): bounded by scale (e.g., `minimum: 0.0`, `maximum: 4.0`).
  6. **Enum Integrity**: Restricted values (e.g., `district.type: ["Kabupaten", "Kota"]`, `serviceCategory`, `documentCategory`) must reject undeclared strings.
  7. **Format and Protocol Safety**:
     - Dates: ISO 8601 `YYYY-MM-DD` (`format: "date"`).
     - URLs: Valid URI format matching `^https?://[^\s]+$`. Dangerous schemes (`javascript:`, `data:`, `file:`) are strictly rejected.

### 2. Tier 2: Soft Content Budgets (SCB)
Editorial length guidelines for content creators and CMS editors.
- **Enforcement Engine**: `getContentWarnings()` in `src/lib/contracts/content-policy.js`.
- **Enforcement Consequence**: Generates non-blocking warnings (`console.warn`, audit logs, CI reporting). **Data is never truncated, altered, or rejected.**
- **Target Editorial Budgets**:
  | File | Path | Max Target (Code Points) | Context |
  |---|---|---|---|
  | `publications/articles.json` | `[].title` | 140 | News card preview heading |
  | `publications/articles.json` | `[].excerpt` | 240 | News card summary |
  | `publications/education.json` | `[].summary` | 240 | Education topic preview |
  | `services/catalog.json` | `[].summary` | 200 | Service catalog card |
  | `public_information/documents.json` | `[].description` | 300 | Document download list |
  | `site_content/hero.json` | `title` (combined) | 90 | Combined Hero heading |
  | `site_content/hero.json` | `description` | 220 | Hero intro description |
  | `site_content/hero.json` | `action.label` | 35 | Hero CTA button |
  | `site_content/homepage.json` | `finalCTA.actionLabel` | 35 | Footer CTA button |
  | `services/complaint.json` | `actionLabel` | 35 | Complaint CTA button |

### 3. Tier 3: Presentation Constraints (PC)
CSS and component styling rules ensuring the UI renders varying text lengths safely across all screen sizes (320px to 4K).
- **Core CSS Rules** (enforced in `src/lib/internal.css` and Tailwind utility classes):
  1. **Overflow Wrap**: All typographic elements (`h1, h2, h3, h4, p, li, dd, a, figcaption`) must declare `overflow-wrap: anywhere;` to break long continuous unbroken tokens (e.g. URLs or non-spaced compound technical terms) without clipping.
  2. **Flex & Grid Deflation**: Child elements inside flexbox and grid containers must specify `min-width: 0;` and `max-width: 100%;` to prevent child content from forcing parent containers beyond viewport boundaries.
  3. **Line Clamps on Previews Only**: Multi-line truncation (`line-clamp-2`, `line-clamp-3`) is permitted **only** in preview cards (e.g. `NewsCard.svelte`) where a distinct, accessible link to the full detail page is provided (`/publikasi/berita/[slug]`).
  4. **Natural Wrap on Full Detail Pages**: Article content, legal bases, regulations, and official statements must wrap naturally with `line-height: 1.6` to `1.75` and zero line clamping.
  5. **Interactive Tap Targets**: All interactive links and buttons must maintain minimum dimensions of `44px × 44px` per WCAG 2.5.5 / 2.5.8.

### 4. Tier 4: Official Exemptions (OE)
Protected content that must **never** be truncated, summarized, or omitted for layout convenience:
- Official institution name: *"Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru"*
- Parent agency name: *"Direktorat Jenderal Infrastruktur Digital, Kementerian Komunikasi dan Digital Republik Indonesia"*
- Statutory decrees, laws, and regulations:
  - *"Undang-Undang Republik Indonesia Nomor 36 Tahun 1999 tentang Telekomunikasi"*
  - *"Peraturan Menteri Komunikasi dan Digital Nomor 1 Tahun 2025 tentang SOTK"*
- Official personnel names and civil service ranks (`grade`).
- Full investigative or news article paragraphs.
- Physical street addresses and official office coordinates.

---

## 02. Provider Parity & Architectural Invariants

1. **Dual Provider Symmetry**: Both `static` (local modular JSON) and `api` (remote REST API) providers execute the identical JSON Schema validation logic before passing DTOs to mappers.
2. **Provider Selector**: Configured via `src/lib/config/provider.ts` and environment variables (`BALMON_*_SOURCE`). Default mode is strictly `static`.
3. **No Direct Static Bypass**: UI loaders (`src/routes/**/+page.ts`) must never import JSON files directly; they must query the active repository reader via `get*Repository({ fetch })`.
4. **Error Transparency**: Upstream errors (HTTP 404, HTTP 500, timeouts) must not be silently masked by fallback data, except for strictly optional non-critical endpoints where OpenAPI specifies explicit fallback behavior (e.g. `featured-video` returning official institutional fallback only on `NotFoundError`).

---

## 03. Guidance for Future UI/UX Redesign Agents

When redesigning or refactoring components:
1. **Never Assume Fixed Text Lengths**: Never use fixed pixel widths on text containers (e.g. `width: 300px`). Always use fluid or percentage-based widths with `max-w-prose` or `max-w-full`.
2. **Never Truncate Statutory Information**: Titles of legal documents, service names, and official contact details must never be hidden behind `truncate` or `overflow: hidden` without an accessible expansion mechanism.
3. **Always Test 320px Viewport**: Ensure zero horizontal scrollbars (`document.documentElement.scrollWidth <= 320`).
4. **Preserve Contrast & Focus**: Ensure all interactive controls retain a minimum 3:1 focus ring outline (`outline: 2px solid #006FB4; outline-offset: 4px;`).

