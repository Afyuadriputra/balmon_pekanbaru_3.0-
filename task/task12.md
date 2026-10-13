
# TASK 12 — API PROVIDER SWITCHING READINESS

## BALMON PEKANBARU — HYBRID JSON TO REST API ARCHITECTURE

**Implementation standards:** SOLID × Doubt-Driven Development × KISS × Contract-First × Backward Compatibility × Zero Unnecessary UI Refactor.

---

# 00 — ROLE & MISSION

Berperanlah sebagai:

- Senior SvelteKit & TypeScript Engineer
- Software Architect
- REST API Integration Engineer
- Contract Testing Engineer
- Software Quality Engineer
- Security & Reliability Reviewer

Saya sedang mengembangkan website Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru (Balmon Pekanbaru).

Project root:

`D:\KERJA\magang hub\batch2\Balaimonitor\balmon-pekanbaru`

Stack existing:

- SvelteKit 2
- Svelte 5
- TypeScript
- Tailwind CSS 4
- shadcn-svelte
- Lucide
- pnpm
- Vite

## KONDISI PROYEK SEKARANG

Task 11 telah mengimplementasikan migrasi dari data TypeScript statis menjadi **22 file JSON modular dalam 8 domain**.

Arsitektur saat ini:

`Modular JSON → Static Repository → DTO → Mapper → SvelteKit → Existing UI`

File JSON, kontrak TypeScript, JSON Schema, OpenAPI 3.1, static repositories, dan mappers sudah tersedia.

Berdasarkan log validasi Task 11:

- JSON Syntax — PASS.
- Identity Integrity — PASS berdasarkan validator.
- Reference Integrity — PASS berdasarkan validator.
- Static Data Parity — PASS berdasarkan validator.
- Link Integrity — PASS berdasarkan validator.
- `pnpm check` — 0 errors, 0 warnings.
- `pnpm build` — berhasil.
- Menggunakan `@sveltejs/adapter-auto`.

Namun, keberhasilan build tersebut tidak otomatis membuktikan seluruh kontrak dan integrasi asynchronous telah siap.

**Backend belum tersedia. Database belum tersedia.**

Jangan menganggap `src/lib/repositories/api/index.ts` sudah berisi implementasi HTTP lengkap tanpa memeriksa isinya.

## MISI TASK 12

Implementasikan **API Provider Switching Readiness** sehingga frontend dapat memilih sumber data secara independen untuk masing-masing domain:

1. `static` — membaca JSON modular lokal.
2. `api` — membaca REST API backend sesuai OpenAPI.
3. Mode fallback tidak diaktifkan pada Task 12; dokumentasikan desainnya hanya bila diperlukan.

**Target utama:**

Saat backend belum ada, seluruh website tetap berjalan dalam mode `static`.

Ketika backend kontak tersedia, cukup konfigurasi:

`BALMON_CONTACTS_SOURCE=api`

Ketika backend publikasi tersedia:

`BALMON_PUBLICATIONS_SOURCE=api`

Ketika seluruh backend siap, delapan modul dapat dialihkan ke mode API tanpa redesign UI.

Perubahan konfigurasi harus benar-benar mengubah sumber data aktif, bukan sekadar mengganti nama provider sementara data masih berasal dari JSON.

---

# 01 — STRICT PROJECT INVENTORY

Sebelum membuat atau mengedit kode, baca implementasi aktual repository.

## A. Canonical JSON

`src/lib/data/`

Delapan domain:

- `contacts`
- `institution`
- `services`
- `public_information`
- `publications`
- `coverage`
- `performance`
- `site_content`

Total 22 file JSON berdasarkan Task 11.

## B. Contracts

`src/lib/contracts/`

Audit:

- `contracts/index.ts`
- `contracts/types/*.ts`
- `contracts/schemas/*.schema.json`
- `docs/api/openapi.yaml`

Pastikan request, response, ID, slug, required field, nullable field, dan response envelope sesuai implementasi nyata.

## C. Repositories

`src/lib/repositories/`

Audit:

- `interfaces/index.ts`
- `static/*.repository.ts`
- `api/index.ts`
- `repositories/index.ts`

Pastikan pola return type, error handling, parameter, dan kontrak setiap domain diketahui.

## D. Mappers

`src/lib/mappers/`

Audit seluruh domain mapper dan `asset-registry.ts`.

Jangan mengubah pemetaan visual, ikon, warna, rasio media atau bentuk view-model tanpa kebutuhan kompatibilitas yang terbukti.

## E. Legacy Compatibility

`src/lib/content/`

Audit:

- `contact.ts`
- `profile.ts`
- `services.ts`
- `public-info.ts`
- `publications.ts`
- `home.ts`
- `media.ts`

Tentukan apakah file ini masih mengimpor repository secara sinkron, menyimpan singleton data, atau memiliki fungsi yang dipanggil langsung oleh komponen.

## F. Consumers

Audit semua:

- `src/routes/**/+page.ts`
- `src/routes/**/+page.server.ts` jika ada
- `src/routes/**/*.svelte`
- `src/routes/(beranda)/data/*.ts`
- `src/routes/_shell/**/*.svelte`
- `src/lib/api/client.ts`

Gunakan pencarian import, export, getter, dan pemakaian view-model.

Buat dependency map:

`Route → Loader → View-Model → Mapper → Repository → Source`

Jangan hanya mengaudit homepage. Sertakan halaman profil, kontak, layanan, pengaduan, informasi publik, PPID, publikasi, edukasi, daftar berita, dan detail berita dinamis `[slug]`.

## G. Deployment

Periksa:

- `svelte.config.js` atau `svelte.config.ts`
- `vite.config.ts`
- `package.json`
- Konfigurasi SSR/prerender
- Target hosting apabila tersedia
- Penggunaan `adapter-auto`

Jangan menganggap SSR runtime tersedia di production hanya karena build lokal berhasil.

**Gate 12.0:** audit seluruh dependency dan strategi deployment sebelum implementasi.

---

# 02 — REQUIRED TARGET ARCHITECTURE

Gunakan alur berikut.

## STATIC MODE

`Modular JSON → Static Repository → Contract Validation → Mapper → SvelteKit Loader → Existing UI`

## API MODE

`Backend REST API → HTTP Client → API Repository → Contract Validation → Mapper → SvelteKit Loader → Existing UI`

Kedua sumber harus memenuhi domain reader interface yang sama.

Provider selector memilih implementasi yang digunakan.

Jangan membuat API repository yang diam-diam menggunakan JSON statis ketika mode `api` aktif.

Jangan memaksa semua domain menggunakan provider yang sama.

---

# 03 — SOLID & KISS IMPLEMENTATION

Terapkan:

### Single Responsibility

- Configuration hanya membaca dan memvalidasi pengaturan.
- Provider selector hanya memilih implementasi repository.
- HTTP client hanya menangani transport HTTP.
- API repository hanya mengambil dan memvalidasi data domain.
- Static repository hanya membaca data lokal.
- Mapper hanya mentransformasikan data.
- Loader hanya mengorkestrasi pengambilan data halaman.
- Komponen Svelte hanya menampilkan data dan menangani interaksi UI.

### Open/Closed

Provider baru dapat ditambahkan tanpa mengganti komponen Svelte.

### Liskov Substitution

Static dan API repository harus memiliki kontrak perilaku yang kompatibel.

Samakan semantik:

- Data ditemukan.
- Data tidak ditemukan.
- Daftar kosong.
- Filter.
- Sorting.
- Published/unpublished.
- Error.
- Parameter ID dan slug.

### Interface Segregation

Pertahankan interface repository kecil dan spesifik per domain.

Jangan membuat satu interface besar untuk seluruh website.

### Dependency Inversion

Loader menggunakan repository interface melalui composition boundary.

Jangan membuat halaman langsung bergantung pada URL backend.

### KISS

Dilarang membuat:

- Dependency injection framework baru.
- Event bus.
- Message queue.
- Microservices.
- Database.
- Backend palsu.
- Global state manager baru.
- Kompleks class hierarchy.
- Sistem plugin provider dinamis yang tidak dibutuhkan.

Gunakan TypeScript interface, fungsi sederhana, dan native SvelteKit facilities.

---

# 04 — DATA SOURCE CONFIGURATION

Siapkan konfigurasi environment untuk switching per domain.

Contoh `.env.example`:

```dotenv
BALMON_API_BASE_URL=http://localhost:8000/api/v1/public

BALMON_INSTITUTION_SOURCE=static
BALMON_SERVICES_SOURCE=static
BALMON_CONTACTS_SOURCE=static
BALMON_PUBLIC_INFORMATION_SOURCE=static
BALMON_PUBLICATIONS_SOURCE=static
BALMON_COVERAGE_SOURCE=static
BALMON_PERFORMANCE_SOURCE=static
BALMON_SITE_CONTENT_SOURCE=static
```

## REQUIRED BEHAVIOR

1. Default semua domain adalah `static`.
2. Hanya menerima `static` atau `api`.
3. Nilai konfigurasi tidak valid harus menghasilkan error eksplisit.
4. API base URL wajib tersedia ketika suatu domain memakai API.
5. Jangan memakai URL backend produksi hardcoded.
6. Jangan mengizinkan konfigurasi rahasia terekspos ke browser.
7. Jangan mengaktifkan backend/API secara default.
8. Pastikan pemilihan provider berlaku per domain.
9. Perubahan environment perlu diterapkan pada proses/deployment yang sesuai.
10. Hindari menyimpan environment per-request dalam mutable global state.

Untuk server runtime, gunakan konfigurasi private SvelteKit seperti `$env/dynamic/private` bila sesuai.

Jika deployment memerlukan browser-side fetching, gunakan hanya konfigurasi publik yang aman dan endpoint publik, tanpa token rahasia.

Jangan mengimpor modul `$lib/server` ke universal loader atau komponen browser.

**Gate 12.1:** konfigurasi delapan domain tervalidasi dan mode default `static` tetap berjalan.

---

# 05 — PROVIDER SELECTOR

Buat satu composition boundary yang bertanggung jawab memilih repository.

Rekomendasi lokasi:

`src/lib/server/data/config.ts`

`src/lib/server/data/provider.ts`

Lokasi final dapat disesuaikan dengan arsitektur yang sudah ada.

Provider selector harus:

- Mengikuti konfigurasi masing-masing domain.
- Mengembalikan repository sesuai interface.
- Tidak mengetahui detail tampilan.
- Tidak memuat seluruh JSON apabila tidak diperlukan.
- Tidak membuat HTTP request saat module import.
- Tidak mengandung fallback diam-diam.
- Mendukung dependency injection sederhana untuk kebutuhan test.
- Mampu menerima SvelteKit `fetch` dari konteks request.
- Tidak menggunakan shared mutable state untuk request pengguna.

Gunakan explicit composition, bukan service locator kompleks.

**Acceptance criteria:**

`contacts=static` benar-benar menggunakan Static Contacts Repository.

`contacts=api` benar-benar menggunakan API Contacts Repository.

Mode provider domain lain tidak ikut berubah.

---

# 06 — HTTP CLIENT

Audit dan gunakan kembali:

`src/lib/api/client.ts`

Jika masih sederhana, perluas secara minimal.

Implementasikan kemampuan berikut:

- Base URL configuration.
- GET request.
- JSON response parsing.
- Status code handling.
- Timeout/abort.
- Network error.
- Invalid JSON error.
- Contract validation error.
- Not-found semantics.
- Optional query parameters.
- Request-scoped fetch support.

Gunakan error terstruktur yang membedakan:

`NETWORK_ERROR`

`TIMEOUT`

`HTTP_ERROR`

`INVALID_JSON`

`CONTRACT_VIOLATION`

`NOT_FOUND`

`INVALID_CONFIGURATION`

Nama error dapat disesuaikan dengan kontrak existing.

Jangan mengembalikan `null` untuk seluruh jenis kegagalan, karena itu membuat kesalahan sulit dilacak.

Jangan membuat retry tanpa batas.

Jangan mencatat kredensial, cookie, atau informasi sensitif di log.

Jangan menganggap TypeScript casting sebagai validasi JSON runtime.

---

# 07 — API REPOSITORIES

Implementasikan API repository untuk delapan domain.

Rekomendasi:

```text
src/lib/repositories/api/
├── contacts.repository.ts
├── services.repository.ts
├── institution.repository.ts
├── public-information.repository.ts
├── publications.repository.ts
├── coverage.repository.ts
├── performance.repository.ts
├── site-content.repository.ts
└── index.ts
```

Setiap repository harus mengikuti interface existing.

## Endpoint ownership

**Institution**

- `/institution`
- `/institution/functions`
- `/institution/leaders`

**Services**

- `/services`
- `/services/{slug}`
- `/portals`
- `/faqs`
- `/complaints`

**Contacts**

- `/contacts`

**Public Information**

- `/documents`
- `/documents/{id}`
- `/ppid`

**Publications**

- `/articles`
- `/articles/{slug}`
- `/education`
- `/education/{slug}`

**Coverage**

- `/coverage`
- `/coverage/districts`
- `/coverage/spectrum-applications`

**Performance**

- `/performance?year=2025`

**Site Content**

- `/site-content/homepage`

Daftar di atas adalah referensi arsitektur. **Gunakan endpoint dan response shape yang benar-benar tercantum di `docs/api/openapi.yaml` aktual sebagai sumber kontrak.**

Jika endpoint tidak cocok dengan kebutuhan interface, jangan menebak atau diam-diam membuat versi sendiri. Dokumentasikan mismatch dan lakukan perubahan kontrak yang minimal serta dapat ditinjau.

## Contract validation

Validasi API response menggunakan JSON Schema atau mekanisme runtime validation yang sesuai.

Gunakan library yang sudah tersedia jika memungkinkan.

Jika diperlukan dependency baru, dokumentasikan alasan, dampak bundle, dan alternatifnya.

Jangan menduplikasi seluruh schema secara manual.

---

# 08 — ASYNCHRONOUS DATA INTEGRATION

Bagian ini merupakan salah satu risiko terbesar pada Task 12.

Pada implementasi lama, beberapa modul melakukan synchronous import terhadap data statis atau view-model.

Sedangkan API menggunakan asynchronous HTTP request.

**Jangan hanya mengganti Static Repository menjadi API Repository tanpa memeriksa cara consumer membaca data.**

## Required approach

1. Audit setiap import data statis.
2. Identifikasi direct import dari komponen `.svelte`.
3. Identifikasi view-model yang dihitung saat module evaluation.
4. Pindahkan orchestration asynchronous ke loader atau composition layer yang sesuai.
5. Pertahankan DTO dan mapper.
6. Pertahankan bentuk data yang diterima komponen.
7. Pastikan data domain tidak lagi terikat pada satu provider statis di module scope.
8. Pastikan navigasi antarhalaman mengambil data dari provider yang dipilih.

### SvelteKit loader strategy

Evaluasi:

- Universal `+page.ts`
- Server `+page.server.ts`
- SSR
- Prerender
- Browser-side fetching bila dibutuhkan

Gunakan pendekatan yang paling sedikit mengubah arsitektur, tetapi benar-benar mendukung API runtime.

**Jangan memindahkan semua route menjadi server loader secara membabi buta.**

Jika backend API membutuhkan server-side fetching, jelaskan konsekuensi deployment dan gunakan server runtime yang kompatibel.

Jika website harus tetap full-static, jelaskan keterbatasannya dan rancang browser-side fetch yang aman.

Jangan menyembunyikan keputusan arsitektur hosting.

### Compatibility requirement

Komponen tetap menerima struktur view-model existing.

Misalnya:

- `data.contact`
- `data.services`
- `data.documents`
- `data.articles`
- `data.profile`

Gunakan nama properti aktual hasil audit, bukan menganggap contoh di atas pasti sudah sesuai.

**Gate 12.3:** seluruh consumer domain yang dimigrasikan benar-benar membaca provider aktif.

---

# 09 — PILOT PROVIDER SWITCHING

Lakukan pilot menggunakan dua domain:

### Pilot A — Contacts

Uji:

`BALMON_CONTACTS_SOURCE=static`

Kemudian:

`BALMON_CONTACTS_SOURCE=api`

Gunakan mocked HTTP response yang valid berdasarkan kontrak.

Nilai mock harus berbeda dari JSON lokal supaya terbukti API benar-benar dipakai.

Pastikan data pada:

- Halaman Kontak.
- Beranda.
- Layanan konsultasi.
- Kanal pengaduan yang relevan.

mengikuti provider Contacts yang sama.

### Pilot B — Publications

Uji:

`BALMON_PUBLICATIONS_SOURCE=static`

Kemudian:

`BALMON_PUBLICATIONS_SOURCE=api`

Gunakan data artikel simulasi dengan judul, ID, dan slug unik yang berbeda dari JSON statis.

Pastikan:

- Halaman publikasi.
- Daftar berita.
- Detail berita `[slug]`.
- Berita terbaru homepage.
- Konten edukasi yang berasal dari publications.

menggunakan provider Publications yang dipilih.

Jangan menganggap halaman berhasil memakai API jika konten yang tampil masih identik dengan data statis tanpa bukti request.

### Mixed-mode test

Uji:

```dotenv
BALMON_CONTACTS_SOURCE=api
BALMON_PUBLICATIONS_SOURCE=api
BALMON_SERVICES_SOURCE=static
BALMON_COVERAGE_SOURCE=static
BALMON_PERFORMANCE_SOURCE=static
```

Domain yang memakai API harus menggunakan mock HTTP.

Domain yang memakai static harus tetap menggunakan JSON.

Tidak boleh terjadi cross-domain provider leakage.

---

# 10 — NO BACKEND REQUIREMENT

Task 12 dikerjakan tanpa backend sungguhan.

Untuk pengujian HTTP, gunakan request-scoped mock fetch atau test doubles yang mengikuti OpenAPI.

Tidak perlu membangun Express mock server, database sementara, maupun REST API produksi.

Jika testing framework sudah tersedia, gunakan kembali.

Jika belum ada, gunakan pengujian sederhana yang sesuai dan bisa dijalankan secara otomatis.

Mock API response harus dipisahkan secara jelas dari data produksi.

Jangan menaruh data mock ke canonical JSON existing.

**API mode untuk deployment nyata tidak boleh dianggap ready-to-run tanpa backend sungguhan dan pengujian integrasi.**

---

# 11 — CACHE & FAILURE POLICY

Gunakan strategi sederhana dan eksplisit.

### Static mode

Data berasal dari JSON lokal yang dibundel aplikasi.

Perubahan data memerlukan build/deploy ulang sesuai konfigurasi deployment.

### API mode

Data diperoleh melalui HTTP sesuai loading strategy.

Jangan membuat cache global di luar kebutuhan SvelteKit.

Untuk pilot, prioritaskan perilaku freshness yang dapat diuji; dokumentasikan caching aktual berdasarkan kemampuan platform.

Backend update tidak boleh diklaim langsung tampil real-time tanpa menguji cache.

### Failure behavior

- Invalid configuration → fail explicitly.
- API timeout → structured timeout error.
- HTTP 500 → structured upstream error.
- HTTP 404 → not-found sesuai kontrak.
- Invalid JSON → contract/parsing error.
- Schema mismatch → reject response.
- Empty dataset → perlakukan sesuai kontrak domain.

Tidak boleh diam-diam beralih dari API ke JSON lama.

### Fallback

`api-with-fallback` belum diaktifkan dalam Task 12.

Cukup dokumentasikan kebijakan untuk pengembangan berikutnya apabila dibutuhkan.

Untuk data pemerintah seperti pimpinan aktif atau statistik terbaru, jangan menampilkan snapshot lama sebagai data terbaru tanpa indikator periode dan provenance.

---

# 12 — DOUBT-DRIVEN DEVELOPMENT

Terapkan proses:

**Observe → Question → Verify → Implement → Test → Challenge → Accept/Reject**

Lakukan negative-path testing, bukan hanya happy-path.

## Mandatory doubt checks

1. Apakah perubahan environment benar-benar mengganti sumber?
2. Apakah masih ada komponen yang langsung mengimpor JSON?
3. Apakah backend mock benar-benar dipanggil?
4. Apakah respons buruk dapat ditolak?
5. Apakah data dari domain lain tetap menggunakan provider yang dipilih?
6. Apakah request URL sesuai OpenAPI?
7. Apakah perubahan backend membuat metadata dan view-model tetap kompatibel?
8. Apakah SSR dan client hydration menghasilkan data konsisten?
9. Apakah semua halaman, termasuk detail dinamis, bekerja?
10. Apakah provider API masih memiliki keterikatan tidak sengaja pada data statis?
11. Apakah static mode tetap berjalan ketika backend tidak tersedia?
12. Apakah error dikomunikasikan tanpa membocorkan detail internal?
13. Apakah skenario browser refresh dan direct navigation diuji?
14. Apakah tidak ada sumber data kedua yang diam-diam menimpa domain canonical?

Catat semua temuan pada laporan audit.

Jangan membuat klaim PASS hanya berdasarkan keberhasilan TypeScript check atau build.

---

# 13 — TEST PLAN & QUALITY GATES

Buat pengujian yang realistis dan dapat diulang.

| Gate   | Pengujian                                      |
| ------ | ---------------------------------------------- |
| T12-01 | Existing repository interface audit            |
| T12-02 | Environment configuration validation           |
| T12-03 | Default static mode                            |
| T12-04 | Contacts provider switching                    |
| T12-05 | Publications provider switching                |
| T12-06 | Mixed-mode isolation                           |
| T12-07 | API request URL and query contract             |
| T12-08 | API response runtime validation                |
| T12-09 | HTTP error handling                            |
| T12-10 | Timeout and abort                              |
| T12-11 | Static/API behavioral contract                 |
| T12-12 | Mapper/view-model compatibility                |
| T12-13 | Route and dynamic slug compatibility           |
| T12-14 | SSR/hydration consistency                      |
| T12-15 | No direct-static bypass for migrated consumers |
| T12-16 | JSON integrity and Task 11 regression          |
| T12-17 | TypeScript/Svelte check                        |
| T12-18 | ESLint                                         |
| T12-19 | Production build                               |
| T12-20 | Visual non-regression                          |
| T12-21 | Rollback to static                             |
| T12-22 | Deployment readiness report                    |

Minimal jalankan:

```powershell
node scripts/data/validate.js
pnpm check
pnpm exec eslint .
pnpm build
git diff --check
git status --short
```

Tambahkan perintah contract/unit test sesuai runner aktual yang tersedia.

Pengujian manual atau otomatis untuk screenshot regression harus dilaporkan terpisah dari build.

Jika browser testing tidak tersedia, tandai `NOT_RUN`, bukan `PASS`.

Gunakan status:

- PASS
- FAIL
- BLOCKED
- NOT_RUN

Lampirkan bukti berupa nama test, command, hasil eksekusi, atau log.

---

# 14 — ZERO UNNECESSARY UI REFACTOR

UI/UX Balmon Pekanbaru harus dipertahankan.

Jangan mengubah:

- Warna brand.
- Font.
- Spacing.
- Grid.
- Cards.
- Navbar.
- Footer.
- Animasi.
- Responsive layout.
- Konten editorial yang tidak terkait switching.
- Gambar dan video.
- Interaksi visual.
- Struktur tujuh screen homepage.

Perubahan pada komponen `.svelte` hanya boleh dilakukan bila diperlukan untuk menyalurkan data asynchronous.

Jika perubahan komponen diperlukan:

1. Jelaskan alasan.
2. Tunjukkan consumer yang terdampak.
3. Minimalkan perubahan.
4. Jangan redesign.
5. Uji visual dan interaksi.

Jaga agar perubahan `src/routes/informasi-publik/+page.svelte` terkait query parameter SSR tidak menimbulkan hydration mismatch atau regresi pencarian/filter.

---

# 15 — IMPLEMENTATION PHASES

Kerjakan bertahap.

## PHASE 12.0 — BASELINE AUDIT

- Audit kontrak dan repository Task 11.
- Audit seluruh direct static imports.
- Audit semua loaders.
- Audit SSR dan deployment.
- Buat data-consumer dependency map.

Deliverable:

`docs/architecture/task12-consumer-audit.md`

Gate: semua consumer teridentifikasi.

## PHASE 12.1 — CONFIGURATION & SELECTOR

- Implementasi konfigurasi per domain.
- Default static.
- Validasi environment.
- Provider composition.
- Request-scoped dependencies.

Gate: source selection dapat diuji.

## PHASE 12.2 — HTTP & API REPOSITORIES

- Perluas HTTP client bila diperlukan.
- Implementasikan API repository per domain.
- Validasi JSON response.
- Error handling.
- Contract alignment.

Gate: mocked API mengikuti OpenAPI.

## PHASE 12.3 — ASYNC VIEW-MODEL INTEGRATION

- Hubungkan loader ke selected repository.
- Pastikan mapper menerima data dari kedua provider.
- Pertahankan UI.
- Hilangkan direct static bypass dari consumer yang harus bisa beralih provider.

Gate: data provider benar-benar dipakai end-to-end.

## PHASE 12.4 — PROVIDER SWITCHING TESTS

- Contacts pilot.
- Publications pilot.
- Mixed-mode test.
- Network failure.
- Timeout.
- Invalid schema.
- 404 dan 500.
- Rollback.

Gate: semua negative-path dan isolation tests lulus.

## PHASE 12.5 — REGRESSION & RELEASE GATE

- JSON validation.
- Contract tests.
- Svelte check.
- ESLint.
- Production build.
- Route checks.
- Hydration checks.
- Visual comparisons.
- Review Git diff.

Gate: tidak ada breaking change kritis.

Jangan lanjut fase berikutnya jika gate sebelumnya gagal tanpa mendokumentasikan blocker dan keputusan penyelesaiannya.

---

# 16 — DELIVERABLES

Hasil akhir minimal:

### A. Configuration

- `.env.example` yang aman.
- Data source config.
- Environment validation.

### B. Provider Selection

- Repository factory/selector.
- Per-domain configuration.
- Static default.

### C. API Adapters

- Domain-specific HTTP repositories.
- Shared HTTP client.
- Runtime validation.

### D. SvelteKit Integration

- Loader compatibility.
- Async data wiring.
- Existing mapper reuse.

### E. Tests

- Provider switching.
- Contract validation.
- Negative-path tests.
- Mixed-source isolation.
- Static fallback/rollback test (rollback konfigurasi, bukan silent API fallback).

### F. Documentation

Rekomendasi file:

```text
docs/architecture/
├── task12-consumer-audit.md
├── task12-provider-switching.md
└── task12-deployment-readiness.md

docs/api/
├── openapi.yaml
└── integration-guide.md

docs/governance/
└── verification-register.md
```

Dokumentasikan juga prosedur operasional:

**Backend belum ada**

`Edit JSON → Validate → Build → Deploy`

**Backend kontak siap**

`Set CONTACTS_SOURCE=api → Contract Test → Deploy → Verify`

**Backend publikasi siap**

`Set PUBLICATIONS_SOURCE=api → Contract Test → Deploy → Verify`

**Semua backend siap**

`Switch per domain → Verify → Observe → Continue`

**Backend failure**

`Investigate → Recover or Roll back configuration → Verify`

---

# 17 — STRICT RESTRICTIONS

1. Jangan membuat backend.
2. Jangan membuat database.
3. Jangan membuat admin dashboard.
4. Jangan membuat mock server produksi.
5. Jangan mengganti 22 JSON existing secara sembarangan.
6. Jangan mengubah data resmi.
7. Jangan mengubah OpenAPI tanpa analisis kompatibilitas.
8. Jangan redesign UI.
9. Jangan menambah library besar yang tidak diperlukan.
10. Jangan menambahkan global mutable state untuk memilih repository.
11. Jangan mencampur domain data dengan presentasi.
12. Jangan membuat silent fallback.
13. Jangan menggunakan `any` secara sembarangan.
14. Jangan menganggap mock success berarti backend production telah siap.
15. Jangan mengklaim full API readiness tanpa menguji asynchronous consumer.
16. Jangan menghapus static repository.
17. Jangan merusak compatibility adapters.
18. Jangan melakukan refactor di luar scope.
19. Jangan membuat atau mengubah credentials.
20. Jangan mengubah Git history, push, atau deploy tanpa persetujuan.

---

# 18 — FINAL REPORT REQUIREMENTS

Setelah implementasi, berikan laporan yang memuat:

1. Ringkasan hasil Task 12.
2. Daftar file baru.
3. Daftar file berubah.
4. Diagram arsitektur final.
5. Pemetaan delapan domain.
6. Konfigurasi switching.
7. Bukti Contacts API pilot.
8. Bukti Publications API pilot.
9. Bukti mixed-mode.
10. Daftar consumer yang sudah API-ready.
11. Daftar consumer yang masih bergantung pada static import jika ada.
12. Hasil seluruh test gates.
13. Hasil `pnpm check`, lint dan build.
14. Status target deployment.
15. Risiko tersisa.
16. Instruksi integrasi backend nyata.
17. Instruksi rollback.
18. Status akhir PASS/PARTIAL/BLOCKED beserta bukti.

Jika memiliki akses repository, lakukan implementasi dan pengujian aktual.

Jika tidak memiliki akses repository, jangan mengklaim kode telah diubah. Hasilkan spesifikasi implementasi dan handoff yang dapat dieksekusi oleh coding agent.

---

# 19 — DEFINITION OF DONE

Task 12 hanya boleh dinyatakan selesai apabila:

- Delapan domain mempunyai mekanisme pemilihan provider.
- Default `static` berjalan tanpa backend.
- API repositories mengikuti kontrak existing.
- HTTP response benar-benar divalidasi.
- Provider switch bekerja melalui konfigurasi.
- Contacts pilot terbukti memakai API mock.
- Publications pilot terbukti memakai API mock.
- Mixed-mode terbukti terisolasi.
- Consumer halaman tidak diam-diam bypass provider.
- View-model dan UI existing tetap kompatibel.
- Error dan timeout ditangani eksplisit.
- Static rollback dapat dilakukan.
- Test otomatis yang relevan lulus.
- `pnpm check` dan `pnpm build` lulus.
- Status deployment dicatat secara jujur.

**Jangan menyatakan backend sudah terhubung.**

## FINAL OBJECTIVE

Selesaikan Task 12 sehingga arsitektur Balmon Pekanbaru menjadi:

**CONFIG → SELECTED PROVIDER → VALIDATED DOMAIN DTO → MAPPER → SVELTEKIT → EXISTING UI**

Dengan dua implementasi:

**STATIC:** Local Modular JSON

**API:** Backend REST API sesuai OpenAPI 3.1

Backend harus tetap bebas framework.

Pertahankan SOLID, Doubt-Driven Development, KISS, dan backward compatibility.

**Mulai dari Phase 12.0 — audit repository aktual. Jangan langsung mengubah file sebelum dependency, interface, consumer dan deployment dipahami.**
