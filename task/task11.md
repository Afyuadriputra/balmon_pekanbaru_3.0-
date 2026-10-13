
# MASTER PROMPT — BALMON PEKANBARU

## HYBRID MODULAR JSON MIGRATION & BACKEND-AGNOSTIC API CONTRACT

### 00 — ROLE & OBJECTIVE

Berperanlah sebagai Senior Software Architect, TypeScript/SvelteKit Engineer, Data Architect, API Contract Engineer, Software Quality Engineer, dan System Integration Architect.

Proyek: Website Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru (Balmon Pekanbaru).

**Existing technology:**

- SvelteKit 2
- Svelte 5
- TypeScript
- Tailwind CSS v4
- shadcn-svelte
- Lucide
- pnpm

**Kondisi saat ini:**

- Frontend sudah berjalan dengan konten statis TypeScript.
- Backend belum tersedia.
- Database belum tersedia.
- Data statis tersebar di 14 file TypeScript.
- UI/UX homepage dan halaman internal sudah dikembangkan.
- Belum ada kontrak REST API yang dibekukan.

**TUJUAN UTAMA:**

Lakukan migrasi arsitektur dari **TypeScript Hardcoded Data → Modular JSON Data → Contract-Driven Static Repository**, sambil mempersiapkan kontrak REST API backend-agnostic untuk integrasi masa depan.

Ketika belum ada backend, seluruh data substantif harus dapat dikelola melalui file JSON berdasarkan delapan domain.

Ketika backend tersedia, sumber data bisa diganti dari Static Repository menjadi API Repository tanpa membangun ulang komponen Svelte maupun mengubah model data yang dikonsumsi UI.

**INI BUKAN TUGAS REDESIGN UI/UX ATAU MEMBANGUN BACKEND.**

---

### 01 — SOURCE INVENTORY: 14 FILE EXISTING

Baca secara lengkap seluruh file berikut sebelum melakukan perubahan.

**A. Domain Content — `src/lib/content/`**

1. `contact.ts`
2. `home.ts`
3. `media.ts`
4. `profile.ts`
5. `public-info.ts`
6. `publications.ts`
7. `services.ts`

**B. Homepage Data — `src/routes/(beranda)/data/`**

8. `01-intro.ts`
9. `02-role.ts`
10. `03-services.ts`
11. `04-coverage.ts`
12. `05-performance.ts`
13. `06-updates.ts`
14. `07-connect.ts`

Selain file tersebut, audit seluruh pemakaian data pada:

- `src/routes/**/+page.ts`
- `src/routes/**/+page.server.ts`, apabila ada
- `src/routes/**/*.svelte`
- `src/lib/api/client.ts`
- `src/routes/_shell/data/navigation.ts`

File-file consumer tersebut hanya untuk dependency tracing dan compatibility audit. Jangan memodifikasinya tanpa kebutuhan yang dibuktikan.

**Wajib membaca versi file terbaru dari repository. Jangan menggunakan isi file lama dari percakapan sebagai pengganti source aktual.**

Jika tidak mempunyai akses ke repository, minta file-file tersebut sebelum mengklaim audit lengkap.

---

### 02 — ARCHITECTURAL PRINCIPLES

Gunakan empat prinsip utama.

**A. Contract-First**

Definisikan kontrak data sebelum mengubah sumber data frontend.

Kontrak harus dapat diimplementasikan oleh Django, Laravel, FastAPI, NestJS, Rust Axum, Go, atau framework backend lainnya.

Jangan menentukan backend framework secara permanen.

**B. SOLID**

- Single Responsibility: pisahkan JSON, validator, repository, mapper, loader, dan UI.
- Open/Closed: adapter API dapat ditambahkan tanpa mengubah domain contract.
- Liskov Substitution: Static Repository dan API Repository wajib menghasilkan perilaku dan kontrak konsisten.
- Interface Segregation: repository interface dipisah per domain.
- Dependency Inversion: loader tidak bergantung langsung pada implementasi HTTP atau format penyimpanan.

Jangan overengineering dengan banyak class, abstract factory, atau dependency injection container jika TypeScript interface dan fungsi biasa sudah cukup.

**C. Doubt-Driven Development**

Jangan menganggap informasi di frontend pasti benar secara faktual.

Pisahkan:

- Fakta yang didukung sumber.
- Data existing yang belum diverifikasi.
- Data yang saling bertentangan.
- Konfigurasi presentasi.
- Nilai hasil derivasi.

Jangan memperbaiki angka, URL, nama pejabat, dokumen, atau SLA secara diam-diam.

**D. Backward Compatibility**

Semua UI, route, ID, slug, dan kontrak view-model existing harus tetap kompatibel.

---

### 03 — TARGET EIGHT DOMAIN MODULES

Bangun delapan kelompok data berikut:

| Domain                 | Sumber                                                  | Isi                                                               |
| ---------------------- | ------------------------------------------------------- | ----------------------------------------------------------------- |
| `institution`        | `profile.ts`, `02-role.ts`                          | Profil, visi, misi, fungsi, dasar hukum, organisasi, pimpinan     |
| `services`           | `services.ts`, `03-services.ts`                     | Katalog layanan, portal, FAQ, persyaratan, alur, pengaduan        |
| `contacts`           | `contact.ts`, `07-connect.ts`                       | Alamat, telepon, WhatsApp, email, peta, sosial media, jam layanan |
| `public_information` | `public-info.ts`                                      | Regulasi, dokumen, LAKIP, survei, sosialisasi, PPID               |
| `publications`       | `publications.ts`, `06-updates.ts`                  | Berita, artikel, topik edukasi, video, metadata media             |
| `coverage`           | `04-coverage.ts`, `02-role.ts`                      | Wilayah kerja, kabupaten/kota, ISR, sektor pemanfaatan spektrum   |
| `performance`        | `05-performance.ts` dan metrik lintas file            | Indikator kinerja, monitoring, SLA, IKM, distribusi layanan       |
| `site_content`       | `01-intro.ts`, `home.ts`, bagian editorial homepage | Hero, slogan, headline, Quick Access, kurasi konten               |

Setiap fakta hanya boleh mempunyai satu domain owner.

Homepage dan halaman internal harus menggunakan data dari canonical owner tersebut.

Jangan membuat duplikasi data untuk memenuhi kebutuhan komponen.

---

### 04 — TARGET PROJECT STRUCTURE

Gunakan struktur target sebagai berikut. Sesuaikan granularitas dengan data aktual; jangan membuat file kosong atau modul yang belum dibutuhkan.

```text
src/
├── lib/
│   ├── data/
│   │   ├── institution/
│   │   │   ├── profile.json
│   │   │   ├── functions.json
│   │   │   ├── organization.json
│   │   │   └── legal-bases.json
│   │   │
│   │   ├── services/
│   │   │   ├── catalog.json
│   │   │   ├── portals.json
│   │   │   ├── faqs.json
│   │   │   └── complaint.json
│   │   │
│   │   ├── contacts/
│   │   │   └── office.json
│   │   │
│   │   ├── public_information/
│   │   │   ├── documents.json
│   │   │   └── ppid.json
│   │   │
│   │   ├── publications/
│   │   │   ├── articles.json
│   │   │   ├── education.json
│   │   │   └── featured-video.json
│   │   │
│   │   ├── coverage/
│   │   │   ├── districts.json
│   │   │   ├── spectrum-applications.json
│   │   │   └── summary.json
│   │   │
│   │   ├── performance/
│   │   │   ├── metrics-2025.json
│   │   │   ├── distribution-2025.json
│   │   │   └── reports.json
│   │   │
│   │   └── site_content/
│   │       ├── hero.json
│   │       └── homepage.json
│   │
│   ├── contracts/
│   │   ├── schemas/
│   │   ├── types/
│   │   └── index.ts
│   │
│   ├── repositories/
│   │   ├── interfaces/
│   │   ├── static/
│   │   └── api/
│   │
│   ├── mappers/
│   │
│   ├── content/
│   │   └── [existing TypeScript compatibility modules]
│   │
│   └── api/
│       └── client.ts
│
└── routes/
    └── (beranda)/
        ├── data/
        └── sections/

docs/
├── api/
│   └── openapi.yaml
├── architecture/
│   ├── data-inventory.md
│   ├── data-mapping.md
│   └── migration-plan.md
└── governance/
    └── verification-register.md

scripts/
└── data/
```

Ini adalah rancangan target, bukan alasan untuk membuat file yang tidak diperlukan.

**Jangan memindahkan file `.svelte`, styling, atau aset visual.**

---

### 05 — DATA CLASSIFICATION & NORMALIZATION

Audit setiap field dari 14 file sumber.

Gunakan klasifikasi:

- `BACKEND_DOMAIN`
- `FRONTEND_PRESENTATION`
- `FRONTEND_CONFIGURATION`
- `DERIVED`
- `NEEDS_VERIFICATION`
- `DEPRECATED_CANDIDATE`

Buat mapping dengan format:

`File | Export/Object | Field Path | Existing Type | Existing Value | Classification | Domain Owner | Target JSON | DTO Field | Transformation | Consumers | Evidence`

Contoh pengelompokan:

**Backend domain data**

- Nama lembaga.
- Nama pimpinan.
- Alamat dan nomor kontak.
- Katalog layanan.
- URL portal resmi.
- Dokumen publik.
- Judul dan isi artikel.
- Statistik dan periode.
- Data ISR per wilayah.

**Frontend presentation**

- Tailwind classes.
- Card layout.
- SVG path.
- CSS gradient.
- Icon component.
- Animation configuration.
- Image aspect ratio.
- Import gambar `.webp`.
- Responsive breakpoint.

**Derived**

- Jumlah kabupaten/kota jika bersumber dari daftar wilayah.
- Jumlah artikel terbaru.
- Total statistik yang boleh dihitung jika definisi dan periode kompatibel.
- Formatted metric.
- Formatted publication date.
- Google Maps URL yang dibentuk dari koordinat.

**Frontend configuration**

- Jumlah berita yang tampil.
- Urutan section.
- Konfigurasi navigasi.
- Pengaturan komponen interaktif.

Jangan mengubah nilai saat ekstraksi kecuali transformasi tersebut lossless dan teruji.

Untuk data angka, gunakan numeric value, unit, period, dan source metadata jika dapat dibuktikan.

Jika bentuk asli diperlukan untuk parity, gunakan mapper atau snapshot nilai existing. Jangan menyimpan format tampilan sebagai sumber numerik permanen.

---

### 06 — CANONICAL JSON DATA

Pindahkan seluruh konten substantif ke JSON modular.

**Ketentuan JSON:**

1. JSON valid dan UTF-8.
2. Tidak ada komentar di file `.json`.
3. Tidak mengandung kode TypeScript atau JavaScript.
4. Tidak mengandung import bundler.
5. Tidak mengandung komponen Svelte.
6. Tidak mengandung dependensi UI.
7. ID dan slug existing tidak berubah.
8. Tautan resmi tidak diganti tanpa bukti.
9. Optional dan nullable harus dinyatakan jelas.
10. Setiap kumpulan data mempunyai schema.
11. Jangan menambahkan konten dummy untuk memenuhi schema.
12. Data existing tidak boleh hilang.
13. Semua foreign reference harus dapat diresolusikan.
14. File JSON hanya menyimpan informasi yang memang menjadi tanggung jawab modulnya.

Untuk media lokal, gunakan asset registry atau mapper yang mempertahankan Vite import existing.

Jangan memindahkan path hasil import bundler langsung menjadi data JSON domain.

Pastikan `publications` tetap mampu menggunakan media lokal, media URL eksternal, dan video YouTube tanpa kehilangan metadata.

**Expected result:** setelah migrasi, developer cukup mengedit file JSON untuk memperbarui data substantif, kemudian menjalankan validasi dan build/deploy ulang.

---

### 07 — CONTRACT FOUNDATION

Gunakan tiga bentuk kontrak:

**Canonical schema:** JSON Schema Draft 2020-12.

**Frontend typing:** TypeScript DTO.

**Backend interoperability:** OpenAPI 3.1.

Tetapkan satu sumber definisi schema yang kanonis. Jangan memelihara tiga definisi independen yang berpotensi berbeda.

Buat kontrak per domain.

Minimal shared contracts:

- `SourceReferenceDTO`
- `VerificationStatus`
- `PublicationStatus`
- `PeriodDTO`
- `MetricDTO`
- `MediaReferenceDTO`
- `ApiResponse<T>`
- `ApiError`
- `PaginationMeta`

Definisikan:

- Required fields.
- Optional fields.
- Nullable fields.
- Enum values.
- Stable IDs.
- Date format.
- Numeric boundaries.
- URL format.
- Cross-domain references.
- Publication visibility.
- Source provenance.
- Schema version.

Gunakan strict TypeScript.

Hindari `any`, casting sembarangan, dan schema yang terlalu permisif.

---

### 08 — BACKEND-AGNOSTIC REST API CONTRACT

Backend belum ada.

**Jangan membuat server backend atau database.**

Rancang kontrak REST API yang nantinya bisa digunakan framework apa pun.

Base path:

`/api/v1/public`

Usulan endpoint:

```text
GET /api/v1/public/institution
GET /api/v1/public/institution/functions
GET /api/v1/public/institution/leaders

GET /api/v1/public/services
GET /api/v1/public/services/{slug}
GET /api/v1/public/portals
GET /api/v1/public/faqs
GET /api/v1/public/complaints

GET /api/v1/public/contacts

GET /api/v1/public/documents
GET /api/v1/public/documents/{id}
GET /api/v1/public/ppid

GET /api/v1/public/articles
GET /api/v1/public/articles/{slug}
GET /api/v1/public/education
GET /api/v1/public/education/{slug}

GET /api/v1/public/coverage
GET /api/v1/public/coverage/districts
GET /api/v1/public/coverage/spectrum-applications

GET /api/v1/public/performance?year=2025

GET /api/v1/public/site-content/homepage
```

Endpoint tersebut adalah proposal; evaluasi kebutuhan sebenarnya dan hindari overengineering.

Sediakan:

- OpenAPI 3.1.
- Endpoint documentation.
- Query parameter contract.
- Response schema.
- Error schema.
- Pagination jika diperlukan.
- Filtering dan sorting.
- JSON examples dari data existing.
- Nullability contract.
- Schema versioning.
- Backward compatibility policy.

Endpoint publik hanya mendukung read-only.

Tidak ada kewajiban membuat POST, PUT, PATCH, DELETE, authentication backend, database model, ataupun admin dashboard pada fase ini.

Jangan mengklaim endpoint sudah aktif.

---

### 09 — STATIC REPOSITORY

Buat desain serta implementasi Static Repository yang membaca data JSON lokal dan mengembalikan DTO sesuai kontrak.

Repository interface dibagi per domain:

```text
InstitutionReader
ServicesReader
ContactsReader
PublicInformationReader
PublicationsReader
CoverageReader
PerformanceReader
SiteContentReader
```

Gunakan SOLID tanpa membuat class hierarchy yang tidak perlu.

Implementasi static dan calon implementasi HTTP harus mematuhi interface yang sama.

Perilaku repository harus konsisten terkait:

- Data tidak ditemukan.
- Invalid schema.
- Filter dan sorting.
- Status publikasi.
- Unknown ID/slug.
- Error handling.
- Null/optional properties.

Untuk sekarang, **hanya Static Repository yang diaktifkan**.

API Repository cukup didefinisikan interface serta strategi implementasinya. Jangan membuat placeholder yang melempar `Not implemented` dalam jalur aplikasi yang aktif.

Jangan membuat mock backend hanya untuk membaca JSON.

---

### 10 — VIEW-MODEL COMPATIBILITY

Komponen Svelte existing harus tetap bekerja.

Pertahankan struktur view-model pada:

```text
01-intro.ts
02-role.ts
03-services.ts
04-coverage.ts
05-performance.ts
06-updates.ts
07-connect.ts
```

Ubah tanggung jawabnya secara bertahap:

**Sebelum:**

- View-model menyimpan data substantif sekaligus presentasi.

**Sesudah:**

- JSON menyimpan data substantif.
- Repository mengambil dan memvalidasi data.
- Mapper menggabungkan data dengan konfigurasi presentasi.
- View-model menghasilkan bentuk yang dikenali komponen.
- Komponen Svelte merender tanpa redesign.

Audit semua consumer sebelum mengganti implementasi export.

Penting: TypeScript object yang diimpor oleh komponen saat evaluasi modul tidak otomatis setara dengan data asynchronous yang diberikan loader.

Jika sebuah view-model harus dibuat melalui repository asynchronous, rancang penyesuaian loader dan composition function secara kompatibel.

Jangan menciptakan import cycle antara repository, mapper, content, dan route.

Jangan mengubah `+page.ts` menjadi `+page.server.ts` secara massal tanpa mengaudit adapter SvelteKit dan strategi deployment existing.

Jika diperlukan perubahan wiring pada `.svelte`, lakukan hanya yang minimal dan dibuktikan oleh dependency trace; jangan mengubah HTML, class, tata letak, atau perilaku interaksi secara tidak perlu.

---

### 11 — DATA SOURCE CONFIGURATION

Rancang mekanisme pemilihan sumber data:

- `static`
- `api`
- `api-with-fallback`

**Mode aktif saat ini: `static`.**

Pada mode statis:

- JSON lokal menjadi source of truth.
- Validasi dijalankan saat development/CI/build.
- Frontend berfungsi penuh tanpa backend.
- Perubahan JSON yang dibundel membutuhkan build/deploy ulang.

Pada mode API di masa depan:

- Backend menjadi source of truth.
- API Repository mengambil JSON response.
- Response divalidasi sesuai kontrak.
- Mapper dan UI tetap kompatibel.

Pada mode fallback:

- Tentukan kebijakan per domain.
- Jangan diam-diam menyajikan data lama sebagai informasi terbaru.
- Catat source mode serta usia snapshot.
- Jangan pernah menggunakan fallback statis untuk data sensitif atau mutakhir bila tidak aman.
- Tentukan timeout, cache, dan strategi kegagalan ketika backend nantinya tersedia.

Tidak perlu mengaktifkan mode API sekarang.

---

### 12 — DOUBT-DRIVEN DEVELOPMENT

Terapkan evidence-first validation.

Audit masalah yang sudah diketahui dari data existing:

**Institution:**

- Identitas pimpinan pada profil dibanding berita pelantikan.
- Periode dan status jabatan.

**Coverage:**

- Luas wilayah pada ringkasan profil vs total distrik.
- Definisi `totalIsr` vs `monitoredIsr`.
- Periode dan sumber nilai ISR.

**Performance:**

- IKM dan integritas.
- Statistik monitoring dan inspeksi.
- SLA 1 × 24 jam.
- Distribusi output pelayanan.
- Grafik SLA yang menggunakan SVG statis, bukan time-series yang telah diverifikasi.

**Public Information:**

- Kesesuaian LAKIP 2024 dan 2025.
- Kelengkapan data survei.
- Materi Sosialisasi Tahun 2026.
- Perbedaan kontak PPID pusat dan Balmon.

**Services:**

- Empat layanan internal vs delapan portal Sarpel.
- Perizinan ISR vs Billing ISR.
- ISR Maritim vs SERENA.
- Sertifikasi perangkat vs sertifikasi operator radio.

Buat Verification Register berisi:

`ID | Domain | Field | Existing Value | Source File | Evidence | Discrepancy | Risk | Status | Required Action`

Gunakan status:

- `verified`
- `source_listed`
- `pending_review`
- `conflict`
- `unverified`

Jangan mengklaim verifikasi sumber eksternal tanpa benar-benar membukanya.

Keberhasilan schema validation tidak berarti data faktual benar.

Data bermasalah harus dipertahankan secara transparan dalam baseline, bukan diubah secara spekulatif.

---

### 13 — TESTING & PARITY GATES

Siapkan pengujian untuk memastikan migrasi tidak merusak frontend.

**T1 — Source Inventory**
Seluruh field substantif dari 14 file memiliki mapping.

**T2 — JSON Syntax**
Semua JSON dapat di-parse.

**T3 — JSON Schema**
Semua file memenuhi schema domain.

**T4 — Identity Integrity**
Tidak ada ID/slug duplikat dalam ruang identitas yang mensyaratkan keunikan.

**T5 — Reference Integrity**
Semua referensi antar-domain valid.

**T6 — Static Data Parity**
Nilai existing yang harus dipertahankan tidak hilang atau berubah.

**T7 — Repository Contract**
Static Repository memenuhi interface domain.

**T8 — View-Model Compatibility**
Komponen dapat menerima hasil mapper tanpa breaking change.

**T9 — Route Integrity**
Navigasi dan slug berita tetap dapat diakses.

**T10 — Link Integrity**
URL kontak, delapan portal, dan dokumen tetap sesuai baseline.

**T11 — Visual Non-Regression**
Tidak ada perubahan layout, styling, atau struktur interaksi tanpa persetujuan.

**T12 — TypeScript**
Jalankan `pnpm check` jika repository dan dependencies tersedia.

**T13 — Build**
Jalankan `pnpm build` jika lingkungan tersedia.

**T14 — Schema Drift**
DTO, JSON Schema, dan OpenAPI tetap konsisten.

**T15 — Future API Substitution**
Periksa secara statis atau melalui contract test bahwa API Repository kelak bisa memenuhi interface yang sama; jangan menganggap backend sudah tersedia.

Bedakan hasil `PASS`, `FAIL`, `BLOCKED`, dan `NOT_RUN`.

Jangan melaporkan pengujian PASS bila belum dieksekusi.

---

### 14 — IMPLEMENTATION WORKFLOW

Kerjakan sesuai urutan berikut.

**H0 — Audit & Baseline**

- Baca seluruh 14 file.
- Trace consumer.
- Buat source inventory.
- Buat duplicate register.
- Catat data conflicts.
- Tetapkan baseline parity.

**Gate:** tidak ada field substantif yang tidak terpetakan.

**H1 — Contract Foundation**

- Tentukan canonical domain ownership.
- Rancang JSON Schema.
- Rancang TypeScript DTO.
- Susun OpenAPI 3.1.
- Tentukan repository interfaces.

**Gate:** delapan domain mempunyai definisi data yang konsisten.

**H2 — TypeScript to JSON Migration**

- Ekstrak data per domain.
- Pertahankan isi dan identitas existing.
- Pisahkan media dan styling.
- Jalankan validasi serta parity test.

**Gate:** tidak ada kehilangan data atau silent modification.

**H3 — Static Repository**

- Implementasikan pembaca JSON.
- Terapkan validasi.
- Tambahkan error handling.
- Integrasikan repository interface.

**Gate:** seluruh modul dapat dibaca tanpa backend.

**H4 — SvelteKit Integration**

- Buat mapper.
- Sambungkan loader secara bertahap.
- Pertahankan view-model dan halaman.
- Uji route, data, dan UI.

**Gate:** tidak ada breaking change dan build lulus.

**H5 — API Contract Readiness**

- Finalisasi OpenAPI.
- Dokumentasikan strategi HTTP adapter.
- Pastikan backend independence.
- Siapkan contract tests untuk integrasi masa depan.

**Gate:** kontrak siap diimplementasikan backend apa pun, tanpa mengklaim sudah terhubung.

---

### 15 — IMPLEMENTATION PRIORITY

Lakukan H0–H1 untuk seluruh 14 file terlebih dahulu agar batas delapan domain tidak bertentangan.

Kemudian migrasikan H2–H4 dalam urutan:

1. `contacts` — pilot pertama.
2. `services` — katalog, portal, FAQ, pengaduan.
3. `public_information` — regulasi, dokumen, PPID.
4. `publications` — berita, edukasi, media.
5. `institution` — profil, fungsi, organisasi.
6. `coverage` — wilayah dan statistik ISR.
7. `performance` — statistik kinerja dan periode.
8. `site_content` — konten editorial homepage.

Gunakan incremental migration.

Jangan sekaligus menghapus semua source TypeScript lama.

Setelah tiap domain selesai, jalankan test gate sebelum lanjut ke domain berikutnya.

---

### 16 — DELIVERABLES

Hasil akhir harus berisi:

**A. Data Inventory**
`docs/architecture/data-inventory.md`

Audit lengkap 14 file beserta field, dependency, dan klasifikasinya.

**B. Data Mapping**
`docs/architecture/data-mapping.md`

Mapping data TypeScript existing menuju JSON dan DTO.

**C. Modular JSON**
`src/lib/data/`

Seluruh data substantif yang sudah dipetakan pada delapan domain.

**D. Canonical Contracts**
`src/lib/contracts/`

JSON Schema, TypeScript DTO, dan tipe bersama.

**E. OpenAPI**
`docs/api/openapi.yaml`

Kontrak backend-agnostic versi 1.

**F. Static Repository**
`src/lib/repositories/`

Domain interfaces dan static implementations.

**G. View-Model Mappers**
`src/lib/mappers/`

Transformasi DTO menuju bentuk data existing.

**H. Data Governance**
`docs/governance/verification-register.md`

Daftar discrepancy dan data yang membutuhkan verifikasi resmi.

**I. Tests**
Pengujian JSON, schema, parity, kontrak, dan integrasi.

**J. Migration Report**
`docs/architecture/migration-plan.md`

Status tiap domain, perubahan file, test gate, serta prosedur rollback.

---

### 17 — STRICT IMPLEMENTATION RULES

1. Jangan redesign UI/UX.
2. Jangan mengubah komponen visual yang tidak relevan.
3. Jangan membuat backend sekarang.
4. Jangan memilih backend framework secara permanen.
5. Jangan membuat database.
6. Jangan menambahkan library tanpa justifikasi teknis.
7. Jangan mengganti URL resmi secara spekulatif.
8. Jangan mengubah data pemerintah tanpa bukti.
9. Jangan membuat dummy data sebagai pengganti data existing.
10. Jangan memindahkan styling atau komponen visual ke JSON domain.
11. Jangan merusak import existing.
12. Jangan menghapus file TypeScript sebelum consumer selesai dimigrasikan.
13. Jangan membuat kontrak yang hanya kompatibel dengan satu framework backend.
14. Jangan menyatakan data terbaru/verified tanpa sumber yang relevan.
15. Jangan mengklaim test berhasil tanpa hasil eksekusi.
16. Jangan melakukan refactor di luar scope.
17. Jangan mengubah nama route, ID, atau slug secara sembarangan.
18. Jangan membuat aplikasi admin baru.
19. Jangan membuat dashboard baru.
20. Jangan mencampur konfigurasi presentasi dengan canonical domain data.

---

### 18 — OUTPUT REQUIREMENTS

Jika lingkungan dapat mengakses dan mengedit repository:

- Kerjakan per fase dan domain.
- Tampilkan daftar seluruh file yang dibuat dan diubah.
- Berikan kode lengkap untuk setiap file yang diubah bila diminta di chat, menggunakan code block sesuai bahasa.
- Jangan gunakan placeholder atau potongan parsial sebagai pengganti file produksi.
- Jalankan validasi aktual.
- Laporkan status PASS/FAIL/BLOCKED/NOT_RUN secara jujur.
- Jangan menghapus baseline hingga parity selesai.

Jika lingkungan tidak mampu mengedit repository atau mengeksekusi tests:

- Jangan mengklaim implementasi sudah dilakukan.
- Hasilkan technical design package yang lengkap.
- Hasilkan handoff prompt untuk Google Antigravity atau Codex.
- Sertakan mapping, kontrak, urutan perubahan, dan acceptance criteria.
- Tandai pekerjaan implementasi sebagai pending.

**Aturan akhir: jangan menghasilkan wireframe, redesign homepage, atau rancangan dashboard sebagai pengganti migrasi data dan kontrak API.**

---

## FINAL EXPECTATION

Saya ingin website Balmon Pekanbaru mencapai arsitektur:

**Modular JSON → Validated DTO → Static Repository → View-Model Mapper → SvelteKit → Existing UI/UX**

Dan siap beralih ke:

**Backend REST API → Validated DTO → API Repository → View-Model Mapper → SvelteKit → Existing UI/UX**

Dengan delapan domain yang konsisten, satu sumber data substantif, penerapan SOLID, Doubt-Driven Development, dan kontrak API yang bebas framework backend.

**Mulai dari H0: audit seluruh 14 file. Lanjutkan H1 untuk semua domain, kemudian migrasikan satu domain per tahap. Jangan langsung membuat backend.**
