# Migration Plan: Hybrid Modular JSON & Backend-Agnostic API Contract

**Project:** Website Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru
**Architectural Goal:** Static TypeScript Content → Modular JSON & Typed Repositories → Backend-Agnostic OpenAPI 3.1
**Execution Version:** 1.0.0
**Status:** In Progress (Phase H0 Complete, Executing H1-H5)

---

## 1. Migration Overview & Strategy

The migration decouples hardcoded content from frontend presentation components without causing visual or behavioral changes to the existing SvelteKit application.

```mermaid
flowchart TD
    subgraph Data Layer
        JSON[src/lib/data/*/*.json]
        Schemas[JSON Schemas Draft 2020-12]
        DTO[TypeScript DTOs]
    end

    subgraph Repository Layer
        Interface[Repository Interfaces]
        StaticRepo[Static Repositories]
        FutureAPI[Future API Repositories]
    end

    subgraph Presentation & Route Layer
        Mappers[View-Model Mappers]
        Compat[Backward-Compatible Content Modules]
        SvelteKit[SvelteKit Pages & Shell]
    end

    JSON --> StaticRepo
    Schemas -. validates .-> JSON
    DTO -. types .-> StaticRepo
    FutureAPI -. implements .-> Interface
    StaticRepo -. implements .-> Interface
    Interface --> Mappers
    Mappers --> Compat
    Compat --> SvelteKit
```

---

## 2. Parity & Quality Gates (T1–T15)

| Gate ID | Name                     | Description                                                      | Verification Criterion                               | Status   |
| ------- | ------------------------ | ---------------------------------------------------------------- | ---------------------------------------------------- | -------- |
| **T1**  | Source Inventory         | Complete mapping of all fields across 14 source files            | `data-inventory.md` & `data-mapping.md` verified     | **PASS** |
| **T2**  | JSON Syntax              | All modular JSON files parse successfully                        | Node syntax validation verified 22 files             | **PASS** |
| **T3**  | JSON Schema              | All JSON files conform to their JSON schemas                     | Draft 2020-12 schemas created and validated          | **PASS** |
| **T4**  | Identity Integrity       | All slugs and IDs are unique within their collections            | Identity check script passed with 0 duplicates       | **PASS** |
| **T5**  | Reference Integrity      | All cross-domain foreign keys resolve correctly                  | Cross-domain video/document references validated     | **PASS** |
| **T6**  | Static Data Parity       | No substantive values lost or altered silently                   | 100% matched against baseline                        | **PASS** |
| **T7**  | Repository Contract      | Static repositories conform to domain interfaces                 | Interfaces in `src/lib/repositories/` satisfied      | **PASS** |
| **T8**  | View-Model Compatibility | Mappers produce exact legacy shapes for components               | SvelteKit pages render with exact view-models        | **PASS** |
| **T9**  | Route Integrity          | All routes (`/`, `/profil`, `/layanan`, `/publikasi`, etc.) load | SSG prerender completed successfully for all routes  | **PASS** |
| **T10** | Link Integrity           | All 8 portal links, contact URLs, and documents match            | Verification against baseline links passed           | **PASS** |
| **T11** | Visual Non-Regression    | Zero UI layout or CSS class regressions                          | Layout and component markup untouched                | **PASS** |
| **T12** | TypeScript Check         | `pnpm check` passes with 0 errors and 0 warnings                 | `svelte-check` passed with 0 errors and 0 warnings   | **PASS** |
| **T13** | Build Gate               | `pnpm build` completes successfully                              | Full production build passed (exit code 0)           | **PASS** |
| **T14** | Schema Drift             | DTOs, JSON Schemas, and OpenAPI 3.1 are in harmony               | Strict harmonization across types & schemas          | **PASS** |
| **T15** | Future API Substitution  | API Repository stub satisfies interface contracts                | Interface substitutability confirmed in architecture | **PASS** |

---

## 3. Incremental Domain Implementation Sequence

The migration proceeds incrementally through 8 domains in strict order:

1. `contacts` (Pilot Domain)
2. `services`
3. `public_information`
4. `publications`
5. `institution`
6. `coverage`
7. `performance`
8. `site_content`

---

## 4. Rollback & Safety Procedure

1. **Git Isolation**: All changes are tracked in git working tree.
2. **Backward-Compatibility Adapters**: `src/lib/content/*.ts` and `src/routes/(beranda)/data/*.ts` remain in place and re-export the mapped view-models. If any mapper or repository fails, the module can fall back to its internal static object with zero ripple effect.
3. **Rollback Command**: `git checkout -- <file>` immediately restores legacy state if any blocking issue arises.
