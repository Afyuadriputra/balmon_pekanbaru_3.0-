# Balmon Pekanbaru Public REST API — Integration & Implementation Guide

**Audience**: Backend Engineers, API Gateway Maintainers, CMS Developers
**Reference Specification**: `docs/api/openapi.yaml` (OpenAPI 3.1.0)
**Date**: 2026-10-13

---

## 1. Overview & Protocol Principles

This guide documents the requirements for building and deploying the upstream REST API for the Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru public portal.

### Core Architectural Principles

1. **Framework Agnostic**: The backend service can be built in Go, Node.js (Fastify/Express), Python (FastAPI), Laravel/PHP, Java (Spring Boot), or a headless CMS (Strapi, Directus).
2. **Strict OpenAPI 3.1 Conformance**: All response payloads must adhere to the schemas declared in `docs/api/openapi.yaml` and `src/lib/contracts/schemas/*.schema.json`.
3. **Uniform Response Envelope**: All successful responses must be wrapped in the standard response envelope:

        param($match)
        $match.Value.Replace("`t", "    ")
    ```json

        param($match)
        $match.Value.Replace("`t", "    ")
    {

        param($match)
        $match.Value.Replace("`t", "    ")
    "success": true,

        param($match)
        $match.Value.Replace("`t", "    ")
    "data": { ... },

        param($match)
        $match.Value.Replace("`t", "    ")
    "meta": {

        param($match)
        $match.Value.Replace("`t", "    ")
    "timestamp": "2026-10-13T12:00:00Z",

        param($match)
        $match.Value.Replace("`t", "    ")
    "version": "1.0.0",

        param($match)
        $match.Value.Replace("`t", "    ")
    "sourceMode": "live_database"

        param($match)
        $match.Value.Replace("`t", "    ")
    }

        param($match)
        $match.Value.Replace("`t", "    ")
    }

        param($match)
        $match.Value.Replace("`t", "    ")
    ```
4. **Uniform Error Envelope**: All error responses must adhere to:

        param($match)
        $match.Value.Replace("`t", "    ")
    ```json

        param($match)
        $match.Value.Replace("`t", "    ")
    {

        param($match)
        $match.Value.Replace("`t", "    ")
    "success": false,

        param($match)
        $match.Value.Replace("`t", "    ")
    "error": {

        param($match)
        $match.Value.Replace("`t", "    ")
    "code": "NOT_FOUND",

        param($match)
        $match.Value.Replace("`t", "    ")
    "message": "Resource with the given identifier was not found."

        param($match)
        $match.Value.Replace("`t", "    ")
    },

        param($match)
        $match.Value.Replace("`t", "    ")
    "meta": {

        param($match)
        $match.Value.Replace("`t", "    ")
    "timestamp": "2026-10-13T12:00:00Z",

        param($match)
        $match.Value.Replace("`t", "    ")
    "version": "1.0.0",

        param($match)
        $match.Value.Replace("`t", "    ")
    "sourceMode": "live_database"

        param($match)
        $match.Value.Replace("`t", "    ")
    }

        param($match)
        $match.Value.Replace("`t", "    ")
    }

        param($match)
        $match.Value.Replace("`t", "    ")
    ```

---

## 2. Endpoint Implementation Catalog

### 1. Contacts Domain

- **Endpoint**: `GET /contacts`
- **Description**: Returns official Balmon Pekanbaru office contact info, hotlines, location coordinates, and operational hours.
- **Contract Schema**: `src/lib/contracts/schemas/contacts.schema.json`

### 2. Services Domain

- **Endpoints**:

        param($match)
        $match.Value.Replace("`t", "    ")
    - `GET /services` (Optional query parameter: `?featured=true|false`)

        param($match)
        $match.Value.Replace("`t", "    ")
    - `GET /services/{slug}`

        param($match)
        $match.Value.Replace("`t", "    ")
    - `GET /portals` (Optional query parameter: `?category=panduan|perizinan|pembayaran|pengaduan|nelayan`)

        param($match)
        $match.Value.Replace("`t", "    ")
    - `GET /faqs`

        param($match)
        $match.Value.Replace("`t", "    ")
    - `GET /complaints`
- **Contract Schema**: `src/lib/contracts/schemas/services.schema.json`

### 3. Public Information Domain

- **Endpoints**:

        param($match)
        $match.Value.Replace("`t", "    ")
    - `GET /documents` (Optional query parameter: `?category=regulasi|layanan|laporan`)

        param($match)
        $match.Value.Replace("`t", "    ")
    - `GET /documents/{id}`

        param($match)
        $match.Value.Replace("`t", "    ")
    - `GET /ppid`
- **Contract Schema**: `src/lib/contracts/schemas/public-information.schema.json`

### 4. Publications Domain

- **Endpoints**:

        param($match)
        $match.Value.Replace("`t", "    ")
    - `GET /articles` (Optional query parameters: `?limit=10&category=string&featured=true|false`)

        param($match)
        $match.Value.Replace("`t", "    ")
    - `GET /articles/{slug}`

        param($match)
        $match.Value.Replace("`t", "    ")
    - `GET /education`

        param($match)
        $match.Value.Replace("`t", "    ")
    - `GET /education/{slug}`

        param($match)
        $match.Value.Replace("`t", "    ")
    - `GET /publications/featured-video`
- **Contract Schema**: `src/lib/contracts/schemas/publications.schema.json`

### 5. Institution Domain

- **Endpoints**:

        param($match)
        $match.Value.Replace("`t", "    ")
    - `GET /institution`

        param($match)
        $match.Value.Replace("`t", "    ")
    - `GET /institution/functions`

        param($match)
        $match.Value.Replace("`t", "    ")
    - `GET /institution/leaders`

        param($match)
        $match.Value.Replace("`t", "    ")
    - `GET /institution/legal-bases`
- **Contract Schema**: `src/lib/contracts/schemas/institution.schema.json`

### 6. Coverage Domain

- **Endpoints**:

        param($match)
        $match.Value.Replace("`t", "    ")
    - `GET /coverage`

        param($match)
        $match.Value.Replace("`t", "    ")
    - `GET /coverage/districts`

        param($match)
        $match.Value.Replace("`t", "    ")
    - `GET /coverage/spectrum-applications`
- **Contract Schema**: `src/lib/contracts/schemas/coverage.schema.json`

### 7. Performance Domain

- **Endpoints**:

        param($match)
        $match.Value.Replace("`t", "    ")
    - `GET /performance?year=2025`
- **Contract Schema**: `src/lib/contracts/schemas/performance.schema.json`

### 8. Site Content Domain

- **Endpoints**:

        param($match)
        $match.Value.Replace("`t", "    ")
    - `GET /site-content/homepage`

        param($match)
        $match.Value.Replace("`t", "    ")
    - `GET /site-content/hero`
- **Contract Schema**: `src/lib/contracts/schemas/site-content.schema.json`

---

## 3. CORS, Caching, and Security Guidelines

1. **CORS Headers**:

        param($match)
        $match.Value.Replace("`t", "    ")
    When the frontend universal loaders fetch data from the browser (CSR navigation), the backend must return appropriate CORS headers:

        param($match)
        $match.Value.Replace("`t", "    ")
    ```http

        param($match)
        $match.Value.Replace("`t", "    ")
    Access-Control-Allow-Origin: https://balmonpekanbaru.postel.go.id

        param($match)
        $match.Value.Replace("`t", "    ")
    Access-Control-Allow-Methods: GET, OPTIONS

        param($match)
        $match.Value.Replace("`t", "    ")
    Access-Control-Allow-Headers: Accept, Content-Type

        param($match)
        $match.Value.Replace("`t", "    ")
    ```
2. **Cache Headers**:

        param($match)
        $match.Value.Replace("`t", "    ")
    Public read-only endpoints should include HTTP caching headers to minimize upstream database load:

        param($match)
        $match.Value.Replace("`t", "    ")
    ```http

        param($match)
        $match.Value.Replace("`t", "    ")
    Cache-Control: public, max-age=300, s-maxage=3600, stale-while-revalidate=86400

        param($match)
        $match.Value.Replace("`t", "    ")
    ```
3. **No Sensitive Leaks**:

        param($match)
        $match.Value.Replace("`t", "    ")
    Never include authentication keys, internal database IDs, or confidential admin fields in public endpoints.
