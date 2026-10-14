# Audit Sumber Data Halaman Profil Balmon

**Project:** balmon-pekanbaru

**Tanggal:** 2026-10-14 10:51:48

> Audit referensi source code. Tidak termasuk komponen UI/UX.

## 1. Lokasi dan Referensi Repository

### ``

- Baris 23: `getCoverageRepository,`
- Baris 24: `getInstitutionRepository,`
- Baris 26: `getPublicInformationRepository,`
- Baris 102: `const pubInfoRepo = getPublicInformationRepository();`
- Baris 104: `const instRepo = getInstitutionRepository();`
- Baris 105: `const covRepo = getCoverageRepository();`
- Baris 309: `const coverageRepo = getCoverageRepository({ fetch: mockFetch, config: mixedConfig });`

### ``

- Baris 71: `export function getPublicInformationRepository(`
- Baris 89: `export function getInstitutionRepository(options?: RepositoryOptions): InstitutionReader {`
- Baris 97: `export function getCoverageRepository(options?: RepositoryOptions): CoverageReader {`

### ``

- Baris 1: `import { getPublicInformationRepository } from '$lib/repositories';`
- Baris 8: `const repo = getPublicInformationRepository({ fetch });`

### ``

- Baris 1: `import { getPublicInformationRepository } from '$lib/repositories';`
- Baris 8: `const repo = getPublicInformationRepository({ fetch });`

### ``

- Baris 2: `getInstitutionRepository,`
- Baris 3: `getPublicInformationRepository,`
- Baris 4: `getCoverageRepository`
- Baris 12: `const institutionRepo = getInstitutionRepository({ fetch });`
- Baris 13: `const publicInfoRepo = getPublicInformationRepository({ fetch });`
- Baris 14: `const coverageRepo = getCoverageRepository({ fetch });`

## 2. Method Pengambilan Data

### ``

- Baris 57: `const lakipDoc = staticPublicInformationRepository.getDocumentByIdSync('lap-lakip-2025');`
- Baris 58: `const coverageSummary = staticCoverageRepository.getSummarySync();`
- Baris 62: `profile: staticInstitutionRepository.getProfileSync(),`
- Baris 63: `functions: staticInstitutionRepository.getFunctionsSync(),`
- Baris 64: `leaders: staticInstitutionRepository.getLeadersSync(),`
- Baris 65: `legalBases: staticInstitutionRepository.getLegalBasesSync(),`
- Baris 107: `export const getProfile = (): ProfileData => profileData;`

### ``

- Baris 113: `expect(instRepo.getProfile()).toBeInstanceOf(Promise);`
- Baris 114: `expect(covRepo.getSummary()).toBeInstanceOf(Promise);`
- Baris 330: `const summary = await coverageRepo.getSummary();`

### ``

- Baris 66: `async getSummary(): Promise<CoverageSummaryDTO> {`

### ``

- Baris 30: `async getProfile(): Promise<InstitutionProfileDTO> {`
- Baris 36: `async getFunctions(): Promise<readonly OperationalFunctionDTO[]> {`
- Baris 54: `async getLeaders(): Promise<readonly OrganizationLeaderDTO[]> {`
- Baris 72: `async getLegalBases(): Promise<readonly LegalBasisDTO[]> {`

### ``

- Baris 43: `async getDocumentById(id: string): Promise<PublicDocumentDTO | undefined> {`

### ``

- Baris 47: `getDocumentById(id: string): Promise<PublicDocumentDTO | undefined>;`
- Baris 64: `getProfile(): Promise<InstitutionProfileDTO>;`
- Baris 65: `getFunctions(): Promise<readonly OperationalFunctionDTO[]>;`
- Baris 66: `getLeaders(): Promise<readonly OrganizationLeaderDTO[]>;`
- Baris 67: `getLegalBases(): Promise<readonly LegalBasisDTO[]>;`
- Baris 73: `getSummary(): Promise<CoverageSummaryDTO>;`

### ``

- Baris 29: `getSummarySync(): CoverageSummaryDTO {`
- Baris 33: `async getSummary(): Promise<CoverageSummaryDTO> {`
- Baris 34: `return this.getSummarySync();`

### ``

- Baris 15: `getProfileSync(): InstitutionProfileDTO {`
- Baris 19: `async getProfile(): Promise<InstitutionProfileDTO> {`
- Baris 20: `return this.getProfileSync();`
- Baris 23: `getFunctionsSync(): readonly OperationalFunctionDTO[] {`
- Baris 27: `async getFunctions(): Promise<readonly OperationalFunctionDTO[]> {`
- Baris 28: `return this.getFunctionsSync();`
- Baris 31: `getLeadersSync(): readonly OrganizationLeaderDTO[] {`
- Baris 35: `async getLeaders(): Promise<readonly OrganizationLeaderDTO[]> {`
- Baris 36: `return this.getLeadersSync();`
- Baris 39: `getLegalBasesSync(): readonly LegalBasisDTO[] {`
- Baris 43: `async getLegalBases(): Promise<readonly LegalBasisDTO[]> {`
- Baris 44: `return this.getLegalBasesSync();`

### ``

- Baris 17: `getDocumentByIdSync(id: string): PublicDocumentDTO | undefined {`
- Baris 21: `async getDocumentById(id: string): Promise<PublicDocumentDTO | undefined> {`
- Baris 22: `return this.getDocumentByIdSync(id);`

### ``

- Baris 52: `const lakipDoc = staticPublicInformationRepository.getDocumentByIdSync('lap-lakip-2025');`
- Baris 53: `const profile = staticInstitutionRepository.getProfileSync();`
- Baris 54: `const functionsList = staticInstitutionRepository.getFunctionsSync();`

### ``

- Baris 60: `const lakipDoc = staticPublicInformationRepository.getDocumentByIdSync('lap-lakip-2025');`

### ``

- Baris 72: `const lakipDoc = staticPublicInformationRepository.getDocumentByIdSync('lap-lakip-2025');`
- Baris 75: `summary: staticCoverageRepository.getSummarySync(),`

### ``

- Baris 10: `const lakip = staticPublicInformationRepository.getDocumentByIdSync('lap-lakip-2025');`

### ``

- Baris 17: `institutionRepo.getProfile(),`
- Baris 18: `institutionRepo.getFunctions(),`
- Baris 19: `institutionRepo.getLeaders(),`
- Baris 20: `institutionRepo.getLegalBases(),`
- Baris 21: `publicInfoRepo.getDocumentById('lap-lakip-2025'),`
- Baris 22: `coverageRepo.getSummary()`

## 3. Mapper dan Referensi Data Profil

### ``

- Baris 4: `import { mapInstitutionProfileToLegacy } from '$lib/mappers/institution.mapper';`
- Baris 44: `areaKm2: string;`
- Baris 45: `infrastructure: string;`
- Baris 57: `const lakipDoc = staticPublicInformationRepository.getDocumentByIdSync('lap-lakip-2025');`
- Baris 61: `export const profileData: ProfileData = mapInstitutionProfileToLegacy({`
- Baris 75: `coverage: coverageSummary.coverageArea,`
- Baris 76: `areaKm2: coverageSummary.areaKm2,`
- Baris 77: `infrastructure: coverageSummary.infrastructure`
- Baris 81: `label: 'Indeks Kepuasan Masyarakat',`
- Baris 87: `label: 'Indeks Integritas (IIPP/IPAK)',`
- Baris 93: `label: 'Penyelesaian Gangguan SFR',`
- Baris 99: `label: 'Verifikasi Site PrimaAksi',`

### ``

- Baris 13: `"required": ["name", "type", "areaKm2", "population", "totalIsr", "monitoredIsr"],`
- Baris 17: `"areaKm2": { "type": "number" },`
- Baris 44: `"required": ["province", "coverageArea", "areaKm2", "infrastructure", "statistics"],`
- Baris 47: `"coverageArea": { "type": "string" },`
- Baris 48: `"areaKm2": { "type": "string" },`
- Baris 49: `"infrastructure": { "type": "string" },`

### ``

- Baris 8: `readonly areaKm2: number;`
- Baris 28: `readonly coverageArea: string;`
- Baris 29: `readonly areaKm2: string;`
- Baris 30: `readonly infrastructure: string;`

### ``

- Baris 5: `"areaKm2": 632.26,`
- Baris 13: `"areaKm2": 2065.59,`
- Baris 21: `"areaKm2": 13408.72,`
- Baris 29: `"areaKm2": 8612.56,`
- Baris 37: `"areaKm2": 8556.09,`
- Baris 45: `"areaKm2": 9068.63,`
- Baris 53: `"areaKm2": 11289.28,`
- Baris 61: `"areaKm2": 13136.14,`
- Baris 69: `"areaKm2": 8198.21,`
- Baris 77: `"areaKm2": 7588.13,`
- Baris 85: `"areaKm2": 7656.03,`
- Baris 93: `"areaKm2": 3144.18,`

### ``

- Baris 3: `"coverageArea": "12 Kabupaten/Kota (100% Termonitor)",`
- Baris 4: `"areaKm2": "89.935,90 km²",`
- Baris 5: `"infrastructure": "6 Stasiun Tetap, 2 Transportable (Rumbai, Tenayan, Bengkalis, Dumai, Bagansiapiapi), 1 Mobile DF",`

### ``

- Baris 9: `"documentId": "lap-lakip-2025",`
- Baris 35: `"label": "Indeks Kepuasan Masyarakat (IKM A)",`
- Baris 42: `"label": "Indeks Integritas (IIPP/IPAK)",`
- Baris 49: `"label": "Verifikasi Site PrimaAksi",`

### ``

- Baris 5: `"documentId": "lap-lakip-2025",`

### ``

- Baris 104: `"id": "lap-lakip-2025",`

### ``

- Baris 20: `areaKm2: dto.areaKm2,`

### ``

- Baris 35: `export function mapInstitutionProfileToLegacy(params: {`
- Baris 44: `areaKm2: string;`
- Baris 45: `infrastructure: string;`

### ``

- Baris 52: `const lakipDoc = staticPublicInformationRepository.getDocumentByIdSync('lap-lakip-2025');`

### ``

- Baris 60: `const lakipDoc = staticPublicInformationRepository.getDocumentByIdSync('lap-lakip-2025');`

### ``

- Baris 9: `areaKm2: number;`
- Baris 72: `const lakipDoc = staticPublicInformationRepository.getDocumentByIdSync('lap-lakip-2025');`

### ``

- Baris 10: `const lakip = staticPublicInformationRepository.getDocumentByIdSync('lap-lakip-2025');`

### ``

- Baris 6: `import { mapInstitutionProfileToLegacy } from '$lib/mappers/institution.mapper';`
- Baris 21: `publicInfoRepo.getDocumentById('lap-lakip-2025'),`
- Baris 25: `const profileData = mapInstitutionProfileToLegacy({`
- Baris 43: `coverage: coverageSummary.coverageArea,`
- Baris 44: `areaKm2: coverageSummary.areaKm2,`
- Baris 45: `infrastructure: coverageSummary.infrastructure`
- Baris 49: `label: 'Indeks Kepuasan Masyarakat',`
- Baris 55: `label: 'Indeks Integritas (IIPP/IPAK)',`
- Baris 61: `label: 'Penyelesaian Gangguan SFR',`
- Baris 67: `label: 'Verifikasi Site PrimaAksi',`

## 4. Daftar File Sumber Data

### `src/lib/repositories`

- ``
- ``
- ``
- ``
- ``
- ``
- ``
- ``
- ``
- ``
- ``
- ``
- ``
- ``
- ``
- ``
- ``
- ``
- ``
- ``
- ``
- ``

### `src/lib/data`

- ``
- ``
- ``
- ``
- ``
- ``
- ``
- ``
- ``
- ``
- ``
- ``
- ``
- ``
- ``
- ``
- ``
- ``
- ``
- ``
- ``
- ``

### `src/lib/contracts`

- ``
- ``
- ``
- ``
- ``
- ``
- ``
- ``
- ``
- ``
- ``
- ``
- ``
- ``
- ``
- ``
- ``
- ``
- ``

### `src/lib/mappers`

- ``
- ``
- ``
- ``
- ``
- ``
- ``
- ``
- ``
- ``

### `src/lib/api`

- ``
- ``

### `src/lib/config`

- ``

## 5. Kandidat Data Statis

Bagian berikut mencari nilai literal yang berkaitan dengan data profil.

## Referensi Nilai Statis

### ``

- Baris 57: `const lakipDoc = staticPublicInformationRepository.getDocumentByIdSync('lap-lakip-2025');`
- Baris 68: `documentName: lakipDoc?.title ?? 'LAKIP Balai Monitor Kelas I Pekanbaru 2025',`
- Baris 69: `url: lakipDoc?.source.url ?? 'https://postel.go.id/publikasi-lakip-balai-monitor-kelas-i-pekanbaru-84',`
- Baris 70: `year: 2025,`
- Baris 71: `publisher: lakipDoc?.source.publisher ?? 'Ditjen Infrastruktur Digital, Kementerian Komunikasi dan Digital RI'`
- Baris 82: `value: '3.92 / 4.00',`
- Baris 88: `value: '3.96 / 4.00',`
- Baris 95: `caption: 'Tuntas (SLA Respons Cepat 1x24 Jam)',`
- Baris 100: `value: '2.534 Site',`

### ``

- Baris 16: `panduan: 'https://pelayanansdppi.postel.go.id/panduan-tutorial',`
- Baris 19: `isr: 'https://isr.postel.go.id/',`
- Baris 21: `gangguan: 'https://laporgangguansfr.postel.go.id/',`
- Baris 22: `iarIkrap: 'https://iar-ikrap.postel.go.id/',`
- Baris 23: `serena: 'https://serena.postel.go.id/'`

### ``

- Baris 3: `"$id": "https://balmonpekanbaru.postel.go.id/schemas/contacts.schema.json",`

### ``

- Baris 3: `"$id": "https://balmonpekanbaru.postel.go.id/schemas/coverage.schema.json",`

### ``

- Baris 3: `"$id": "https://balmonpekanbaru.postel.go.id/schemas/institution.schema.json",`

### ``

- Baris 3: `"$id": "https://balmonpekanbaru.postel.go.id/schemas/performance.schema.json",`

### ``

- Baris 3: `"$id": "https://balmonpekanbaru.postel.go.id/schemas/public-information.schema.json",`

### ``

- Baris 3: `"$id": "https://balmonpekanbaru.postel.go.id/schemas/publications.schema.json",`

### ``

- Baris 3: `"$id": "https://balmonpekanbaru.postel.go.id/schemas/services.schema.json",`

### ``

- Baris 3: `"$id": "https://balmonpekanbaru.postel.go.id/schemas/site-content.schema.json",`

### ``

- Baris 20: `"display": "upt_pekanbaru@postel.go.id",`
- Baris 21: `"uri": "mailto:upt_pekanbaru@postel.go.id"`

### ``

- Baris 19: `"id": "permen-1-2025",`
- Baris 20: `"title": "Peraturan Menteri Komunikasi dan Digital No. 1 Tahun 2025 tentang Organisasi & Tata Kerja Komdigi."`
- Baris 23: `"id": "perdirjen-3-2025",`
- Baris 24: `"title": "Peraturan Direktur Jenderal SDPPI No. 3 Tahun 2025 tentang Tata Cara Pembinaan, Pengawasan, dan Sanksi SFR/APT."`

### ``

- Baris 3: `"description": "Berdasarkan Keputusan Penataan SOTK Ditjen Infrastruktur Digital, Balmon Pekanbaru dijalankan oleh pejabat definitif dan fungsional ahli:",`

### ``

- Baris 11: `"Meningkatkan profesionalitas dan kapasitas SDM Ditjen Infrastruktur Digital dalam tata kelola yang adaptif dan berintegritas."`
- Baris 17: `"source": "Renstra Kementerian Komunikasi dan Digital 2025–2029"`

### ``

- Baris 4: `"year": "2025",`

### ``

- Baris 2: `"year": 2025,`
- Baris 8: `"description": "Data capaian pengawasan spektrum frekuensi radio, pengukuran kualitas layanan, dan sertifikasi publik berdasarkan LAKIP 2025 Balmon Kelas I Pekanbaru.",`
- Baris 9: `"documentId": "lap-lakip-2025",`
- Baris 29: `"caption": "Tuntas (SLA Respons Cepat 1x24 Jam)",`
- Baris 41: `"value": "3.96 / 4.00",`
- Baris 48: `"value": "2.534 Site",`
- Baris 56: `"year": "2025",`

### ``

- Baris 3: `"id": "rep-lakip-2025",`
- Baris 4: `"year": 2025,`
- Baris 5: `"documentId": "lap-lakip-2025",`
- Baris 6: `"title": "Laporan Kinerja Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru 2025",`

### ``

- Baris 20: `"url": "https://postel.go.id/uploads/pages/20261006080955-GNSS_1.jpg",`
- Baris 46: `"url": "https://www.postel.go.id/uploads/pages/20240323114127-IMG_2745.JPG",`
- Baris 72: `"url": "https://postel.go.id/uploads/pages/20240820111751-IWN07996.JPG",`
- Baris 84: `"excerpt": "Pelantikan Kepala UPT Ditjen Infrastruktur Digital menetapkan Nikolas, S.T., M.H. sebagai Kepala Balai Monitor Spektrum Frekuensi Radio dan Infrastruktur Digital Kelas I Pekanbaru.",`
- Baris 124: `"url": "https://postel.go.id/uploads/pages/20260807173032-DSC04990.JPG",`
- Baris 176: `"url": "https://www.postel.go.id/uploads/pages/20241217123938-p9.jpg",`
- Baris 202: `"url": "https://www.postel.go.id/uploads/pages/20241009154629-k3.jpg",`

### ``

- Baris 62: `"url": "https://postel.go.id/uploads/pages/20241218003332-Picture1.png",`
- Baris 83: `"url": "https://postel.go.id/uploads/pages/20140102103108-mini-repeater-application.jpg",`
- Baris 146: `"url": "https://media.springernature.com/m685/springer-static/image/art%3A10.1038%2Fs44453-025-00011-y/MediaObjects/44453_2025_11_Fig1_HTML.png",`

### ``

- Baris 104: `"id": "lap-lakip-2025",`
- Baris 105: `"title": "Laporan Kinerja Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru 2025",`
- Baris 107: `"year": "2025",`
- Baris 108: `"description": "Laporan Kinerja Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru Tahun 2025.",`

### ``

- Baris 39: `"officialUrl": "https://sertifikasi.postel.go.id"`
- Baris 67: `"officialUrl": "https://isr.postel.go.id/"`

### ``

- Baris 38: `"email": "upt_pekanbaru@postel.go.id",`
- Baris 40: `"onlinePortal": "https://laporgangguansfr.postel.go.id/"`

### ``

- Baris 12: `"answer": "Permohonan ISR diajukan melalui portal resmi https://isr.postel.go.id/. Informasi tata cara penggunaan sistem dapat dilihat melalui https://pelayanansdppi.postel.go.id/panduan-tutorial."`

### ``

- Baris 6: `"url": "https://pelayanansdppi.postel.go.id/panduan-tutorial",`
- Baris 27: `"url": "https://isr.postel.go.id/",`
- Baris 41: `"url": "https://laporgangguansfr.postel.go.id/",`
- Baris 48: `"url": "https://iar-ikrap.postel.go.id/",`
- Baris 55: `"url": "https://serena.postel.go.id/",`

### ``

- Baris 64: `'Berdasarkan Keputusan Penataan SOTK Ditjen Infrastruktur Digital, Balmon Pekanbaru dijalankan oleh pejabat definitif dan fungsional ahli:',`

### ``

- Baris 63: `description: 'Permenkominfo 1/2022 & Perdirjen 3/2025',`
- Baris 74: `label: 'LAKIP 2025',`
- Baris 86: `action: { label: 'Unduh LAKIP 2025 Lengkap', target: lakipTarget },`
- Baris 87: `metricMetaLabel: 'LAKIP 2025',`

### ``

- Baris 58: `display: 'mock_upt@postel.go.id',`
- Baris 59: `uri: 'mailto:mock_upt@postel.go.id'`
- Baris 92: `url: 'https://balmonpekanbaru.postel.go.id'`

### ``

- Baris 10: `import fallbackMetricsData from '$lib/data/performance/metrics-2025.json';`
- Baris 11: `import fallbackDistributionData from '$lib/data/performance/distribution-2025.json';`
- Baris 20: `async getMetrics(year = 2025): Promise<PerformanceMetricsDTO> {`
- Baris 39: `async getDistribution(year = 2025): Promise<PerformanceDistributionDTO> {`

### ``

- Baris 4: `import metricsData from '$lib/data/performance/metrics-2025.json';`
- Baris 5: `import distributionData from '$lib/data/performance/distribution-2025.json';`
- Baris 8: `getMetricsSync(_year = 2025): PerformanceMetricsDTO {`
- Baris 13: `async getMetrics(_year = 2025): Promise<PerformanceMetricsDTO> {`
- Baris 17: `getDistributionSync(_year = 2025): PerformanceDistributionDTO {`
- Baris 22: `async getDistribution(_year = 2025): Promise<PerformanceDistributionDTO> {`

### ``

- Baris 52: `const lakipDoc = staticPublicInformationRepository.getDocumentByIdSync('lap-lakip-2025');`
- Baris 67: `'Laporan Kinerja Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru Tahun 2025',`
- Baris 73: `'https://postel.go.id/publikasi-lakip-balai-monitor-kelas-i-pekanbaru-84',`
- Baris 74: `year: 2025`
- Baris 167: `alt: 'Validasi kesesuaian koordinat 2.534 site Microwave Link dengan MDRS'`
- Baris 196: `source: 'Renstra Kementerian Komunikasi dan Digital 2025–2029'`

### ``

- Baris 60: `const lakipDoc = staticPublicInformationRepository.getDocumentByIdSync('lap-lakip-2025');`
- Baris 74: `'Laporan Kinerja Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru Tahun 2025',`
- Baris 80: `'https://postel.go.id/publikasi-lakip-balai-monitor-kelas-i-pekanbaru-84',`
- Baris 81: `year: 2025`
- Baris 89: `ikmScore: '3.92 / 4.00 (Mutu A)',`
- Baris 90: `integrityScore: '3.96 / 4.00 (Bebas Pungli)',`
- Baris 101: `scope: '63 Stasiun Siaran Terukur · 2.534 Site Microwave Link Tervalidasi',`
- Baris 163: `'Wajib ditindaklanjuti dalam waktu 1 x 24 jam kerja sesuai SOP Ditjen Infrastruktur Digital.',`

### ``

- Baris 72: `const lakipDoc = staticPublicInformationRepository.getDocumentByIdSync('lap-lakip-2025');`
- Baris 81: `'Laporan Kinerja Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru Tahun 2025',`
- Baris 87: `'https://postel.go.id/publikasi-lakip-balai-monitor-kelas-i-pekanbaru-84',`
- Baris 88: `year: 2025`

### ``

- Baris 10: `const lakip = staticPublicInformationRepository.getDocumentByIdSync('lap-lakip-2025');`
- Baris 21: `metricsDto: staticPerformanceRepository.getMetricsSync(2025),`
- Baris 22: `distributionDto: staticPerformanceRepository.getDistributionSync(2025),`

### ``

- Baris 21: `publicInfoRepo.getDocumentById('lap-lakip-2025'),`
- Baris 32: `documentName: lakipDoc?.title ?? 'LAKIP Balai Monitor Kelas I Pekanbaru 2025',`
- Baris 35: `'https://postel.go.id/publikasi-lakip-balai-monitor-kelas-i-pekanbaru-84',`
- Baris 36: `year: 2025,`
- Baris 39: `'Ditjen Infrastruktur Digital, Kementerian Komunikasi dan Digital RI'`
- Baris 50: `value: '3.92 / 4.00',`
- Baris 56: `value: '3.96 / 4.00',`
- Baris 63: `caption: 'Tuntas (SLA Respons Cepat 1x24 Jam)',`
- Baris 68: `value: '2.534 Site',`

## 6. Referensi Provider dan Data Source

### ``

- Baris 51: `private resolveFetch(options?: RequestOptions): FetchFn {`
- Baris 91: `const fetchFn = this.resolveFetch(options);`

### ``

- Baris 2: `* Structured API and Provider Error Taxonomy for Balmon Pekanbaru`

### ``

- Baris 3: `* Governs per-domain provider selection ('static' | 'api')`
- Baris 21: `export type ProviderSource = 'static' | 'api';`
- Baris 34: `export interface DataSourceConfigOptions {`
- Baris 35: `readonly sources?: Partial<Record<DomainKey, ProviderSource>>;`
- Baris 39: `export class DataSourceConfig {`
- Baris 40: `readonly sources: Readonly<Record<DomainKey, ProviderSource>>;`
- Baris 43: `constructor(sources: Record<DomainKey, ProviderSource>, apiBaseUrl: string) {`
- Baris 49: `getSource(domain: DomainKey): ProviderSource {`
- Baris 50: `return this.sources[domain] ?? 'static';`
- Baris 57: `isStatic(domain: DomainKey): boolean {`
- Baris 58: `return this.getSource(domain) === 'static';`
- Baris 90: `export function getDataSourceConfig(options?: DataSourceConfigOptions): DataSourceConfig {`
- Baris 91: `const resolvedSources = {} as Record<DomainKey, ProviderSource>;`
- Baris 96: `const rawVal = options?.sources?.[domain] ?? resolveEnvValue(envVar) ?? 'static';`
- Baris 99: `if (normalized !== 'static' && normalized !== 'api') {`
- Baris 101: `'Invalid provider configuration for domain '${domain}': '${rawVal}'. Must be strictly 'static' or 'api'.'`
- Baris 105: `resolvedSources[domain] = normalized as ProviderSource;`
- Baris 121: `'BALMON_API_BASE_URL is required when one or more domains are configured with provider mode "api".'`
- Baris 125: `return new DataSourceConfig(resolvedSources, trimmedBaseUrl);`

### ``

- Baris 1: `import { staticContactsRepository } from '$lib/repositories/static/contacts.repository';`
- Baris 24: `// Canonical modular JSON via Static Repository & Mapper`
- Baris 26: `staticContactsRepository.getOfficeContactSync()`

### ``

- Baris 1: `import { staticInstitutionRepository } from '$lib/repositories/static/institution.repository';`
- Baris 2: `import { staticCoverageRepository } from '$lib/repositories/static/coverage.repository';`
- Baris 3: `import { staticPublicInformationRepository } from '$lib/repositories/static/public-information.repository';`
- Baris 6: `export type DataSource = {`
- Baris 40: `dataSource: DataSource;`
- Baris 57: `const lakipDoc = staticPublicInformationRepository.getDocumentByIdSync('lap-lakip-2025');`
- Baris 58: `const coverageSummary = staticCoverageRepository.getSummarySync();`
- Baris 60: `// Canonical modular JSON via Static Repositories & Mappers`
- Baris 62: `profile: staticInstitutionRepository.getProfileSync(),`
- Baris 63: `functions: staticInstitutionRepository.getFunctionsSync(),`
- Baris 64: `leaders: staticInstitutionRepository.getLeadersSync(),`
- Baris 65: `legalBases: staticInstitutionRepository.getLegalBasesSync(),`
- Baris 66: `dataSource: {`

### ``

- Baris 1: `import { staticPublicInformationRepository } from '$lib/repositories/static/public-information.repository';`
- Baris 37: `// Canonical modular JSON via Static Repository & Mappers`
- Baris 39: `staticPublicInformationRepository.getDocumentsSync().map(mapPublicDocumentToLegacy);`
- Baris 42: `staticPublicInformationRepository.getPpidInfoSync()`

### ``

- Baris 2: `import { staticPublicationsRepository } from '$lib/repositories/static/publications.repository';`
- Baris 53: `// Canonical modular JSON via Static Repository & Mappers`
- Baris 55: `mapFeaturedVideoToLegacy(staticPublicationsRepository.getFeaturedVideoSync());`
- Baris 57: `export const newsArticles: readonly NewsArticle[] = staticPublicationsRepository`
- Baris 61: `export const educationTopics: readonly EducationTopic[] = staticPublicationsRepository`

### ``

- Baris 1: `import { staticServicesRepository } from '$lib/repositories/static/services.repository';`
- Baris 70: `export const officialServiceLinks: readonly OfficialServiceLink[] = staticServicesRepository`
- Baris 74: `export const servicesData: readonly ServiceItem[] = staticServicesRepository`
- Baris 79: `staticServicesRepository.getComplaintInfoSync()`
- Baris 82: `export const serviceFaqData: readonly ServiceFaqItem[] = staticServicesRepository`

### ``

- Baris 51: `readonly sourceMode: 'static_snapshot' | 'live_database';`

### ``

- Baris 65: `"imageUrl": "https://static.wixstatic.com/media/2d350d_0add8c97d2914bd29dd11a9403645541~mv2.jpeg/v1/fill/w_568,h_344,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/2d350d_0add8c97d2914bd29dd11a9403645541~mv2.jpeg",`

### ``

- Baris 98: `"url": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRcoiMPyBLsL8N8QQ5ljbpyF5JJ0dpru09yndMlFR9pnrCMMqPlJ_zTe0&s=10",`

### ``

- Baris 40: `"url": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-HPqI3AixZqkUSUduX8jzF6-ohmweW8EBseo5vuF8qI3_gZXpgBBcA24&s=10",`
- Baris 146: `"url": "https://media.springernature.com/m685/springer-static/image/art%3A10.1038%2Fs44453-025-00011-y/MediaObjects/44453_2025_11_Fig1_HTML.png",`

### ``

- Baris 49: `dataSource: {`
- Baris 59: `dataSource: params.dataSource,`

### ``

- Baris 11: `DataSource,`
- Baris 40: `dataSource: DataSource;`
- Baris 56: `dataSource: params.dataSource,`

### ``

- Baris 3: `* Interfaces, Static, API implementations, and Provider Selector`
- Baris 7: `export * from './static';`
- Baris 9: `export * from './provider';`

### ``

- Baris 2: `* Automated Provider Switching & Quality Gate Test Suite`
- Baris 8: `getDataSourceConfig,`
- Baris 9: `DataSourceConfig,`
- Baris 10: `type ProviderSource`
- Baris 28: `} from './provider';`
- Baris 29: `import { StaticContactsRepository } from './static/contacts.repository';`
- Baris 31: `import { StaticPublicationsRepository } from './static/publications.repository';`
- Baris 33: `import { StaticServicesRepository } from './static/services.repository';`
- Baris 34: `import { StaticCoverageRepository } from './static/coverage.repository';`
- Baris 39: `// Mock Contacts Response following OpenAPI 3.1 contract`
- Baris 40: `const mockContactsPayload: OfficeContactDTO = {`
- Baris 41: `officeName: 'MOCK UPT BALMON PEKANBARU (API PILOT)',`
- Baris 44: `street: 'Jl. Mock Raya No. 99, Pekanbaru',`
- Baris 47: `directions: 'Gedung Mock Pusat Pengujian'`
- Baris 58: `display: 'mock_upt@postel.go.id',`
- Baris 59: `uri: 'mailto:mock_upt@postel.go.id'`
- Baris 64: `note: 'Layanan Pengujian Mock API'`
- Baris 74: `label: '@balmon_mock',`
- Baris 75: `url: 'https://instagram.com/balmon_mock'`
- Baris 80: `// Mock News Articles Response`
- Baris 81: `const mockArticlePayload: NewsArticleDTO = {`
- Baris 82: `id: 'mock-news-001',`
- Baris 83: `slug: 'mock-api-launch-verified-2026',`
- Baris 121: `it('defaults all domains to static', () => {`
- Baris 122: `const config = getDataSourceConfig();`
- Baris 123: `expect(config.isStatic('contacts')).toBe(true);`
- Baris 124: `expect(config.isStatic('publications')).toBe(true);`
- Baris 125: `expect(config.isStatic('services')).toBe(true);`
- Baris 126: `expect(config.isStatic('institution')).toBe(true);`
- Baris 131: `getDataSourceConfig({`
- Baris 132: `sources: { contacts: 'graphql' as unknown as ProviderSource }`
- Baris 139: `getDataSourceConfig({`
- Baris 147: `describe('Gate T12-03: Default Static Mode Verification', () => {`
- Baris 148: `it('resolves canonical static JSON data when running default configuration', async () => {`
- Baris 150: `expect(contactsRepo).toBeInstanceOf(StaticContactsRepository);`
- Baris 157: `expect(pubRepo).toBeInstanceOf(StaticPublicationsRepository);`
- Baris 164: `describe('Gate T12-04: Pilot A — Contacts Provider Switching', () => {`
- Baris 166: `const mockFetch: typeof fetch = async (url) => {`
- Baris 172: `data: mockContactsPayload,`
- Baris 173: `meta: { timestamp: '2026-10-13T12:00:00Z', version: '1.0.0', sourceMode: 'mock' }`
- Baris 181: `const apiConfig = new DataSourceConfig(`
- Baris 184: `services: 'static',`
- Baris 185: `institution: 'static',`
- Baris 186: `public_information: 'static',`
- Baris 187: `publications: 'static',`
- Baris 188: `coverage: 'static',`
- Baris 189: `performance: 'static',`
- Baris 190: `site_content: 'static'`
- Baris 195: `const repo = getContactsRepository({ fetch: mockFetch, config: apiConfig });`
- Baris 199: `expect(contact.officeName).toBe('MOCK UPT BALMON PEKANBARU (API PILOT)');`
- Baris 204: `expect(legacyViewModel.officeName).toBe('MOCK UPT BALMON PEKANBARU (API PILOT)');`
- Baris 209: `describe('Gate T12-05: Pilot B — Publications Provider Switching', () => {`
- Baris 212: `const mockFetch: typeof fetch = async (url) => {`
- Baris 214: `if (requestedUrl.includes('/articles/mock-api-launch-verified-2026')) {`
- Baris 218: `data: mockArticlePayload,`
- Baris 219: `meta: { timestamp: '2026-10-13T12:00:00Z', version: '1.0.0', sourceMode: 'mock' }`
- Baris 228: `data: [mockArticlePayload],`
- Baris 229: `meta: { timestamp: '2026-10-13T12:00:00Z', version: '1.0.0', sourceMode: 'mock' }`
- Baris 237: `const apiConfig = new DataSourceConfig(`
- Baris 239: `contacts: 'static',`
- Baris 240: `services: 'static',`
- Baris 241: `institution: 'static',`
- Baris 242: `public_information: 'static',`
- Baris 244: `coverage: 'static',`
- Baris 245: `performance: 'static',`
- Baris 246: `site_content: 'static'`
- Baris 251: `const repo = getPublicationsRepository({ fetch: mockFetch, config: apiConfig });`
- Baris 256: `expect(articles[0].slug).toBe('mock-api-launch-verified-2026');`
- Baris 258: `const singleArticle = await repo.getArticleBySlug('mock-api-launch-verified-2026');`
- Baris 264: `expect(legacyArticle.slug).toBe('mock-api-launch-verified-2026');`
- Baris 269: `it('keeps static and API domains isolated with zero cross-leakage', async () => {`
- Baris 273: `const mockFetch: typeof fetch = async (url) => {`
- Baris 277: `return new Response(JSON.stringify({ success: true, data: mockContactsPayload }), {`
- Baris 284: `return new Response(JSON.stringify({ success: true, data: [mockArticlePayload] }), {`
- Baris 292: `const mixedConfig = new DataSourceConfig(`
- Baris 296: `services: 'static',`
- Baris 297: `coverage: 'static',`
- Baris 298: `institution: 'static',`
- Baris 299: `public_information: 'static',`
- Baris 300: `performance: 'static',`
- Baris 301: `site_content: 'static'`
- Baris 306: `const contactsRepo = getContactsRepository({ fetch: mockFetch, config: mixedConfig });`
- Baris 307: `const publicationsRepo = getPublicationsRepository({ fetch: mockFetch, config: mixedConfig });`
- Baris 308: `const servicesRepo = getServicesRepository({ fetch: mockFetch, config: mixedConfig });`
- Baris 309: `const coverageRepo = getCoverageRepository({ fetch: mockFetch, config: mixedConfig });`
- Baris 313: `expect(servicesRepo).toBeInstanceOf(StaticServicesRepository);`
- Baris 314: `expect(coverageRepo).toBeInstanceOf(StaticCoverageRepository);`
- Baris 318: `expect(contact.officeName).toBe('MOCK UPT BALMON PEKANBARU (API PILOT)');`
- Baris 322: `expect(articles[0].slug).toBe('mock-api-launch-verified-2026');`
- Baris 325: `// Static repositories read local JSON directly without touching fetch`
- Baris 338: `const mockFetch: typeof fetch = async (url) => {`
- Baris 346: `const client = new ApiClient({ baseUrl: 'https://api.example.com/api/v1', fetch: mockFetch });`
- Baris 363: `const mockFetch: typeof fetch = async () => {`
- Baris 370: `const client = new ApiClient({ baseUrl: 'https://api.example.com', fetch: mockFetch });`
- Baris 379: `const mockFetch: typeof fetch = async () => {`
- Baris 389: `const client = new ApiClient({ baseUrl: 'https://api.example.com', fetch: mockFetch });`
- Baris 397: `const mockFetch: typeof fetch = async () => {`
- Baris 407: `const client = new ApiClient({ baseUrl: 'https://api.example.com', fetch: mockFetch });`
- Baris 419: `resolve(new Response(JSON.stringify({ success: true, data: mockContactsPayload })));`
- Baris 441: `describe('Gate T12-21: Rollback to Static', () => {`
- Baris 442: `it('rolls back to static cleanly when configuration changes', async () => {`
- Baris 443: `const staticConfig = new DataSourceConfig(`
- Baris 445: `contacts: 'static',`
- Baris 446: `publications: 'static',`
- Baris 447: `services: 'static',`
- Baris 448: `institution: 'static',`
- Baris 449: `public_information: 'static',`
- Baris 450: `coverage: 'static',`
- Baris 451: `performance: 'static',`
- Baris 452: `site_content: 'static'`
- Baris 457: `const repo = getContactsRepository({ config: staticConfig });`
- Baris 458: `expect(repo).toBeInstanceOf(StaticContactsRepository);`

### ``

- Baris 2: `* Repository Provider Selector & Factory for Balmon Pekanbaru`
- Baris 3: `* Decouples frontend consumers from data source choices ('static' vs 'api')`
- Baris 7: `import { getDataSourceConfig, type DataSourceConfig } from '$lib/config/data-source';`
- Baris 21: `staticContactsRepository,`
- Baris 22: `staticServicesRepository,`
- Baris 23: `staticPublicInformationRepository,`
- Baris 24: `staticPublicationsRepository,`
- Baris 25: `staticInstitutionRepository,`
- Baris 26: `staticCoverageRepository,`
- Baris 27: `staticPerformanceRepository,`
- Baris 28: `staticSiteContentRepository`
- Baris 29: `} from './static';`
- Baris 44: `readonly config?: DataSourceConfig;`
- Baris 47: `function createApiClient(options?: RepositoryOptions, config?: DataSourceConfig): ApiClient {`
- Baris 48: `const resolvedConfig = config ?? options?.config ?? getDataSourceConfig();`
- Baris 56: `const config = options?.config ?? getDataSourceConfig();`
- Baris 60: `return staticContactsRepository;`
- Baris 64: `const config = options?.config ?? getDataSourceConfig();`
- Baris 68: `return staticServicesRepository;`
- Baris 74: `const config = options?.config ?? getDataSourceConfig();`
- Baris 78: `return staticPublicInformationRepository;`
- Baris 82: `const config = options?.config ?? getDataSourceConfig();`
- Baris 86: `return staticPublicationsRepository;`
- Baris 90: `const config = options?.config ?? getDataSourceConfig();`
- Baris 94: `return staticInstitutionRepository;`
- Baris 98: `const config = options?.config ?? getDataSourceConfig();`
- Baris 102: `return staticCoverageRepository;`
- Baris 106: `const config = options?.config ?? getDataSourceConfig();`
- Baris 110: `return staticPerformanceRepository;`
- Baris 114: `const config = options?.config ?? getDataSourceConfig();`
- Baris 118: `return staticSiteContentRepository;`

### ``

- Baris 4: `* Both Static and API repositories implement these exact reader interfaces.`

### ``

- Baris 5: `export class StaticContactsRepository implements ContactsReader {`
- Baris 15: `export const staticContactsRepository = new StaticContactsRepository();`

### ``

- Baris 12: `export class StaticCoverageRepository implements CoverageReader {`
- Baris 38: `export const staticCoverageRepository = new StaticCoverageRepository();`

### ``

- Baris 14: `export class StaticInstitutionRepository implements InstitutionReader {`
- Baris 48: `export const staticInstitutionRepository = new StaticInstitutionRepository();`

### ``

- Baris 7: `export class StaticPerformanceRepository implements PerformanceReader {`
- Baris 27: `export const staticPerformanceRepository = new StaticPerformanceRepository();`

### ``

- Baris 7: `export class StaticPublicInformationRepository implements PublicInformationReader {`
- Baris 34: `export const staticPublicInformationRepository = new StaticPublicInformationRepository();`

### ``

- Baris 8: `export class StaticPublicationsRepository implements PublicationsReader {`
- Baris 65: `export const staticPublicationsRepository = new StaticPublicationsRepository();`

### ``

- Baris 15: `export class StaticServicesRepository implements ServicesReader {`
- Baris 59: `export const staticServicesRepository = new StaticServicesRepository();`

### ``

- Baris 7: `export class StaticSiteContentRepository implements SiteContentReader {`
- Baris 25: `export const staticSiteContentRepository = new StaticSiteContentRepository();`

### ``

- Baris 17: `hero as staticHero,`
- Baris 18: `homeMeta as staticHomeMeta,`
- Baris 19: `quickAccess as staticQuickAccess,`
- Baris 120: `const hero = heroDto ? mapHeroToLegacy(heroDto) : staticHero;`
- Baris 121: `const meta = editorialDto ? mapSiteMetaToLegacy(editorialDto.meta) : staticHomeMeta;`
- Baris 124: `: staticQuickAccess;`

### ``

- Baris 2: `import { staticSiteContentRepository } from '$lib/repositories/static/site-content.repository';`
- Baris 29: `const editorial = staticSiteContentRepository.getHomepageEditorialSync();`
- Baris 35: `export const hero: HeroData = mapHeroToLegacy(staticSiteContentRepository.getHeroSync());`

### ``

- Baris 2: `import { staticInstitutionRepository } from '$lib/repositories/static/institution.repository';`
- Baris 3: `import { staticPublicInformationRepository } from '$lib/repositories/static/public-information.repository';`
- Baris 11: `dataSource: {`
- Baris 52: `const lakipDoc = staticPublicInformationRepository.getDocumentByIdSync('lap-lakip-2025');`
- Baris 53: `const profile = staticInstitutionRepository.getProfileSync();`
- Baris 54: `const functionsList = staticInstitutionRepository.getFunctionsSync();`
- Baris 64: `dataSource: {`
- Baris 157: `alt: 'Audit drive test dan static test kualitas jaringan seluler di 12 Kab/Kota'`

### ``

- Baris 4: `import { staticPublicInformationRepository } from '$lib/repositories/static/public-information.repository';`
- Baris 5: `import { staticSiteContentRepository } from '$lib/repositories/static/site-content.repository';`
- Baris 29: `dataSource: { documentName: string; publisher: string; url: string; year: number };`
- Baris 60: `const lakipDoc = staticPublicInformationRepository.getDocumentByIdSync('lap-lakip-2025');`
- Baris 61: `const editorial = staticSiteContentRepository.getHomepageEditorialSync();`
- Baris 71: `dataSource: {`

### ``

- Baris 2: `import { staticCoverageRepository } from '$lib/repositories/static/coverage.repository';`
- Baris 3: `import { staticPublicInformationRepository } from '$lib/repositories/static/public-information.repository';`
- Baris 27: `dataSource: {`
- Baris 72: `const lakipDoc = staticPublicInformationRepository.getDocumentByIdSync('lap-lakip-2025');`
- Baris 75: `summary: staticCoverageRepository.getSummarySync(),`
- Baris 76: `districts: staticCoverageRepository.getDistrictsSync(),`
- Baris 77: `spectrumApplications: staticCoverageRepository.getSpectrumApplicationsSync(),`
- Baris 78: `dataSource: {`

### ``

- Baris 2: `import { staticPerformanceRepository } from '$lib/repositories/static/performance.repository';`
- Baris 3: `import { staticPublicInformationRepository } from '$lib/repositories/static/public-information.repository';`
- Baris 10: `const lakip = staticPublicInformationRepository.getDocumentByIdSync('lap-lakip-2025');`
- Baris 11: `const ppid = staticPublicInformationRepository.getPpidInfoSync();`
- Baris 21: `metricsDto: staticPerformanceRepository.getMetricsSync(2025),`
- Baris 22: `distributionDto: staticPerformanceRepository.getDistributionSync(2025),`

### ``

- Baris 2: `import { staticSiteContentRepository } from '$lib/repositories/static/site-content.repository';`
- Baris 5: `const editorial = staticSiteContentRepository.getHomepageEditorialSync();`

### ``

- Baris 3: `import { staticSiteContentRepository } from '$lib/repositories/static/site-content.repository';`
- Baris 10: `const editorial = staticSiteContentRepository.getHomepageEditorialSync();`

### ``

- Baris 30: `dataSource: {`

## 7. Catatan Analisis

- Hasil menunjukkan lokasi referensi, bukan bukti bahwa semua file dieksekusi.
- Sumber data aktual harus ditelusuri dari factory repository menuju implementasi provider.
- Nilai statis dapat berasal dari file TypeScript, JSON, maupun fallback.
- Data hasil API tidak otomatis termasuk data statis.
- File Svelte tidak dipindai sehingga literal data di +page.svelte tidak tercakup.
- Hasil pencarian dapat memuat referensi yang tidak terkait langsung dengan halaman Profil.

