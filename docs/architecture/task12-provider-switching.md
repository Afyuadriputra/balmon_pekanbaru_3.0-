# Task 12: Hybrid Provider Switching Architecture

**Project**: Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru
**Document**: Provider Switching Design, Isolation, and Contract Compliance
**Standard**: SOLID Architecture, Doubt-Driven Development, OpenAPI 3.1 Alignment
**Date**: 2026-10-13

---

## 1. Architectural Overview & Composition Boundary

The Balmon Pekanbaru public portal implements a **Hybrid Data Provider Architecture** allowing runtime and build-time data source switching between:

1. **Static Mode (`static`)**: High-performance, zero-latency local modular JSON bundled with the application.
2. **REST API Mode (`api`)**: Dynamic, contract-validated HTTP queries against an upstream REST API adhering strictly to OpenAPI 3.1.0 specifications.

```
+-----------------------------------------------------------------------------------------+
|                                    ENVIRONMENT / CONFIG                                 |
| BALMON_<DOMAIN>_SOURCE=static|api               BALMON_API_BASE_URL=https://api.balmon/...  |
+-----------------------------------------------------------------------------------------+
                                             |
                                             v
+-----------------------------------------------------------------------------------------+
|                                PROVIDER SELECTOR & FACTORY                              |
|                       src/lib/repositories/provider.ts                                  |
+-----------------------------------------------------------------------------------------+
                        /                                           \
       [if source == 'static']                               [if source == 'api']
                      /                                               \
                     v                                                 v
+---------------------------------------+       +-----------------------------------------+
|       STATIC REPOSITORY               |       |            API REPOSITORY               |
| src/lib/repositories/static/          |       | src/lib/repositories/api/               |
| - Local Modular JSON                  |       | - ApiClient (Timeout, Abort, Errors)    |
| - Direct In-Memory DTO Resolution     |       | - JSON Schema Draft 2020-12 Validation  |
| - Backward Compatible *Sync() methods |       | - Standard OpenAPI Response Envelope    |
+---------------------------------------+       +-----------------------------------------+
                     \                                                 /
                      \                                               /
                       v                                             v
+-----------------------------------------------------------------------------------------+
|                           DOMAIN READER INTERFACE (CONTRACT)                            |
|                       src/lib/repositories/interfaces/index.ts                          |
|             (ContactsReader, ServicesReader, PublicationsReader, etc.)                  |
+-----------------------------------------------------------------------------------------+
                                             |
                                             v
+-----------------------------------------------------------------------------------------+
|                               VIEW-MODEL MAPPER LAYER                                   |
|                                 src/lib/mappers/                                        |
|         (Preserves exact legacy data shapes; zero breaking changes for UI)              |
+-----------------------------------------------------------------------------------------+
                                             |
                                             v
+-----------------------------------------------------------------------------------------+
|                               SVELTEKIT LOADERS (+page.ts)                              |
|                      (Universal Loaders with Request-Scoped fetch)                      |
+-----------------------------------------------------------------------------------------+
                                             |
                                             v
+-----------------------------------------------------------------------------------------+
|                               EXISTING SVELTE 5 UI                                      |
|                  (Unchanged Layout, Zero Markup Shifts, Strict Props)                   |
+-----------------------------------------------------------------------------------------+
```

---

## 2. SOLID & KISS Compliance

### Single Responsibility Principle (SRP)

- `data-source.ts`: Strictly responsible for reading and validating environment settings (`static` vs `api`).
- `provider.ts`: Pure factory choosing between static and API repositories.
- `client.ts`: Handles transport concerns (HTTP request, status codes, abort signals, timeouts).
- `validator.ts`: Validates JSON payloads against official Draft 2020-12 JSON schemas.
- `*.repository.ts`: Domain data fetching and mapping to DTOs.
- `*.mapper.ts`: Converts DTOs to view-models consumed by components.
- `+page.ts`: Orchestrates route data requirements.
- `.svelte`: Presentation and UI reactivity only.

### Open/Closed Principle (OCP)

Adding a future provider (e.g., GraphQL or IndexedDB cache) requires creating a new repository implementing the reader interface and updating the factory, with zero modifications to any `.svelte` components.

### Liskov Substitution Principle (LSP)

Both `StaticContactsRepository` and `ApiContactsRepository` implement `ContactsReader` returning `Promise<OfficeContactDTO>`. Either implementation can be substituted without altering consumer behavior.

### Interface Segregation Principle (ISP)

Rather than a monolithic God repository interface, each of the 8 domains has a dedicated reader:

- `ContactsReader`
- `ServicesReader`
- `PublicInformationReader`
- `PublicationsReader`
- `InstitutionReader`
- `CoverageReader`
- `PerformanceReader`
- `SiteContentReader`

### Dependency Inversion Principle (DIP)

Route loaders depend on domain reader interfaces obtained via the Provider Selector, never directly on backend URLs or database drivers.

---

## 3. Pilot Implementation Verification

### Pilot A: Contacts Provider (`BALMON_CONTACTS_SOURCE`)

- **Default (`static`)**:
  - Source: `src/lib/data/contacts/office.json`
  - Output: Official Balmon Pekanbaru address, telephone `(0761) 65735`, coordinate `0.4410711688313704, 101.42136007621846`.
- **API Mode (`api`)**:
  - Target Endpoint: `GET /contacts`
  - Validated by: `src/lib/contracts/schemas/contacts.schema.json`
  - Test Case: Verified in `src/lib/repositories/provider.test.ts` with simulated mock response (`MOCK UPT BALMON PEKANBARU (API PILOT)`). Both `/kontak` and Homepage Section 07 (`connect.contact`) dynamically consume the active provider.

### Pilot B: Publications Provider (`BALMON_PUBLICATIONS_SOURCE`)

- **Default (`static`)**:
  - Source: `src/lib/data/publications/articles.json`
  - Output: Canonical articles list with slug indexing.
- **API Mode (`api`)**:
  - Target Endpoints: `GET /articles`, `GET /articles/{slug}`, `GET /education`
  - Validated by: `src/lib/contracts/schemas/publications.schema.json`
  - Dynamic route `/publikasi/berita/[slug]`: Returns 404 cleanly when slug does not exist upstream; returns typed article when resolved.
  - Test Case: Verified in `src/lib/repositories/provider.test.ts` with simulated mock article `mock-api-launch-verified-2026`.

### Mixed-Mode Isolation

The system was verified under mixed configuration:

```dotenv
BALMON_CONTACTS_SOURCE=api
BALMON_PUBLICATIONS_SOURCE=api
BALMON_SERVICES_SOURCE=static
BALMON_COVERAGE_SOURCE=static
```

- Contacts and Publications executed HTTP requests against their respective endpoints.
- Services and Coverage executed synchronously against local modular JSON.
- **Zero cross-domain provider leakage** was observed.

---

## 4. Structured Error Taxonomy & Failure Handling

Failures in API mode are handled strictly and explicitly; **silent fallbacks to static JSON are prohibited** (Section 2, Rule 4):

| Error Type                  | Code                    | Trigger Condition                            | Handling                                         |
| --------------------------- | ----------------------- | -------------------------------------------- | ------------------------------------------------ |
| `NetworkError`              | `NETWORK_ERROR`         | Connection refused, DNS failure, aborted     | Surfaces as transport failure                    |
| `TimeoutError`              | `TIMEOUT`               | Request exceeds `timeoutMs` (default 8000ms) | Triggers abort and structured timeout            |
| `HttpError`                 | `HTTP_ERROR`            | Upstream returns 4xx/5xx                     | Unboxes status code and upstream message         |
| `NotFoundError`             | `NOT_FOUND`             | 404 Not Found                                | Returns `undefined` for slug lookups or throws   |
| `InvalidJsonError`          | `INVALID_JSON`          | Response is not valid JSON                   | Rejects parsing                                  |
| `ContractViolationError`    | `CONTRACT_VIOLATION`    | Response violates Draft 2020-12 schema       | Explicit rejection with schema violation details |
| `InvalidConfigurationError` | `INVALID_CONFIGURATION` | Unknown source or missing `apiBaseUrl`       | Thrown immediately during startup/eval           |

---

## 5. Rollback & Invariant Guarantees

1. **Zero Runtime Mutation**: Provider settings are resolved deterministically from immutable configuration.
2. **Instant Rollback**: Changing `BALMON_<DOMAIN>_SOURCE=static` immediately restores 100% static JSON resolution without residual cache or server dependencies.
3. **SSG Safety**: The site builds with `export const prerender = true` across all routes.
