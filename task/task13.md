
# TASK 13 — CONTENT CONSTRAINTS & UI RESILIENCE CONTRACT

## Balmon Pekanbaru — Static JSON + REST API Content Safety Architecture

### 00. ROLE & OBJECTIVE

Berperanlah sebagai Senior Software Architect, SvelteKit Engineer, TypeScript Engineer, Data Contract Engineer, UI Resilience Engineer, dan Software Quality Engineer.

Project root:

`D:\KERJA\magang hub\batch2\Balaimonitor\balmon-pekanbaru`

Technology stack:

- SvelteKit 2 dan Svelte 5
- TypeScript
- Tailwind CSS v4
- shadcn-svelte
- Lucide
- pnpm
- JSON Schema Draft 2020-12
- OpenAPI 3.1
- Vitest

**OBJECTIVE**

Implementasikan Content Constraints & UI Resilience Contract untuk menjamin data dari Static JSON maupun REST API tidak menyebabkan kerusakan visual, overflow, layout shift, pemotongan informasi penting, atau inkonsistensi komponen.

Gunakan pendekatan:

**Store Complete Data → Validate Semantics → Prepare Presentation → Render Safely.**

Sistem harus mendukung:

1. Validasi struktur data.
2. Hard limits untuk batas yang memang wajib.
3. Soft limits untuk rekomendasi panjang konten.
4. Content budget untuk komponen UI.
5. Perlindungan overflow responsif.
6. Penanganan data ekstrem dan tidak lengkap.
7. Perlindungan aset media.
8. Konsistensi Static Repository dan API Repository.
9. Backward compatibility.
10. Kesiapan redesign UI/UX masa depan.

**Jangan mengubah isi atau menghilangkan data resmi hanya demi menyesuaikan batas visual.**

---

### 01. MANDATORY LOCAL SKILLS

Sebelum menganalisis atau mengubah kode, inspeksi seluruh skill yang tersedia di:

`.agents/skills/`

Daftar skill:

- `anti-prose-slop`
- `antislop-layoutmobile`
- `antislop-ui`
- `caveman`
- `doubt-driven-development`
- `lighthouse`
- `microinteractions`
- `ponytail`
- `software-architecture-design`
- `solid`
- `svelte-code-writer`
- `ui-ux-pro-max`

Baca `SKILL.md` dari setiap skill yang tersedia, lalu ikuti instruksi yang relevan dengan tugas.

Prioritas implementasi:

1. `solid` — pemisahan tanggung jawab dan ketergantungan antarlapisan.
2. `software-architecture-design` — desain kontrak dan integrasi existing.
3. `doubt-driven-development` — audit berbasis bukti dan negative-path testing.
4. `svelte-code-writer` — implementasi sesuai praktik Svelte 5/SvelteKit.
5. `antislop-layoutmobile` — ketahanan tampilan mobile.
6. `antislop-ui` dan `ui-ux-pro-max` — aturan komponen, keterbacaan, responsivitas.
7. `lighthouse` — kualitas performa dan aksesibilitas.
8. `anti-prose-slop` — kualitas teks ringkas, informatif, dan tidak generik.
9. Skill lainnya digunakan berdasarkan cakupan yang ditemukan dalam instruksi aktualnya.

Jangan mengarang kemampuan atau aturan skill yang belum dibaca.

Jika suatu skill tidak ditemukan, catat `NOT_AVAILABLE` dan lanjutkan dengan prinsip engineering yang relevan.

Terapkan juga **KISS (Keep It Simple, Stupid)**.

Jangan menambah abstraction layer, dependency, service, atau konfigurasi yang tidak diperlukan.

---

### 02. EXISTING ARCHITECTURE — DO NOT BREAK

Task 11 sudah membangun:

`Modular JSON → Static Repository → DTO → Mapper → SvelteKit UI`

Task 12 sudah membangun mekanisme:

`Config → Provider Selector → Static/API Repository → DTO Validation → Mapper → SvelteKit Loader → UI`

Delapan canonical domains:

1. `contacts`
2. `institution`
3. `services`
4. `public_information`
5. `publications`
6. `coverage`
7. `performance`
8. `site_content`

Data statis tersimpan pada:

`src/lib/data/`

Kontrak pada:

`src/lib/contracts/`

Repository pada:

`src/lib/repositories/`

Mapper pada:

`src/lib/mappers/`

Konfigurasi pada:

`src/lib/config/`

HTTP integration pada:

`src/lib/api/`

Loader berada pada:

`src/routes/**/+page.ts`

Jangan mengubah switching behavior Task 12.

Jangan memaksa semua domain kembali ke static repository.

Jangan mengubah API contract tanpa analisis compatibility.

**Periksa implementasi aktual terlebih dahulu; jangan menganggap seluruh hasil Task 11/12 sudah sempurna hanya berdasarkan laporan.**

---

### 03. PHASE 13.0 — COMPLETE DATA AUDIT

Audit seluruh 22 JSON pada delapan domain.

Baca:

- `src/lib/data/**/*.json`
- `src/lib/contracts/schemas/`
- `src/lib/contracts/types/`
- `src/lib/contracts/validator.ts`
- `src/lib/repositories/`
- `src/lib/mappers/`
- `src/lib/content/`
- `src/routes/**/*.svelte`
- `src/routes/**/+page.ts`
- `docs/api/openapi.yaml`
- `scripts/data/validate.js`

Cari semua field yang dapat memengaruhi UI:

**Text**

- Heading
- Title
- Summary
- Excerpt
- Description
- Body content
- Label
- Navigation text
- CTA text
- Address
- Legal document title
- Agency name
- Person name
- Slug

**Numeric**

- Statistik ISR
- Persentase
- Nilai kinerja
- Tahun dan periode
- Koordinat
- Angka populasi
- Luas wilayah

**Media**

- Image reference
- Video URL
- Document URL
- Aspect ratio
- Media metadata

**Collections**

- News list
- Services list
- District list
- FAQ list
- Documents list
- Education content
- Performance metrics

Untuk setiap field, buat inventory:

`Domain | Source File | Field Path | Type | Observed Length/Range | Consumer UI | Potential Risk | Proposed Constraint | Existing Violations | Evidence`

Untuk field teks, ukur distribusi panjang existing, misalnya minimum, maksimum, dan persentil yang relevan.

Untuk koleksi, ukur jumlah item dan perilaku tampilannya.

**Jangan menetapkan angka hard limit sebelum melihat data aktual.**

Deliverable:

`docs/architecture/task13-content-audit.md`

---

### 04. PHASE 13.1 — CONTENT CONSTRAINT CLASSIFICATION

Klasifikasikan setiap aturan ke salah satu kategori:

**A. HARD CONSTRAINT**

Aturan yang harus dipenuhi secara teknis atau semantik.

Contoh:

- Required fields.
- Enum valid.
- Unik ID dan slug.
- Valid date format.
- Numeric range yang memiliki dasar.
- Latitude dan longitude yang valid.
- URL scheme aman.
- Foreign reference integrity.
- Media type yang didukung.
- Struktur data sesuai kontrak.

Hard constraint dapat menyebabkan validation failure.

**B. SOFT CONTENT BUDGET**

Pedoman editorial yang membantu menjaga keterbacaan layout.

Contoh rekomendasi awal:

- Judul berita: target maksimal 140 karakter.
- Excerpt: target maksimal 240 karakter.
- Ringkasan layanan: target maksimal 200 karakter.
- Deskripsi dokumen: target maksimal 300 karakter.
- Hero heading: target sekitar 40–90 karakter.
- Hero description: target maksimal 220 karakter.
- CTA label: target maksimal 35 karakter.

Angka tersebut adalah hipotesis awal, bukan batas final.

Evaluasi berdasarkan:

1. Panjang konten existing.
2. Kebutuhan informasi.
3. Ruang komponen.
4. Responsivitas.
5. Aksesibilitas.
6. Risiko truncation.
7. Kebutuhan desain baru.

Soft budget menghasilkan warning atau rekomendasi editorial, bukan penghapusan otomatis.

**C. PRESENTATION CONSTRAINT**

Aturan yang diterapkan di UI.

Contoh:

- Line clamp.
- Text wrapping.
- Container minimum width.
- Max width.
- Image aspect ratio.
- Responsive layout.
- Overflow management.
- Pagination.
- Empty states.
- Long-token breaking.

Presentation constraint tidak boleh merusak data canonical.

**D. EXEMPTION**

Field yang tidak boleh dibatasi secara sembarangan:

- Nama resmi lembaga.
- Nama pejabat.
- Alamat resmi.
- Judul peraturan.
- Dasar hukum.
- Judul dokumen resmi.
- Judul buku dan jurnal.
- Kutipan peraturan.
- Isi artikel.
- Isi berita.
- Isi dokumen.
- Informasi layanan yang diwajibkan.

Untuk konten resmi panjang, gunakan layout fleksibel atau summary terpisah.

Jangan menerapkan generic `maxLength` terhadap semua string.

---

### 05. CONTENT CONTRACT DESIGN

Bangun satu spesifikasi aturan konten yang dapat diaudit dan digunakan oleh static validation maupun backend masa depan.

Rekomendasi lokasi dokumentasi:

`docs/architecture/content-ui-contract.md`

Jika diperlukan konfigurasi machine-readable, gunakan lokasi yang paling sesuai dengan struktur existing, misalnya:

`src/lib/contracts/content-policy.ts`

Jangan membuat file baru jika aturan yang sama sudah dapat direpresentasikan oleh schema existing atau utilitas yang ada.

Setiap content rule harus memiliki:

- Field/domain.
- Constraint type.
- Minimum/maximum yang disetujui.
- Severity.
- Justification.
- Consumer context.
- Exception policy.
- Validation message.
- Source of truth.

KISS RULE:

Hindari duplicated constraint definitions.

Jangan menulis batas panjang secara independen pada JSON Schema, mapper, UI, dan backend documentation jika menyebabkan drift.

Definisikan ownership aturan secara jelas.

Bila JSON Schema merupakan canonical schema, turunkan aturan yang relevan dari schema tersebut atau pastikan konsistensinya melalui test.

Jangan membuat framework content-policy generik yang kompleks.

---

### 06. JSON SCHEMA & API CONTRACT INTEGRATION

Audit dan perkuat:

- 8 JSON Schema domain.
- TypeScript DTO.
- OpenAPI 3.1.
- Runtime validator.
- Static data validator.

Pastikan:

1. Required/optional/nullable konsisten.
2. Hard constraints diterapkan secara benar.
3. Batas numerik memiliki justifikasi.
4. Enum konsisten.
5. Format URL dan tanggal valid.
6. Tidak ada silent coercion.
7. API response divalidasi saat runtime.
8. Static JSON juga benar-benar divalidasi terhadap schema.
9. Error ditampilkan secara terstruktur.
10. Schema changes tidak merusak Task 12.

Audit khusus `src/lib/contracts/validator.ts`.

Jangan menganggap custom validator otomatis mendukung keseluruhan Draft 2020-12.

Periksa keyword yang digunakan oleh schema existing terhadap keyword yang benar-benar didukung validator.

Jika terdapat keterbatasan, pilih penyelesaian paling sederhana dan teruji. Penggunaan validator standar seperti Ajv diperbolehkan jika memang dibutuhkan, setelah mengevaluasi dependency yang sudah ada.

Jangan mengklaim full JSON Schema compliance jika hanya sebagian keyword didukung.

**Backward compatibility wajib dipertahankan.**

---

### 07. PRESERVE CANONICAL DATA

Jangan melakukan hal berikut:

- Truncate judul berita di JSON.
- Menghapus paragraf panjang.
- Memperpendek alamat resmi.
- Mengubah nama lembaga.
- Mengganti angka statistik.
- Mengubah periode laporan.
- Mengubah isi regulasi.
- Mengganti sumber referensi.
- Mengubah ID/slug.
- Menghapus artikel yang melanggar soft budget.
- Menyembunyikan data untuk membuat test PASS.

Jika existing data melampaui batas usulan:

1. Catat panjang aktual.
2. Identifikasi consumer.
3. Tentukan hard atau soft limit.
4. Uji apakah layout bisa menangani konten.
5. Berikan warning editorial jika relevan.
6. Jangan memodifikasi canonical content tanpa persetujuan.

Jika perlu menambahkan field `shortTitle`, `summary`, atau `displayLabel`, lakukan hanya setelah ada bukti kebutuhan yang nyata, tanpa menghilangkan field canonical.

---

### 08. PHASE 13.2 — PRESENTATION SAFETY

Audit komponen Svelte yang menampilkan data dinamis.

Periksa:

- Homepage hero.
- Quick Access.
- Services cards.
- Complaint section.
- Profile information.
- Organization cards.
- Coverage cards.
- Performance metrics.
- News cards.
- News detail.
- Documents list.
- PPID page.
- Education cards.
- Contact section.
- Navigation dan footer.

Untuk masing-masing komponen, identifikasi:

1. Risiko judul panjang.
2. Risiko deskripsi panjang.
3. Risiko long unbroken words.
4. Risiko URL panjang.
5. Risiko angka besar.
6. Risiko koleksi banyak.
7. Risiko media gagal.
8. Risiko konten kosong.
9. Risiko mobile horizontal overflow.
10. Risiko layout shift.

**Jangan melakukan redesign.**

Tambahkan perlindungan hanya ketika terbukti diperlukan.

### Text safety

Gunakan kombinasi yang tepat:

- `min-w-0`
- `max-w-full`
- `overflow-wrap: anywhere` pada konteks yang benar.
- `break-words` jika sesuai.
- `line-clamp-*` pada preview cards.
- Natural wrapping pada full detail.
- Flexible grid/flex sizing.
- Responsive typography.

Jangan menggunakan `truncate` pada judul atau informasi penting tanpa menyediakan akses ke teks lengkap.

Untuk card yang menggunakan line clamp, pastikan pengguna dapat membuka detail lengkap.

Jangan menjadikan atribut `title` HTML sebagai satu-satunya cara membaca teks penuh.

### Collection safety

Gunakan:

- Display limit.
- Pagination.
- Load more jika diperlukan.
- Empty state.
- Loading state untuk API.
- Stable keys.

Batas jumlah item yang terlihat tidak berarti membatasi total records di database.

### Numeric safety

Format angka secara konsisten menggunakan `Intl.NumberFormat` atau utilitas existing.

Hindari:

- Nilai statistik tanpa satuan.
- Persentase tanpa definisi.
- Angka yang terpotong karena container terlalu kecil.
- String manual yang tidak konsisten.

### Media safety

Pastikan:

- Aspect ratio konsisten.
- `object-fit` yang tepat.
- Fallback media bila asset gagal.
- Dimensi gambar ditentukan jika memungkinkan.
- Alt text relevan.
- Tidak terjadi layout shift besar.
- Video responsif.
- Tautan file menggunakan URL aman.

Untuk media resmi, jangan memotong informasi penting dalam gambar infografis hanya karena `object-cover`.

---

### 09. PHASE 13.3 — BACKEND INPUT SAFETY READINESS

Backend belum perlu dibuat.

Namun, desain kontrak harus siap diterapkan pada backend ketika tersedia.

Bedakan:

**Input validation**

- Memastikan admin memasukkan data sah.
- Memberikan warning soft budget.
- Menolak hard constraint violation.
- Menyimpan canonical content secara utuh.

**API output validation**

- Memastikan response sesuai schema.
- Menolak tipe/struktur tidak valid.
- Tidak melakukan silent data correction.

**Presentation validation**

- Menjaga komponen aman saat menampilkan data panjang atau tidak biasa.

Dokumentasikan bahwa batas CSS seperti line-clamp tidak boleh menjadi batas panjang field database.

Backend tidak boleh hanya mengandalkan validasi form browser.

Perhatikan Unicode, whitespace normalization, timezone, URL, rich text safety, dan satuan numerik.

Jangan menyimpan HTML/script tidak tepercaya yang dapat dieksekusi langsung dalam Svelte.

Jika rich text diperlukan, gunakan kebijakan sanitization yang jelas. Jangan menambahkan HTML renderer baru tanpa kebutuhan nyata.

---

### 10. STATIC/API PARITY

Task 12 memungkinkan switching:

`static ↔ api`

Pastikan aturan content safety tidak bergantung pada provider tertentu.

### Static mode

- JSON lokal divalidasi.
- Soft budget dapat menghasilkan report warning.
- Hard violation gagal.
- Website tetap berjalan tanpa backend.

### API mode

- Respons HTTP divalidasi.
- Error kontrak tidak ditutupi.
- Data panjang yang sah tetap ditampilkan aman.
- Tidak mengubah informasi backend secara diam-diam.

Test menggunakan mock HTTP yang mengandung data ekstrem tetapi valid.

Jangan menggunakan data produksi untuk payload ekstrem.

Jangan mengubah environment default menjadi API.

---

### 11. PHASE 13.4 — EXTREME CONTENT TESTING

Buat test fixtures terpisah dari 22 canonical JSON.

Minimal skenario:

**Text**

- Empty optional text.
- Missing required text.
- 1-character title.
- 100-character title.
- 250-character title.
- 500-character title.
- 2.000-character description.
- Long unbroken URL.
- Unicode/emoji.
- Newline dan whitespace tidak biasa.
- Teks bahasa Indonesia yang panjang.

**Numeric**

- Zero.
- Negative value pada field yang melarang negatif.
- Very large integer.
- Decimal.
- Null.
- Invalid numeric string.
- Percent out of range.
- Invalid coordinate.

**Collections**

- Empty collection.
- 1 item.
- 10 items.
- 100 items.
- 1.000 items pada test data.
- Duplicate IDs.
- Invalid reference.
- Unexpected sorting.

**Media**

- Missing image.
- Invalid URL.
- Oversized aspect ratio.
- Portrait vs landscape.
- Broken remote asset.
- Missing alt text where required.

**API**

- Valid long content.
- Invalid JSON.
- Missing required field.
- Wrong type.
- Invalid enum.
- HTTP 404.
- HTTP 500.
- Timeout.
- Contract violation.

Bagi test menjadi:

- Contract/unit tests.
- Mapper tests.
- Repository tests.
- UI component tests.
- Browser E2E tests jika tooling tersedia.

Jangan menyatakan visual regression PASS hanya karena `pnpm build` berhasil.

---

### 12. VISUAL REGRESSION & RESPONSIVE TESTING

Gunakan skill `antislop-layoutmobile`, `antislop-ui`, `ui-ux-pro-max`, `svelte-code-writer`, dan `lighthouse` sesuai instruksi aktualnya.

Uji minimal viewport:

- 320 px
- 375 px
- 390 px
- 768 px
- 1024 px
- 1440 px

Untuk setiap viewport, periksa:

- Horizontal overflow.
- Heading wrapping.
- Card height.
- Button overlap.
- Image overflow.
- Grid collapse.
- Table overflow.
- Dynamic content expansion.
- Keyboard navigation.
- Focus visibility.
- Accessible name.
- Full detail readability.

Gunakan browser automation yang sudah tersedia pada repository/lingkungan, tanpa menambah framework baru jika tidak diperlukan.

Jangan mengubah desain visual untuk sekadar membuat screenshot terlihat berbeda.

Tujuan adalah **UI resilience**, bukan UI redesign.

---

### 13. QUALITY GATES

Gunakan quality gates berikut:

| Gate   | Kriteria                                              |
| ------ | ----------------------------------------------------- |
| T13-01 | Inventory seluruh field delapan domain selesai        |
| T13-02 | Hard/soft/presentation/exemption rules terdokumentasi |
| T13-03 | Existing JSON data integrity tetap terjaga            |
| T13-04 | JSON Schema benar-benar divalidasi                    |
| T13-05 | TypeScript DTO dan OpenAPI konsisten                  |
| T13-06 | Runtime API validator sesuai schema                   |
| T13-07 | Tidak ada silent truncation canonical content         |
| T13-08 | Text overflow protection                              |
| T13-09 | Numeric formatting safety                             |
| T13-10 | Media display resilience                              |
| T13-11 | Collections and empty states                          |
| T13-12 | Static/API provider compatibility                     |
| T13-13 | Extreme-content unit tests                            |
| T13-14 | Mobile overflow tests                                 |
| T13-15 | Desktop responsiveness                                |
| T13-16 | Accessibility checks                                  |
| T13-17 | Svelte/TypeScript check                               |
| T13-18 | ESLint                                                |
| T13-19 | Production build                                      |
| T13-20 | Zero unauthorized data modifications                  |
| T13-21 | Visual non-regression evidence                        |
| T13-22 | Final contract documentation                          |

Test status hanya boleh:

- PASS
- FAIL
- BLOCKED
- NOT_RUN

Setiap PASS harus memiliki bukti.

---

### 14. VALIDATION COMMANDS

Gunakan script existing terlebih dahulu:

```powershell
node scripts/data/validate.js

node scripts/data/test-provider-switching.js

pnpm test:unit -- --run

pnpm check

pnpm exec eslint .

pnpm build

git diff --check

git status --short
```

Tambahkan Task 13 tests menggunakan runner existing.

Periksa dan catat exit code.

Jika menjalankan command membutuhkan backend yang tidak tersedia, gunakan mock HTTP sesuai kontrak atau tandai `BLOCKED`.

Jangan membuat backend dummy sebagai pengganti pengujian unit.

---

### 15. IMPLEMENTATION RULES — NON-NEGOTIABLE

1. Terapkan SOLID.
2. Terapkan KISS.
3. Terapkan Doubt-Driven Development.
4. Ikuti local skill instructions.
5. Jangan redesign UI.
6. Jangan mengubah warna, typography, layout atau animasi tanpa kebutuhan yang terbukti.
7. Jangan menambah backend.
8. Jangan menambah database.
9. Jangan menghapus informasi canonical.
10. Jangan memendekkan teks asli secara otomatis.
11. Jangan mengubah 22 JSON untuk sekadar membuat validasi lulus.
12. Jangan mengubah URL dan sumber resmi tanpa bukti.
13. Jangan mengubah struktur JSON secara breaking.
14. Jangan mengubah provider switching Task 12.
15. Jangan menambahkan dependency besar tanpa alasan jelas.
16. Jangan membuat data governance framework yang overengineered.
17. Jangan membuat UI admin atau CMS.
18. Jangan mengklaim screenshot tests bila tidak dijalankan.
19. Jangan melakukan push atau deployment.
20. Jangan mengubah Git history.
21. Jangan mengabaikan existing test failures.
22. Jangan menggunakan `any` atau type assertion untuk menyembunyikan masalah kontrak.
23. Jangan memperlakukan soft budget sebagai hard limit tanpa keputusan eksplisit.
24. Jangan mengubah konten jurnal, buku, regulasi, atau dokumen resmi karena batas panjang kartu.

---

### 16. DELIVERABLES

Hasilkan dokumentasi:

```text
docs/
└── architecture/
    ├── task13-content-audit.md
    ├── content-ui-contract.md
    ├── task13-implementation-report.md
    └── task13-test-report.md
```

Buat atau ubah kode hanya sesuai kebutuhan audit.

Komponen yang mungkin terlibat:

- `src/lib/contracts/`
- `src/lib/mappers/`
- `src/lib/components/`
- `src/routes/**/*.svelte`
- `scripts/data/`
- Unit/browser tests existing.

Jangan membuat utilitas baru jika fitur yang sama sudah ada.

Jika suatu tindakan memerlukan perubahan pada data canonical, hentikan perubahan tersebut dan dokumentasikan rekomendasinya untuk persetujuan.

---

### 17. FINAL REPORT

Laporan akhir harus menjelaskan:

1. Jumlah domain dan JSON yang diaudit.
2. Jumlah field yang diklasifikasikan.
3. Hard constraints yang ditetapkan.
4. Soft content budgets yang diusulkan.
5. Field resmi yang memperoleh exemption.
6. Existing data yang melampaui rekomendasi.
7. Komponen yang berisiko overflow.
8. Komponen yang diperbaiki.
9. Perubahan JSON Schema.
10. Kompatibilitas OpenAPI dan DTO.
11. Hasil Static/API parity.
12. Hasil extreme-content tests.
13. Hasil mobile dan desktop tests.
14. Hasil aksesibilitas.
15. Hasil lint, check, dan build.
16. Daftar file berubah.
17. Risiko yang belum selesai.
18. Instruksi penggunaan content contract untuk agent UI/UX berikutnya.

Cantumkan evidence untuk setiap keputusan teknis.

Jangan menyatakan keseluruhan Task 13 PASS apabila masih ada gate kritis yang FAIL atau BLOCKED.

---

### 18. DEFINITION OF DONE

Task 13 dinyatakan selesai apabila:

- Seluruh delapan domain diaudit.
- Seluruh data canonical tetap utuh.
- Hard constraints didukung validasi runtime/build yang nyata.
- Soft budgets terdokumentasi tanpa merusak sumber informasi.
- JSON Schema dan API response validation konsisten.
- Komponen yang ditangani tahan terhadap konten panjang.
- Numeric dan media rendering terlindungi.
- Static/API switching tetap berfungsi.
- Unit tests relevan lulus.
- Browser tests dijalankan atau keterbatasannya dilaporkan secara jujur.
- Tidak ada regressions kritis.
- Documentation siap dipakai sebagai konteks redesign UI/UX.

## FINAL OBJECTIVE

Bangun **Content Constraints & UI Resilience Contract** yang reusable untuk Balmon Pekanbaru.

Data boleh berkembang panjang dan jumlahnya meningkat, tetapi tidak boleh merusak layout.

Informasi resmi harus tetap lengkap.

UI boleh membatasi jumlah baris pada preview, tetapi full content harus tetap tersedia melalui detail view atau pola lain yang aksesibel.

Backend masa depan harus menggunakan content contract yang konsisten dengan frontend.

**MULAI DARI PHASE 13.0: AUDIT REAL SOURCE DATA, CONTRACTS, REPOSITORIES, MAPPERS, DAN UI CONSUMERS. JANGAN LANGSUNG MEMODIFIKASI JSON SCHEMA ATAU UI SEBELUM MENEMUKAN BUKTI MASALAH.**
