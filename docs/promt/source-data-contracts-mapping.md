# Source Code: Data, Contracts, dan Data Mapping

> Dokumentasi otomatis dari source project Balmon Pekanbaru.

Tanggal pengambilan: 2026-10-14 09:24:12

---

## `src/lib/data`

### ``

```json
{
  "$schema": "../../contracts/schemas/contacts.schema.json",
  "officeName": "Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru",
  "parentAgency": "Kementerian Komunikasi dan Digital Republik Indonesia",
  "address": {
    "street": "Jl. Soekarno - Hatta No. 244, Arengka Atas, Pekanbaru, Riau",
    "city": "Pekanbaru",
    "postalCode": "28125",
    "directions": "Berada di jalur utama Soekarno-Hatta (Arengka Atas), dekat persimpangan lampu merah Arifin Achmad."
  },
  "phone": {
    "display": "(0761) 65735",
    "uri": "tel:+6276165735"
  },
  "whatsapp": {
    "display": "0811-7512-748",
    "uri": "https://api.whatsapp.com/send/?phone=628117512748&text&type=phone_number&app_absent=0"
  },
  "email": {
    "display": "upt_pekanbaru@postel.go.id",
    "uri": "mailto:upt_pekanbaru@postel.go.id"
  },
  "serviceHours": {
    "days": "Senin â€“ Jumat",
    "time": "08.00 â€“ 16.00 WIB",
    "note": "Hari Sabtu, Minggu, dan Hari Libur Nasional tutup. Layanan aduan interferensi darurat keselamatan tetap dipantau."
  },
  "location": {
    "latitude": 0.4410711688313704,
    "longitude": 101.42136007621846,
    "targetUrl": "https://www.google.com/maps/search/?api=1&query=0.4410711688313704,101.42136007621846",
    "embedUrl": "https://www.google.com/maps?q=0.4410711688313704,101.42136007621846&z=17&hl=id&output=embed"
  },
  "socials": {
    "instagram": {
      "label": "@balmon_pekanbaru",
      "url": "https://www.instagram.com/balmon_pekanbaru/"
    }
  }
}
```

### ``

```json
[
  {
    "name": "Kota Pekanbaru",
    "type": "Kota",
    "areaKm2": 632.26,
    "population": 1036560,
    "totalIsr": 193,
    "monitoredIsr": 191
  },
  {
    "name": "Kota Dumai",
    "type": "Kota",
    "areaKm2": 2065.59,
    "population": 349389,
    "totalIsr": 134,
    "monitoredIsr": 128
  },
  {
    "name": "Kab. Pelalawan",
    "type": "Kabupaten",
    "areaKm2": 13408.72,
    "population": 434590,
    "totalIsr": 145,
    "monitoredIsr": 91
  },
  {
    "name": "Kab. Bengkalis",
    "type": "Kabupaten",
    "areaKm2": 8612.56,
    "population": 591800,
    "totalIsr": 117,
    "monitoredIsr": 66
  },
  {
    "name": "Kab. Siak",
    "type": "Kabupaten",
    "areaKm2": 8556.09,
    "population": 495760,
    "totalIsr": 78,
    "monitoredIsr": 70
  },
  {
    "name": "Kab. Rokan Hilir",
    "type": "Kabupaten",
    "areaKm2": 9068.63,
    "population": 688073,
    "totalIsr": 70,
    "monitoredIsr": 55
  },
  {
    "name": "Kab. Kampar",
    "type": "Kabupaten",
    "areaKm2": 11289.28,
    "population": 908390,
    "totalIsr": 55,
    "monitoredIsr": 54
  },
  {
    "name": "Kab. Indragiri Hilir",
    "type": "Kabupaten",
    "areaKm2": 13136.14,
    "population": 692190,
    "totalIsr": 46,
    "monitoredIsr": 32
  },
  {
    "name": "Kab. Indragiri Hulu",
    "type": "Kabupaten",
    "areaKm2": 8198.21,
    "population": 487039,
    "totalIsr": 40,
    "monitoredIsr": 25
  },
  {
    "name": "Kab. Rokan Hulu",
    "type": "Kabupaten",
    "areaKm2": 7588.13,
    "population": 586994,
    "totalIsr": 33,
    "monitoredIsr": 33
  },
  {
    "name": "Kab. Kuantan Singingi",
    "type": "Kabupaten",
    "areaKm2": 7656.03,
    "population": 365989,
    "totalIsr": 32,
    "monitoredIsr": 25
  },
  {
    "name": "Kab. Kepulauan Meranti",
    "type": "Kabupaten",
    "areaKm2": 3144.18,
    "population": 212000,
    "totalIsr": 15,
    "monitoredIsr": 14
  }
]
```

### ``

```json
[
  {
    "id": "aeronautical",
    "label": "Keselamatan Penerbangan",
    "serviceCategory": "Dinas Penerbangan VHF",
    "frequencyBand": "108 â€“ 137 MHz",
    "userSector": "AirNav Indonesia & Bandara SSK II Pekanbaru",
    "criticality": "Kritis",
    "description": "Komunikasi navigasi udara dan pemandu lalu lintas pesawat udara yang wajib bebas dari interferensi pancaran ilegal.",
    "imageUrl": "https://thumb.viva.co.id/media/frontend/thumbs3/2020/01/26/5e2d7f4c8567b-gedung-jakarta-air-traffic-service-center-jatsc-airnav-bandara-soetta_1265_711.jpg",
    "imageAlt": "Pemandu lalu lintas penerbangan udara"
  },
  {
    "id": "maritime",
    "label": "Komunikasi Pelayaran & Nelayan",
    "serviceCategory": "Dinas Maritim VHF/HF & IKRAN",
    "frequencyBand": "156 â€“ 174 MHz & HF Nelayan",
    "userSector": "Kapal Niaga, Penjaga Pantai, Nelayan Selat Malaka",
    "criticality": "Kritis",
    "description": "Jalur komunikasi keselamatan kapal di perairan internasional Selat Malaka, didukung perizinan radio nelayan terpadu (MOTS/IKRAN).",
    "imageUrl": "https://gmdsstesters.com/images/radio-survey/marine_radios_1.png",
    "imageAlt": "Peralatan komunikasi radio maritim kapal"
  },
  {
    "id": "cellular",
    "label": "Jaringan Bergerak Seluler",
    "serviceCategory": "IMT & Broadband Data",
    "frequencyBand": "800, 900, 1800, 2100, 2300 MHz",
    "userSector": "Telkomsel, Indosat Ooredoo Hutchison, XL Axiata",
    "criticality": "Tinggi",
    "description": "Tulang punggung akses data internet broadband masyarakat yang dipantau melalui pengujian kualitas layanan drive test di 12 Kabupaten/Kota.",
    "imageUrl": "https://dct.co.id/wp-content/uploads/2023/10/9.-Infrastruktur-Telco-Tower-Tips-Manfaat-Cara-Kerja-dan-Pengaplikasiannya-DCT-1.webp",
    "imageAlt": "Infrastruktur menara telekomunikasi seluler"
  },
  {
    "id": "broadcasting",
    "label": "Penyiaran Radio FM & TV Digital",
    "serviceCategory": "Dinas Siaran Terestrial",
    "frequencyBand": "87 â€“ 108 MHz & 478 â€“ 806 MHz",
    "userSector": "53 Lembaga Penyiaran Radio & 10 TV Digital Riau",
    "criticality": "Standar",
    "description": "Diseminasi informasi publik dan hiburan terestrial yang diukur daya pancar, lebar pita, serta harmonisa frekuensinya.",
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/TVRI_Kalimantan_Timur.jpg/250px-TVRI_Kalimantan_Timur.jpg",
    "imageAlt": "Pemancar siaran televisi dan radio"
  },
  {
    "id": "public-protection",
    "label": "Layanan Darurat & Kebencanaan",
    "serviceCategory": "Komrad Instansi Pemerintah & Telsus",
    "frequencyBand": "137 â€“ 174 MHz & 300 â€“ 470 MHz",
    "userSector": "BPBD Riau, Basarnas, Kepolisian, Komunitas Radio",
    "criticality": "Tinggi",
    "description": "Frekuensi tanggap darurat bencana alam, kebakaran hutan dan lahan, serta koordinasi teknis kepolisian daerah.",
    "imageUrl": "https://disasterchannel.co/wp-content/uploads/2024/09/HT2.jpg",
    "imageAlt": "Perangkat radio komunikasi darurat kebencanaan"
  },
  {
    "id": "fixed-transport",
    "label": "Transmisi Backbone Microwave",
    "serviceCategory": "Dinas Tetap Point-to-Point",
    "frequencyBand": "Pita Gelombang Mikro GHz",
    "userSector": "Penyelenggara Jaringan Telekomunikasi & ISP",
    "criticality": "Standar",
    "description": "Jalur transmisi data antar-menara telekomunikasi yang divalidasi koordinatnya melalui Program PrimaAksi.",
    "imageUrl": "https://static.wixstatic.com/media/2d350d_0add8c97d2914bd29dd11a9403645541~mv2.jpeg/v1/fill/w_568,h_344,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/2d350d_0add8c97d2914bd29dd11a9403645541~mv2.jpeg",
    "imageAlt": "Antena microwave link pada menara komunikasi"
  }
]
```

### ``

```json
{
  "province": "Riau",
  "coverageArea": "12 Kabupaten/Kota (100% Termonitor)",
  "areaKm2": "89.935,90 kmÂ²",
  "infrastructure": "6 Stasiun Tetap, 2 Transportable (Rumbai, Tenayan, Bengkalis, Dumai, Bagansiapiapi), 1 Mobile DF",
  "statistics": [
    {
      "value": "10",
      "label": "Kabupaten",
      "description": "Wilayah administratif kabupaten daratan dan pesisir"
    },
    {
      "value": "2",
      "label": "Kota",
      "description": "Pusat aktivitas Kota Pekanbaru dan Kota Dumai"
    },
    {
      "value": "100%",
      "label": "Capaian Monitoring",
      "description": "12 Kabupaten/Kota termonitor penuh (Target 80%)"
    },
    {
      "value": "89.936 kmÂ²",
      "label": "Luas Wilayah Kerja",
      "description": "Meliputi 144 pulau dan pesisir Selat Malaka"
    }
  ]
}
```

### ``

```json
[
  {
    "code": "01",
    "title": "Perencanaan & Program",
    "description": "Penyusunan rencana kerja, penganggaran, dan evaluasi pemantauan spektrum.",
    "icon": "bar-chart-3",
    "metric": "Kualitas Pelaporan UAKPA 100%"
  },
  {
    "code": "02",
    "title": "Observasi & Deteksi Emisi",
    "description": "Pengamatan spektrum, pelacakan arah sinyal (DF), dan pemantauan okupansi pita frekuensi.",
    "icon": "activity",
    "metric": "784 ISR Teridentifikasi"
  },
  {
    "code": "03",
    "title": "Operasi Penertiban & Sanksi",
    "description": "Penertiban perangkat ilegal, penegakan hukum, dan penetapan sanksi denda administratif.",
    "icon": "shield-check",
    "metric": "32 Stasiun Ditertibkan (100% Lunas)"
  },
  {
    "code": "04",
    "title": "Pengukuran & Validasi ISR",
    "description": "Inspeksi open shelter, remote site microwave link, serta audit emisi TV digital dan radio FM.",
    "icon": "ruler",
    "metric": "6.360 ISR & Stasiun Terukur"
  },
  {
    "code": "05",
    "title": "Penyampaian SPP & Piutang",
    "description": "Distribusi Surat Perintah Pembayaran BHP Frekuensi serta penagihan piutang negara (PPNTO).",
    "icon": "file-text",
    "metric": "253 SPP & Tagihan BHP Tertangani"
  },
  {
    "code": "06",
    "title": "Penanganan Gangguan Radio",
    "description": "Penyelidikan interferensi berbahaya (harmful interference) penerbangan, maritim, dan seluler.",
    "icon": "crosshair",
    "metric": "100% Aduan Selesai (Nihil Insiden)"
  },
  {
    "code": "07",
    "title": "Pemeliharaan Sarana SMFR",
    "description": "Perawatan berkelanjutan perangkat monitoring tetap, transportable, bergerak, dan alat ukur.",
    "icon": "radio-tower",
    "metric": "Ketersediaan SMFR 92% (Target 85%)"
  },
  {
    "code": "08",
    "title": "Sertifikasi Operator Radio",
    "description": "Ujian Negara Amatir Radio (UNAR CAT) dan sertifikasi maritim nelayan (MOTS/IKRAN/SRC).",
    "icon": "file-check-2",
    "metric": "101 Lulus UNAR & 97 MOTS"
  },
  {
    "code": "09",
    "title": "Tata Kelola Internal & BMN",
    "description": "Pengelolaan keuangan, kepegawaian ASN, aset negara, persuratan dinas, dan layanan kehumasan.",
    "icon": "landmark",
    "metric": "Aset BMN Rp46,05 Miliar"
  }
]
```

### ``

```json
[
  {
    "id": "uu-36-1999",
    "title": "Undang-Undang RI No. 36 Tahun 1999 tentang Telekomunikasi."
  },
  {
    "id": "uu-25-2009",
    "title": "Undang-Undang RI No. 25 Tahun 2009 tentang Pelayanan Publik."
  },
  {
    "id": "perppu-2-2022",
    "title": "Peraturan Pemerintah Pengganti Undang-Undang No. 2 Tahun 2022 tentang Cipta Kerja."
  },
  {
    "id": "permen-1-2022",
    "title": "Peraturan Menteri Kominfo No. 1 Tahun 2022 tentang Organisasi dan Tata Kerja UPT Bidang Monitor SFR."
  },
  {
    "id": "permen-1-2025",
    "title": "Peraturan Menteri Komunikasi dan Digital No. 1 Tahun 2025 tentang Organisasi & Tata Kerja Komdigi."
  },
  {
    "id": "perdirjen-3-2025",
    "title": "Peraturan Direktur Jenderal SDPPI No. 3 Tahun 2025 tentang Tata Cara Pembinaan, Pengawasan, dan Sanksi SFR/APT."
  }
]
```

### ``

```json
{
  "title": "Pimpinan & Tim Kerja Strategis",
  "description": "Berdasarkan Keputusan Penataan SOTK Ditjen Infrastruktur Digital, Balmon Pekanbaru dijalankan oleh pejabat definitif dan fungsional ahli:",
  "leaders": [
    {
      "name": "Toninotito, S.T., M.T.",
      "role": "Plt. Kepala Balmon SFR Kelas I Pekanbaru",
      "grade": "Pengendali Frekuensi Radio Ahli Madya"
    },
    {
      "name": "Wan Fachrurazi, S.T., M.M.",
      "role": "Kepala Subbagian Umum",
      "grade": "Pembina - IV/a"
    },
    {
      "name": "Toninotito, S.T., M.T.",
      "role": "Ketua Tim Monitoring & Penertiban SFR/APT",
      "grade": "Pengendali Frekuensi Radio Ahli Madya"
    },
    {
      "name": "Nofriadi, S.Kom., M.Kom.",
      "role": "Ketua Tim Sarpras Monitoring & Layanan",
      "grade": "Pengendali Frekuensi Radio Ahli Muda"
    },
    {
      "name": "Mulyadi, S.Kom., M.H.",
      "role": "Ketua Tim Kualitas Layanan Infrastruktur Digital",
      "grade": "Pengendali Frekuensi Radio Ahli Madya"
    }
  ]
}
```

### ``

```json
{
  "eyebrow": "Profil Instansi Resmi",
  "name": "Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru",
  "parentAgency": "Direktorat Jenderal Infrastruktur Digital, Kementerian Komunikasi dan Digital Republik Indonesia",
  "about": "Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru merupakan Unit Pelaksana Teknis (UPT) di lingkungan Direktorat Jenderal Infrastruktur Digital, Kementerian Komunikasi dan Digital. Balmon Pekanbaru bertindak sebagai perpanjangan tangan pemerintah di Provinsi Riau yang bertugas melaksanakan pengawasan dan pengendalian spektrum frekuensi radio guna memastikan layanan telekomunikasi yang andal, tertib, aman, dan berkualitas.",
  "vision": "Terwujudnya Infrastruktur Digital Nasional yang Inklusif, berkualitas, efektif dan efisien serta Berkelanjutan untuk Mendukung Transformasi Digital dalam rangka mewujudkan Asta Cita.",
  "missions": [
    "Mendukung percepatan konektivitas digital yang inklusif, berkualitas, dan terjangkau termasuk ekosistem digital yang aman dan berkelanjutan.",
    "Mendorong pertumbuhan industri yang berkelanjutan dalam mempercepat tersedianya konektivitas digital.",
    "Meningkatkan pengawasan dan pengendalian dalam rangka mengurangi gangguan, marabahaya, serta peredaran perangkat digital ilegal.",
    "Meningkatkan profesionalitas dan kapasitas SDM Ditjen Infrastruktur Digital dalam tata kelola yang adaptif dan berintegritas."
  ],
  "quote": {
    "eyebrow": "Mandat Transformasi Digital",
    "text": "Mewujudkan konektivitas digital yang merata, aman, dan bebas interferensi,",
    "accent": "Mendukung kedaulatan infrastruktur digital di Provinsi Riau.",
    "source": "Renstra Kementerian Komunikasi dan Digital 2025â€“2029"
  }
}
```

### ``

```json
{
  "eyebrow": "Output Layanan Publik",
  "title": "Volume perizinan & sertifikasi",
  "year": "2025",
  "totalValue": "451",
  "totalLabel": "Total Output",
  "gradient": "conic-gradient(#0874D1 0% 38.8%, #C7942F 38.8% 61.2%, #67C6D2 61.2% 82.7%, #1761A0 82.7% 100%)",
  "items": [
    {
      "label": "SPP BHP Frekuensi (175)",
      "color": "#0874D1",
      "count": 175
    },
    {
      "label": "Kelulusan UNAR CAT (101)",
      "color": "#C7942F",
      "count": 101
    },
    {
      "label": "Layanan Nelayan MOTS (97)",
      "color": "#67C6D2",
      "count": 97
    },
    {
      "label": "Surat Tagihan Piutang (78)",
      "color": "#1761A0",
      "count": 78
    }
  ]
}
```

### ``

```json
{
  "year": 2025,
  "eyebrow": "Akuntabilitas Kinerja",
  "title": {
    "first": "Kinerja Nyata",
    "second": "untuk Publik."
  },
  "description": "Data capaian pengawasan spektrum frekuensi radio, pengukuran kualitas layanan, dan sertifikasi publik berdasarkan LAKIP 2025 Balmon Kelas I Pekanbaru.",
  "documentId": "lap-lakip-2025",
  "metrics": [
    {
      "id": "monitored-spectrum",
      "value": "784 ISR",
      "label": "Spektrum Termonitor (12 Kab/Kota)",
      "caption": "Termonitor di 12 Kabupaten/Kota",
      "icon": "radio-tower"
    },
    {
      "id": "inspections",
      "value": "6.360",
      "label": "Inspeksi Stasiun Radio & Siaran",
      "caption": "Inspeksi & pengukuran teknis",
      "icon": "bar-chart-3"
    },
    {
      "id": "complaint-resolution",
      "value": "100%",
      "label": "Penanganan Gangguan Radio (SLA 24 Jam)",
      "caption": "Tuntas (SLA Respons Cepat 1x24 Jam)",
      "icon": "triangle-alert"
    },
    {
      "id": "ikm",
      "value": "3.92 / 4",
      "label": "Indeks Kepuasan Masyarakat (IKM A)",
      "caption": "Mutu Pelayanan A (Sangat Baik)",
      "icon": "file-check-2"
    },
    {
      "id": "ipak",
      "value": "3.96 / 4.00",
      "label": "Indeks Integritas (IIPP/IPAK)",
      "caption": "Bebas Pungli & Anti Percaloan",
      "highlight": true
    },
    {
      "id": "prima-aksi",
      "value": "2.534 Site",
      "label": "Verifikasi Site PrimaAksi",
      "caption": "Tercapai 100% Validasi Koordinat"
    }
  ],
  "chart": {
    "eyebrow": "Kesiapan Sarana SMFR",
    "title": "Ketersediaan Operasional Stasiun Monitor (SLA)",
    "year": "2025",
    "months": ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"],
    "averageAvailability": "Rata-rata 92% (Target 85%)",
    "targetAvailability": "85%",
    "areaPath": "M0 25 C30 25 50 25 63 25 S100 36 127 36 S170 40 190 40 S230 75 254 75 S290 48 318 48 S360 34 382 34 S420 50 445 50 S490 68 509 68 S550 68 572 68 S615 42 700 40 L700 180 L0 180 Z",
    "linePath": "M0 25 C30 25 50 25 63 25 S100 36 127 36 S170 40 190 40 S230 75 254 75 S290 48 318 48 S360 34 382 34 S420 50 445 50 S490 68 509 68 S550 68 572 68 S615 42 700 40"
  }
}
```

### ``

```json
[
  {
    "id": "rep-lakip-2025",
    "year": 2025,
    "documentId": "lap-lakip-2025",
    "title": "Laporan Kinerja Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru 2025",
    "ikm": 3.92,
    "ipak": 3.96,
    "slaAvailability": 92.0,
    "totalOutput": 451
  }
]
```

### ``

```json
[
  {
    "id": "layanan-sosialisasi-2026",
    "title": "Sosialisasi Tahun 2026",
    "category": "layanan",
    "year": "2026",
    "description": "Folder materi sosialisasi tahun 2026 yang tercantum pada daftar tautan pelayanan Balmon Pekanbaru.",
    "source": {
      "label": "Daftar Link Pelayanan Balmon Pekanbaru",
      "publisher": "Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru",
      "url": "https://drive.google.com/drive/folders/15cmOA-3zS3waldyrNESC_OPDb5Grx834?usp=sharing"
    }
  },
  {
    "id": "reg-uu-36-1999",
    "title": "Undang-Undang Nomor 36 Tahun 1999 tentang Telekomunikasi",
    "category": "regulasi",
    "year": "1999",
    "number": "UU No. 36 Tahun 1999",
    "description": "Dasar hukum penyelenggaraan telekomunikasi di Indonesia.",
    "source": {
      "label": "JDIH Kemkomdigi",
      "publisher": "Kementerian Komunikasi dan Digital",
      "url": "https://jdih.komdigi.go.id/produk_hukum/view/id/564/t/undangundang%2Bnomor%2B36%2Btahun%2B1999"
    }
  },
  {
    "id": "reg-uu-14-2008",
    "title": "Undang-Undang Nomor 14 Tahun 2008 tentang Keterbukaan Informasi Publik",
    "category": "regulasi",
    "year": "2008",
    "number": "UU No. 14 Tahun 2008",
    "description": "Mengatur hak memperoleh informasi serta kewajiban badan publik dalam penyediaan informasi publik.",
    "source": {
      "label": "Database Peraturan BPK",
      "publisher": "Badan Pemeriksa Keuangan Republik Indonesia",
      "url": "https://peraturan.bpk.go.id/Details/39047/uu-no-14-tahun2008"
    }
  },
  {
    "id": "reg-pp-61-2010",
    "title": "Peraturan Pemerintah Nomor 61 Tahun 2010 tentang Pelaksanaan UU Keterbukaan Informasi Publik",
    "category": "regulasi",
    "year": "2010",
    "number": "PP No. 61 Tahun 2010",
    "description": "Peraturan pelaksanaan Undang-Undang Nomor 14 Tahun 2008 tentang Keterbukaan Informasi Publik.",
    "source": {
      "label": "Database Peraturan Perundang-undangan",
      "publisher": "Direktorat Jenderal Peraturan Perundang-undangan",
      "url": "https://peraturan.go.id/id/pp-no-61-tahun-2010"
    }
  },
  {
    "id": "reg-pp-46-2021",
    "title": "Peraturan Pemerintah Nomor 46 Tahun 2021 tentang Pos, Telekomunikasi, dan Penyiaran",
    "category": "regulasi",
    "year": "2021",
    "number": "PP No. 46 Tahun 2021",
    "description": "Mengatur penyelenggaraan pos, telekomunikasi, penggunaan spektrum frekuensi radio, dan penyiaran.",
    "source": {
      "label": "Database Peraturan BPK",
      "publisher": "Badan Pemeriksa Keuangan Republik Indonesia",
      "url": "https://peraturan.bpk.go.id/Details/161970/pp-no-46-tahun-2021"
    }
  },
  {
    "id": "reg-permen-8-2026",
    "title": "Peraturan Menteri Komunikasi dan Digital Nomor 8 Tahun 2026 tentang Tabel Alokasi Spektrum Frekuensi Radio Indonesia",
    "category": "regulasi",
    "year": "2026",
    "number": "Permen Komdigi No. 8 Tahun 2026",
    "description": "Ketentuan Tabel Alokasi Spektrum Frekuensi Radio Indonesia yang berstatus berlaku.",
    "source": {
      "label": "JDIH Kemkomdigi",
      "publisher": "Kementerian Komunikasi dan Digital",
      "url": "https://jdih.komdigi.go.id/produk_hukum/view/id/1005/t/peraturan%2Bmenteri%2Bkomunikasi%2Bdan%2Bdigital%2Bnomor%2B8%2Btahun%2B2026"
    }
  },
  {
    "id": "layanan-penanganan-gangguan",
    "title": "Prosedur Penanganan Gangguan Spektrum Frekuensi Radio",
    "category": "layanan",
    "year": "2026",
    "description": "Informasi resmi mengenai prosedur penanganan gangguan spektrum frekuensi radio.",
    "source": {
      "label": "Direktorat Jenderal Infrastruktur Digital",
      "publisher": "Kementerian Komunikasi dan Digital",
      "url": "https://infradigital.komdigi.go.id/artikel-monitoring-spektrum-frekuensi-radio-prosedur-penanganan-gangguan-11-610"
    }
  },
  {
    "id": "layanan-standar-pelayanan",
    "title": "Standar Pelayanan Direktorat Jenderal Infrastruktur Digital",
    "category": "layanan",
    "year": "2026",
    "description": "Halaman resmi standar pelayanan spektrum frekuensi radio dan layanan terkait.",
    "source": {
      "label": "Direktorat Jenderal Infrastruktur Digital",
      "publisher": "Kementerian Komunikasi dan Digital",
      "url": "https://infradigital.komdigi.go.id/artikel-standar-pelayanan-116-5241"
    }
  },
  {
    "id": "lap-lakip-2025",
    "title": "Laporan Kinerja Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru 2025",
    "category": "laporan",
    "year": "2025",
    "description": "Laporan Kinerja Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru Tahun 2025.",
    "source": {
      "label": "Direktorat Jenderal Infrastruktur Digital",
      "publisher": "Kementerian Komunikasi dan Digital",
      "url": "https://infradigital.komdigi.go.id/publikasi-lakip-balai-monitor-kelas-i-pekanbaru-84"
    }
  },
  {
    "id": "lap-lakip-2024",
    "title": "Laporan Kinerja Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru 2024",
    "category": "laporan",
    "year": "2024",
    "description": "Laporan Kinerja Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru Tahun 2024.",
    "source": {
      "label": "Direktorat Jenderal Infrastruktur Digital",
      "publisher": "Kementerian Komunikasi dan Digital",
      "url": "https://infradigital.komdigi.go.id/publikasi-lakip-balai-monitor-kelas-i-pekanbaru-84"
    }
  }
]
```

### ``

```json
{
  "eyebrow": "Keterbukaan Informasi Publik",
  "title": "PPID Kementerian Komunikasi dan Digital",
  "description": "Layanan resmi Kementerian Komunikasi dan Digital untuk mengakses serta mengajukan permintaan informasi publik.",
  "legalBasis": "Undang-Undang Nomor 14 Tahun 2008 tentang Keterbukaan Informasi Publik",
  "procedures": [
    {
      "step": "1. Akses layanan ePPID",
      "detail": "Buka layanan Permintaan Informasi pada portal resmi ePPID Kementerian Komunikasi dan Digital."
    },
    {
      "step": "2. Lengkapi informasi permohonan",
      "detail": "Isi identitas pemohon serta informasi yang dibutuhkan sesuai formulir resmi permintaan informasi publik."
    },
    {
      "step": "3. Pilih cara memperoleh informasi",
      "detail": "Formulir resmi menyediakan pilihan cara memperoleh dan menerima informasi sesuai kanal yang tersedia."
    }
  ],
  "rights": [
    "Memperoleh informasi publik sesuai ketentuan peraturan perundang-undangan.",
    "Mendapatkan salinan informasi publik melalui permintaan informasi.",
    "Mengajukan keberatan atau penyelesaian sengketa informasi sesuai mekanisme yang berlaku."
  ],
  "contact": {
    "officer": "PPID Kementerian Komunikasi dan Digital",
    "email": "pelayanan@mail.komdigi.go.id",
    "phone": "0811-56-3344",
    "deskLocation": "Gedung B Lantai 1, Kementerian Komunikasi dan Digital, Jl. Medan Merdeka Barat No. 9, Jakarta Pusat"
  },
  "source": {
    "label": "ePPID Kemkomdigi",
    "publisher": "Kementerian Komunikasi dan Digital",
    "url": "https://eppid.komdigi.go.id/beranda"
  }
}
```

### ``

```json
[
  {
    "id": "news-gnss-2026",
    "slug": "mitigasi-gangguan-gnss-keselamatan-penerbangan",
    "title": "Komdigi, Kemhan, dan TNI AU Perkuat Mitigasi Gangguan GNSS untuk Keselamatan Penerbangan",
    "excerpt": "Komdigi bersama Kemhan dan TNI AU melakukan pengujian teknis untuk memperkuat mitigasi gangguan spektrum pada layanan GNSS.",
    "content": [
      "Pengujian dilakukan untuk mengetahui karakteristik pancaran perangkat anti-drone atau jammer serta dampaknya terhadap penerimaan sinyal GNSS yang digunakan dalam berbagai kebutuhan navigasi.",
      "Hasil pengukuran digunakan sebagai bahan analisis untuk memperkuat koordinasi dan menentukan langkah mitigasi gangguan, khususnya yang berkaitan dengan keselamatan penerbangan."
    ],
    "publishedAt": "2026-10-01",
    "category": "Pengendalian Spektrum",
    "source": {
      "label": "Direktorat Jenderal Infrastruktur Digital",
      "publisher": "Kementerian Komunikasi dan Digital",
      "url": "https://infradigital.komdigi.go.id/berita-komdigi-kemhan-dan-tni-au-perkuat-mitigasi-gangguan-gnss-untuk-keselamatan-penerbangan-27-6862"
    },
    "image": {
      "type": "url",
      "url": "https://postel.go.id/uploads/pages/20261006080955-GNSS_1.jpg",
      "alt": "Mitigasi gangguan GNSS untuk keselamatan penerbangan",
      "width": 1600,
      "height": 900
    },
    "featured": true,
    "published": true
  },
  {
    "id": "news-tertib-spektrum-2026",
    "slug": "spektrum-tertib-komunikasi-lancar",
    "title": "Spektrum Tertib, Komunikasi Lancar: Jaga Frekuensi Radio untuk Layanan Masyarakat",
    "excerpt": "Ketertiban penggunaan spektrum dan kepatuhan sertifikasi perangkat menjadi bagian penting dalam menjaga layanan komunikasi tetap andal.",
    "content": [
      "Spektrum frekuensi radio merupakan sumber daya yang terbatas dan strategis serta digunakan untuk berbagai kebutuhan, termasuk transportasi, logistik, industri, keamanan, dan penanggulangan bencana.",
      "Penggunaan frekuensi tanpa izin, tidak sesuai ISR, atau menggunakan perangkat yang belum memenuhi ketentuan dapat meningkatkan risiko interferensi dan menurunkan kualitas layanan komunikasi."
    ],
    "publishedAt": "2026-09-22",
    "category": "Edukasi & Kepatuhan",
    "source": {
      "label": "Direktorat Jenderal Infrastruktur Digital",
      "publisher": "Kementerian Komunikasi dan Digital",
      "url": "https://infradigital.komdigi.go.id/berita-spektrum-tertib-komunikasi-lancar-jaga-frekuensi-radio-untuk-layanan-masyarakat-27-6855"
    },
    "image": {
      "type": "url",
      "url": "https://www.postel.go.id/uploads/pages/20240323114127-IMG_2745.JPG",
      "alt": "Ketertiban penggunaan spektrum frekuensi radio",
      "width": 1600,
      "height": 900
    },
    "featured": true,
    "published": true
  },
  {
    "id": "news-jcc-2026",
    "slug": "koordinasi-spektrum-indonesia-malaysia-2026",
    "title": "Indonesiaâ€“Malaysia Perkuat Koordinasi Spektrum Frekuensi Radio",
    "excerpt": "Indonesia dan Malaysia memperkuat koordinasi pengelolaan spektrum untuk meminimalkan interferensi di wilayah perbatasan.",
    "content": [
      "The 23rd Meeting of the Joint Committee on Communications membahas koordinasi penggunaan spektrum, registrasi dan notifikasi frekuensi, serta sejumlah pita yang digunakan untuk layanan komunikasi.",
      "Koordinasi lintas batas diperlukan agar pemanfaatan spektrum tetap efisien sekaligus meminimalkan potensi interferensi yang dapat memengaruhi kualitas komunikasi masyarakat."
    ],
    "publishedAt": "2026-09-18",
    "category": "Koordinasi Spektrum",
    "source": {
      "label": "Direktorat Jenderal Infrastruktur Digital",
      "publisher": "Kementerian Komunikasi dan Digital",
      "url": "https://infradigital.komdigi.go.id/berita-jaga-kualitas-komunikasi-di-perbatasan-indonesia-malaysia-perkuat-koordinasi-spektrum-frekuensi-radio-27-6852"
    },
    "image": {
      "type": "url",
      "url": "https://postel.go.id/uploads/pages/20240820111751-IWN07996.JPG",
      "alt": "Koordinasi spektrum frekuensi radio Indonesia dan Malaysia",
      "width": 1600,
      "height": 900
    },
    "featured": true,
    "published": true
  },
  {
    "id": "news-kabalmon-pekanbaru-2026",
    "slug": "pelantikan-kepala-balmon-pekanbaru-2026",
    "title": "Nikolas, S.T., M.H. Dilantik sebagai Kepala Balai Monitor Pekanbaru",
    "excerpt": "Pelantikan Kepala UPT Ditjen Infrastruktur Digital menetapkan Nikolas, S.T., M.H. sebagai Kepala Balai Monitor Spektrum Frekuensi Radio dan Infrastruktur Digital Kelas I Pekanbaru.",
    "content": [
      "Menteri Komunikasi dan Digital melantik pejabat administrator dan pengawas di lingkungan Kemkomdigi pada Agustus 2026.",
      "Dalam daftar 35 Kepala UPT yang menerima amanah, Nikolas, S.T., M.H. ditetapkan sebagai Kepala Balai Monitor Spektrum Frekuensi Radio dan Infrastruktur Digital Kelas I Pekanbaru."
    ],
    "publishedAt": "2026-08-27",
    "category": "Organisasi",
    "source": {
      "label": "Direktorat Jenderal Infrastruktur Digital",
      "publisher": "Kementerian Komunikasi dan Digital",
      "url": "https://infradigital.komdigi.go.id/berita-menkomdigi-lantik-pejabat-administrator-dan-pengawas-perkuat-kinerja-kemkomdigi-27-6829"
    },
    "image": {
      "type": "url",
      "url": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRcoiMPyBLsL8N8QQ5ljbpyF5JJ0dpru09yndMlFR9pnrCMMqPlJ_zTe0&s=10",
      "alt": "Pelantikan Kepala Balai Monitor Pekanbaru",
      "width": 1600,
      "height": 900
    },
    "featured": false,
    "published": true
  },
  {
    "id": "news-standar-layanan-2026",
    "slug": "konsultasi-standar-layanan-pengawasan-telekomunikasi",
    "title": "Komdigi Libatkan Publik untuk Perkuat Standar Layanan Pengawasan Telekomunikasi",
    "excerpt": "DJID melibatkan pemangku kepentingan dalam forum konsultasi publik mengenai standar pelayanan pengawasan telekomunikasi dan spektrum.",
    "content": [
      "Forum membahas rancangan standar untuk layanan pengawasan kualitas telekomunikasi serta pengawasan dan pengendalian spektrum frekuensi radio.",
      "Rancangan tersebut dibahas bersama berbagai pemangku kepentingan sebelum disempurnakan dan ditetapkan untuk pelaksanaan pelayanan."
    ],
    "publishedAt": "2026-08-07",
    "category": "Pelayanan Publik",
    "source": {
      "label": "Direktorat Jenderal Infrastruktur Digital",
      "publisher": "Kementerian Komunikasi dan Digital",
      "url": "https://infradigital.komdigi.go.id/berita-komdigi-libatkan-publik-untuk-perkuat-standar-layanan-pengawasan-telekomunikasi-27-6793"
    },
    "image": {
      "type": "url",
      "url": "https://postel.go.id/uploads/pages/20260807173032-DSC04990.JPG",
      "alt": "Konsultasi publik standar layanan pengawasan telekomunikasi",
      "width": 1600,
      "height": 900
    },
    "featured": false,
    "published": true
  },
  {
    "id": "news-tertib-frekuensi-2026",
    "slug": "tertib-frekuensi-fondasi-infrastruktur-digital",
    "title": "Tertib Frekuensi, Fondasi Infrastruktur Digital Indonesia yang Andal",
    "excerpt": "Komdigi memperkuat pengawasan penggunaan spektrum dan perangkat telekomunikasi untuk menjaga layanan komunikasi tetap andal.",
    "content": [
      "Penggunaan frekuensi tanpa ISR, parameter teknis yang tidak sesuai, dan perangkat yang belum memenuhi standar dapat memicu harmful interference.",
      "Pengawasan dan penegakan ketentuan diarahkan untuk mendorong kepatuhan serta menjaga kualitas layanan telekomunikasi masyarakat."
    ],
    "publishedAt": "2026-07-24",
    "category": "Pengendalian Spektrum",
    "source": {
      "label": "Direktorat Jenderal Infrastruktur Digital",
      "publisher": "Kementerian Komunikasi dan Digital",
      "url": "https://infradigital.komdigi.go.id/berita-tertib-frekuensi-fondasi-infrastruktur-digital-indonesia-yang-andal-27-6789"
    },
    "image": {
      "type": "url",
      "url": "https://jdih.komdigi.go.id/storage/infografis/1706174712-Penggunaan_Spektrum_Frekuensi_Radio.png",
      "alt": "Ilustrasi tertib penggunaan spektrum frekuensi radio",
      "width": 1600,
      "height": 900
    },
    "featured": false,
    "published": true
  },
  {
    "id": "news-pemusnahan-balmon-2024",
    "slug": "balmon-pekanbaru-musnahkan-62-perangkat",
    "title": "Balmon Pekanbaru Musnahkan 62 Perangkat Telekomunikasi Tidak Bersertifikat",
    "excerpt": "Balmon Pekanbaru memusnahkan 62 alat dan perangkat telekomunikasi hasil penertiban dan pengawasan periode 2022â€“2023.",
    "content": [
      "Perangkat yang dimusnahkan terdiri atas pemancar FM rakitan, handy talky, RLAN, serta wireless outdoor 5,8 GHz.",
      "Kegiatan dilakukan setelah proses pendataan, verifikasi dokumen, gelar perkara, serta tahapan administratif terhadap perangkat yang diamankan."
    ],
    "publishedAt": "2024-12-17",
    "category": "Penertiban",
    "source": {
      "label": "Direktorat Jenderal Infrastruktur Digital",
      "publisher": "Kementerian Komunikasi dan Digital",
      "url": "https://infradigital.komdigi.go.id/berita-balmon-pekanbaru-musnahkan-62-perangkat-telekomunikasi-tidak-bersertifikat-27-6386"
    },
    "image": {
      "type": "url",
      "url": "https://www.postel.go.id/uploads/pages/20241217123938-p9.jpg",
      "alt": "Pemusnahan perangkat telekomunikasi oleh Balmon Pekanbaru",
      "width": 1600,
      "height": 900
    },
    "featured": true,
    "published": true
  },
  {
    "id": "news-k3-balmon-2024",
    "slug": "pelatihan-k3-upt-balmon-2024",
    "title": "Ditjen SDPPI Bekali Pegawai UPT dengan Pelatihan K3 Ketinggian",
    "excerpt": "Pegawai dari berbagai UPT termasuk Balmon Pekanbaru mengikuti pelatihan keselamatan kerja untuk mendukung pekerjaan teknis lapangan.",
    "content": [
      "Pelatihan berlangsung pada September 2024 dan diikuti perwakilan UPT monitoring spektrum dari sejumlah wilayah, termasuk Pekanbaru.",
      "Materi berfokus pada keselamatan bekerja di ketinggian, penggunaan perangkat akses tali, serta praktik keselamatan yang relevan untuk pekerjaan teknis UPT."
    ],
    "publishedAt": "2024-10-01",
    "category": "SDM",
    "source": {
      "label": "Direktorat Jenderal Infrastruktur Digital",
      "publisher": "Kementerian Komunikasi dan Digital",
      "url": "https://infradigital.komdigi.go.id/berita-miliki-tugas-dan-fungsi-teknis-lapangan-ditjen-sdppi-bekali-ilmu-k3-pada-pegawai-27-6316"
    },
    "image": {
      "type": "url",
      "url": "https://www.postel.go.id/uploads/pages/20241009154629-k3.jpg",
      "alt": "Pelatihan K3 ketinggian bagi pegawai UPT monitoring spektrum",
      "width": 1600,
      "height": 900
    },
    "featured": false,
    "published": true
  }
]
```

### ``

```json
[
  {
    "id": "edu-spektrum",
    "slug": "mengenal-spektrum-frekuensi-radio",
    "title": "Apa Itu Spektrum Frekuensi Radio?",
    "summary": "Spektrum frekuensi radio merupakan sumber daya alam yang terbatas dan strategis sehingga penggunaannya perlu diatur dan dikelola.",
    "content": [
      "Spektrum frekuensi radio digunakan oleh berbagai sistem komunikasi nirkabel dan menjadi sumber daya yang digunakan bersama.",
      "Pengelolaannya perlu dilakukan secara efisien agar berbagai layanan dapat beroperasi sesuai alokasi serta meminimalkan interferensi."
    ],
    "icon": "waves",
    "source": {
      "label": "JDIH Kemkomdigi",
      "publisher": "Kementerian Komunikasi dan Digital",
      "url": "https://jdih.komdigi.go.id/produk_hukum/view/id/1005/t/peraturan%2Bmenteri%2Bkomunikasi%2Bdan%2Bdigital%2Bnomor%2B8%2Btahun%2B2026"
    },
    "image": {
      "type": "url",
      "url": "https://radiokomunikasi.com/wp-content/uploads/2023/06/bands-radio-frequency-spectrum.webp",
      "alt": "Ilustrasi edukasi spektrum frekuensi radio"
    }
  },
  {
    "id": "edu-isr",
    "slug": "mengapa-penggunaan-frekuensi-harus-tertib",
    "title": "Mengapa Penggunaan Frekuensi Harus Tertib?",
    "summary": "Penggunaan frekuensi yang tidak sesuai izin atau parameter teknis dapat menimbulkan interferensi terhadap pengguna lain.",
    "content": [
      "Penggunaan frekuensi perlu mengikuti izin dan parameter teknis yang berlaku agar tidak mengganggu layanan komunikasi lain.",
      "Kepatuhan terhadap ISR dan ketentuan teknis merupakan bagian dari upaya menjaga kualitas komunikasi yang menggunakan spektrum bersama."
    ],
    "icon": "radio-tower",
    "source": {
      "label": "Direktorat Jenderal Infrastruktur Digital",
      "publisher": "Kementerian Komunikasi dan Digital",
      "url": "https://infradigital.komdigi.go.id/berita-spektrum-tertib-komunikasi-lancar-jaga-frekuensi-radio-untuk-layanan-masyarakat-27-6855"
    },
    "image": {
      "type": "url",
      "url": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-HPqI3AixZqkUSUduX8jzF6-ohmweW8EBseo5vuF8qI3_gZXpgBBcA24&s=10",
      "alt": "Ilustrasi ketertiban penggunaan frekuensi radio"
    },
    "videoId": "j7YUD0ZfuRw"
  },
  {
    "id": "edu-gangguan",
    "slug": "cara-penanganan-gangguan-spektrum",
    "title": "Bagaimana Gangguan Spektrum Ditangani?",
    "summary": "DJID menyediakan prosedur resmi penanganan gangguan spektrum frekuensi radio melalui kegiatan monitoring dan tindak lanjut teknis.",
    "content": [
      "Gangguan spektrum perlu dilaporkan melalui kanal resmi agar informasi teknis dapat diverifikasi dan ditindaklanjuti.",
      "UPT monitoring spektrum memiliki peran dalam pemantauan, pelacakan, pengukuran, dan penanganan sumber gangguan sesuai prosedur."
    ],
    "icon": "radar",
    "source": {
      "label": "Direktorat Jenderal Infrastruktur Digital",
      "publisher": "Kementerian Komunikasi dan Digital",
      "url": "https://infradigital.komdigi.go.id/artikel-monitoring-spektrum-frekuensi-radio-prosedur-penanganan-gangguan-11-610"
    },
    "image": {
      "type": "url",
      "url": "https://postel.go.id/uploads/pages/20241218003332-Picture1.png",
      "alt": "Ilustrasi penanganan gangguan spektrum frekuensi radio"
    }
  },
  {
    "id": "edu-repeater",
    "slug": "repeater-seluler-ilegal",
    "title": "Mengapa Repeater Seluler Ilegal Bisa Mengganggu Jaringan?",
    "summary": "Repeater yang digunakan tanpa pengaturan yang tepat dapat menghasilkan pancaran yang mengganggu jaringan telekomunikasi di sekitarnya.",
    "content": [
      "Perangkat repeater memperkuat dan memancarkan ulang sinyal seluler. Penggunaan yang tidak terkontrol dapat mengganggu performa jaringan operator.",
      "Pemerintah melakukan monitoring dan penertiban terhadap penggunaan repeater yang tidak memenuhi ketentuan."
    ],
    "icon": "triangle-alert",
    "source": {
      "label": "Direktorat Jenderal Infrastruktur Digital",
      "publisher": "Kementerian Komunikasi dan Digital",
      "url": "https://infradigital.komdigi.go.id/berita-gangguan-jaringan-telekomunikasi-akibat-penggunaan-repeater-seluler-26-2093"
    },
    "image": {
      "type": "url",
      "url": "https://postel.go.id/uploads/pages/20140102103108-mini-repeater-application.jpg",
      "alt": "Ilustrasi gangguan jaringan akibat repeater seluler"
    }
  },
  {
    "id": "edu-sertifikasi",
    "slug": "sertifikasi-perangkat-telekomunikasi",
    "title": "Mengapa Perangkat Telekomunikasi Perlu Tersertifikasi?",
    "summary": "Sertifikasi membantu memastikan perangkat yang digunakan di Indonesia memenuhi persyaratan teknis dan tidak menimbulkan interferensi.",
    "content": [
      "Sertifikasi alat dan perangkat telekomunikasi merupakan bagian dari pelayanan pemerintah untuk memastikan kesesuaian perangkat dengan persyaratan teknis.",
      "Pengujian dan sertifikasi membantu menjaga interoperabilitas serta mengurangi risiko gangguan ketika perangkat digunakan pada jaringan telekomunikasi."
    ],
    "icon": "shield-check",
    "source": {
      "label": "Direktorat Jenderal Infrastruktur Digital",
      "publisher": "Kementerian Komunikasi dan Digital",
      "url": "https://infradigital.komdigi.go.id/artikel-hasil-survey-pelayanan-publik-1-2233"
    },
    "image": {
      "type": "url",
      "url": "https://sertifikatsdppi.id/wp-content/uploads/2023/02/foto-untuk-diisi-artikel-Tarif-1024x576.png",
      "alt": "Ilustrasi sertifikasi perangkat telekomunikasi"
    }
  },
  {
    "id": "edu-tasfri",
    "slug": "mengenal-tasfri-2026",
    "title": "Mengenal TASFRI 2026",
    "summary": "TASFRI menjadi pedoman pengalokasian pita frekuensi radio di Indonesia dan mengacu pada Radio Regulations ITU edisi 2024.",
    "content": [
      "Peraturan Menteri Komunikasi dan Digital Nomor 8 Tahun 2026 mengatur Tabel Alokasi Spektrum Frekuensi Radio Indonesia.",
      "Tabel ini digunakan sebagai pedoman perencanaan, pengelolaan, dan pemanfaatan spektrum frekuensi radio di Indonesia."
    ],
    "icon": "table-properties",
    "source": {
      "label": "JDIH Kemkomdigi",
      "publisher": "Kementerian Komunikasi dan Digital",
      "url": "https://jdih.komdigi.go.id/produk_hukum/view/id/1005/t/peraturan%2Bmenteri%2Bkomunikasi%2Bdan%2Bdigital%2Bnomor%2B8%2Btahun%2B2026"
    },
    "image": {
      "type": "url",
      "url": "https://justisio.com/_next/image?url=https%3A%2F%2Fstorage.googleapis.com%2Fjustisio-public-asset%2Falokasi-spektrum-frekuensi-radio-indonesia-klasifikasi-dan-kerangka-pengelolaan-berdasarkan-permenkomdigital-no-8-2026-691880.webp&w=3840&q=75",
      "alt": "Ilustrasi Tabel Alokasi Spektrum Frekuensi Radio Indonesia 2026"
    }
  },
  {
    "id": "edu-gnss",
    "slug": "gangguan-gnss-dan-keselamatan-penerbangan",
    "title": "Gangguan GNSS dan Keselamatan Penerbangan",
    "summary": "Interferensi pada sinyal navigasi satelit perlu diidentifikasi dan dimitigasi karena GNSS digunakan dalam operasional penerbangan.",
    "content": [
      "GNSS menyediakan informasi posisi, navigasi, dan waktu yang digunakan untuk berbagai kebutuhan termasuk penerbangan.",
      "Pengukuran teknis terhadap sumber pancaran membantu pemerintah memahami karakteristik gangguan dan menentukan langkah mitigasi."
    ],
    "icon": "plane",
    "source": {
      "label": "Direktorat Jenderal Infrastruktur Digital",
      "publisher": "Kementerian Komunikasi dan Digital",
      "url": "https://infradigital.komdigi.go.id/berita-komdigi-kemhan-dan-tni-au-perkuat-mitigasi-gangguan-gnss-untuk-keselamatan-penerbangan-27-6862"
    },
    "image": {
      "type": "url",
      "url": "https://media.springernature.com/m685/springer-static/image/art%3A10.1038%2Fs44453-025-00011-y/MediaObjects/44453_2025_11_Fig1_HTML.png",
      "alt": "Ilustrasi gangguan GNSS dan keselamatan penerbangan"
    }
  }
]
```

### ``

```json
{
  "id": "j7YUD0ZfuRw",
  "eyebrow": "Video Resmi",
  "title": "Perkuat Pengendalian Telekomunikasi Lewat Operasi â€œLangit Bersihâ€",
  "ariaLabel": "Putar video resmi Operasi Langit Bersih 2026",
  "youtubeUrl": "https://www.youtube.com/watch?v=j7YUD0ZfuRw",
  "embedUrl": "https://www.youtube-nocookie.com/embed/j7YUD0ZfuRw?rel=0",
  "thumbnailUrl": "https://i.ytimg.com/vi/j7YUD0ZfuRw/hqdefault.jpg",
  "thumbnailAlt": "Operasi Langit Bersih 2026"
}
```

### ``

```json
[
  {
    "id": "pengukuran",
    "slug": "pengukuran",
    "title": "Permohonan Pengukuran Spektrum",
    "summary": "Layanan pengukuran dan monitoring spektrum frekuensi radio.",
    "description": "Layanan pengukuran teknis parameter pancaran gelombang elektromagnetik, level daya, deviasi frekuensi, dan harmonisa untuk memastikan stasiun radio pemancar beroperasi sesuai spesifikasi teknis izin.",
    "icon": "ruler",
    "featured": true,
    "homeOrder": 1,
    "active": true,
    "requirements": [
      "Memiliki Izin Stasiun Radio (ISR) yang masih berlaku",
      "Surat permohonan resmi dari instansi / badan hukum pemegang izin",
      "Data teknis perangkat pemancar dan titik koordinat stasiun"
    ],
    "steps": [
      "Pengajuan surat permohonan pengukuran ke Balmon Pekanbaru",
      "Verifikasi dokumen dan penjadwalan tim teknis lapangan",
      "Pelaksanaan pengukuran menggunakan alat ukur terkalibrasi",
      "Penerbitan Berita Acara / Laporan Hasil Pengukuran (LHP)"
    ]
  },
  {
    "id": "sertifikasi",
    "slug": "sertifikasi",
    "title": "Sertifikasi & Standardisasi Perangkat",
    "summary": "Informasi dan fasilitasi sertifikasi perangkat telekomunikasi.",
    "description": "Panduan dan verifikasi kepatuhan sertifikasi alat dan perangkat telekomunikasi (Postel/SDPPI) yang beredar atau digunakan di wilayah Riau guna mencegah radiasi interferensi liar.",
    "icon": "radio",
    "featured": true,
    "homeOrder": 2,
    "active": true,
    "requirements": [
      "Dokumen spesifikasi teknis alat / perangkat telekomunikasi",
      "Sertifikat tipe atau laporan hasil uji laboratorium terakreditasi",
      "Label sertifikasi SDPPI pada kemasan dan perangkat"
    ],
    "officialUrl": "https://sertifikasi.postel.go.id"
  },
  {
    "id": "konsultasi",
    "slug": "konsultasi",
    "title": "Konsultasi Spektrum Frekuensi",
    "summary": "Konsultasi teknis penggunaan spektrum dan koordinasi frekuensi.",
    "description": "Layanan asistensi bagi instansi pemerintah, BUMN, swasta, dan masyarakat mengenai ketersediaan kanal frekuensi, perencanaan penempatan antena, serta pencegahan interferensi.",
    "icon": "message-circle",
    "featured": true,
    "homeOrder": 3,
    "active": true,
    "requirements": [
      "Identitas pemohon atau perwakilan instansi",
      "Rincian kebutuhan penggunaan jaringan radio telekomunikasi"
    ],
    "officialUrl": "https://api.whatsapp.com/send/?phone=628117512748&text&type=phone_number&app_absent=0"
  },
  {
    "id": "perizinan",
    "slug": "perizinan",
    "title": "Informasi Perizinan Stasiun Radio (ISR)",
    "summary": "Panduan dan alur perizinan frekuensi radio melalui e-Licensing SDPPI.",
    "description": "Fasilitasi informasi alur penerbitan, perpanjangan, dan pembayaran Biaya Hak Penggunaan (BHP) Frekuensi Radio melalui sistem perizinan terintegrasi e-Licensing / SIMS Ditjen SDPPI.",
    "icon": "file-text",
    "featured": true,
    "homeOrder": 4,
    "active": true,
    "officialUrl": "https://isr.postel.go.id/"
  }
]
```

### ``

```json
{
  "eyebrow": "Layanan Bebas Biaya",
  "title": "Pengaduan Gangguan Frekuensi Radio",
  "description": "Layanan prioritas penanganan laporan interferensi frekuensi radio untuk menjaga ketertiban, keselamatan penerbangan, maritim, dan keandalan komunikasi publik di Provinsi Riau.",
  "actionLabel": "Hubungi Kanal Aduan",
  "requiredInformation": [
    "Identitas resmi pelapor dan kontak penanggung jawab teknis stasiun radio",
    "Nomor Izin Stasiun Radio (ISR) yang sah dan masih aktif",
    "Frekuensi kerja yang mengalami gangguan (misal: 121.5 MHz, 850 MHz, dll.)",
    "Lokasi stasiun pemancar dan area sebaran terjadinya interferensi",
    "Karakteristik gangguan (bunyi dengung, siaran tumpang tindih, intermodulasi, atau sinyal mati total)",
    "Waktu dan durasi terjadinya gangguan (terus-menerus atau waktu tertentu)"
  ],
  "steps": [
    {
      "title": "1. Pemeriksaan Mandiri",
      "detail": "Pastikan instalasi internal, kabel feeder, konektor, filter, dan antena pemancar Anda dalam kondisi prima."
    },
    {
      "title": "2. Pengumpulan Bukti Awal",
      "detail": "Catat jam terjadinya interferensi dan rekam sampel audio atau foto tampilan layar spectrum analyzer bila tersedia."
    },
    {
      "title": "3. Penyampaian Laporan",
      "detail": "Sampaikan laporan resmi melalui email, telepon hotline aduan, atau loket pelayanan Balmon Pekanbaru."
    },
    {
      "title": "4. Observasi & Pelacakan Lapangan",
      "detail": "Tim teknis Balmon bergerak ke titik lokasi menggunakan stasiun pemonitor bergerak (Mobile Direction Finding)."
    },
    {
      "title": "5. Tindakan Penghentian",
      "detail": "Petugas mengidentifikasi sumber pancaran ilegal dan melakukan penertiban secara terkoordinasi."
    }
  ],
  "channels": {
    "phone": "(0761) 65735",
    "email": "upt_pekanbaru@postel.go.id",
    "office": "Jl. Soekarno - Hatta No. 244, Arengka Atas, Pekanbaru, Riau 28125",
    "onlinePortal": "https://laporgangguansfr.postel.go.id/"
  }
}
```

### ``

```json
[
  {
    "question": "Apakah penanganan pengaduan gangguan frekuensi dikenakan biaya?",
    "answer": "Tidak. Seluruh proses observasi, pelacakan lapangan, dan penanganan gangguan frekuensi radio oleh Balmon Pekanbaru tidak dipungut biaya (bebas biaya/gratis)."
  },
  {
    "question": "Siapa yang berhak mengajukan aduan gangguan frekuensi?",
    "answer": "Setiap pengguna spektrum frekuensi radio yang memiliki Izin Stasiun Radio (ISR) sah dan aktif dari Kementerian Komunikasi dan Digital yang operasionalnya terganggu oleh sinyal liar."
  },
  {
    "question": "Bagaimana cara mengajukan Izin Stasiun Radio (ISR)?",
    "answer": "Permohonan ISR diajukan melalui portal resmi https://isr.postel.go.id/. Informasi tata cara penggunaan sistem dapat dilihat melalui https://pelayanansdppi.postel.go.id/panduan-tutorial."
  },
  {
    "question": "Mengapa penggunaan penguat sinyal (repeater/booster) mandiri dilarang?",
    "answer": "Repeater tanpa izin memancarkan sinyal bising liar (noise) yang mengacaukan base transceiver station (BTS) operator resmi dan dapat melumpuhkan layanan komunikasi seluler di sekitarnya. Penggunaan repeater ilegal melanggar UU Telekomunikasi."
  }
]
```

### ``

```json
[
  {
    "id": "panduan",
    "title": "Panduan Pelayanan SDPPI",
    "category": "panduan",
    "url": "https://pelayanansdppi.postel.go.id/panduan-tutorial",
    "sourceUrl": "https://linktr.ee/sarpel.balmon.pku"
  },
  {
    "id": "telsus",
    "title": "Perizinan Telekomunikasi Khusus",
    "category": "perizinan",
    "url": "https://telsus.komdigi.go.id/login",
    "sourceUrl": "https://linktr.ee/sarpel.balmon.pku"
  },
  {
    "id": "maritim",
    "title": "Perizinan Service Maritim",
    "category": "perizinan",
    "url": "https://isr-maritim.komdigi.go.id/",
    "sourceUrl": "https://linktr.ee/sarpel.balmon.pku"
  },
  {
    "id": "isr",
    "title": "Perizinan Stasiun Radio",
    "category": "perizinan",
    "url": "https://isr.postel.go.id/",
    "sourceUrl": "https://linktr.ee/sarpel.balmon.pku"
  },
  {
    "id": "billing",
    "title": "Billing Izin Stasiun Radio",
    "category": "pembayaran",
    "url": "https://billing-isr.komdigi.go.id/",
    "sourceUrl": "https://linktr.ee/sarpel.balmon.pku"
  },
  {
    "id": "gangguan",
    "title": "Aplikasi Trouble Ticket Gangguan SFR",
    "category": "pengaduan",
    "url": "https://laporgangguansfr.postel.go.id/",
    "sourceUrl": "https://linktr.ee/sarpel.balmon.pku"
  },
  {
    "id": "iar-ikrap",
    "title": "Perizinan Amatir Radio dan Komunikasi Antar Penduduk",
    "category": "perizinan",
    "url": "https://iar-ikrap.postel.go.id/",
    "sourceUrl": "https://linktr.ee/sarpel.balmon.pku"
  },
  {
    "id": "serena",
    "title": "Perizinan Service Maritime Nelayan",
    "category": "nelayan",
    "url": "https://serena.postel.go.id/",
    "sourceUrl": "https://linktr.ee/sarpel.balmon.pku"
  }
]
```

### ``

```json
{
  "eyebrow": "Balmon Pekanbaru Â· KOMDIGI",
  "title": {
    "first": "Spektrum Tertib.",
    "second": "Riau Terhubung."
  },
  "description": "Menjaga spektrum frekuensi radio tetap tertib, aman, dan andal untuk mendukung konektivitas di Riau.",
  "action": {
    "label": "Lihat Layanan",
    "href": "/#services"
  },
  "slogan": {
    "label": "3T KOMDIGI",
    "items": ["Terhubung", "Tumbuh", "Terjaga"]
  },
  "backgroundAssetKeys": {
    "desktop": "hero-desktop",
    "mobile": "hero-mobile"
  }
}
```

### ``

```json
{
  "meta": {
    "title": "Balmon Pekanbaru | Monitoring Spektrum Frekuensi Radio",
    "description": "Informasi layanan, monitoring spektrum, wilayah kerja, dan pengaduan gangguan Balmon Pekanbaru."
  },
  "quickAccess": [
    {
      "label": "Monitoring Spektrum",
      "description": "Pantau penggunaan frekuensi",
      "href": "/profil#tugas-fungsi",
      "icon": "waves",
      "priority": false
    },
    {
      "label": "Perizinan Radio",
      "description": "Informasi dan akses perizinan ISR",
      "href": "/layanan",
      "icon": "shield-check",
      "priority": false
    },
    {
      "label": "Pengaduan Gangguan",
      "description": "Laporkan interferensi radio",
      "href": "/layanan/pengaduan-gangguan",
      "icon": "radio-tower",
      "priority": true
    },
    {
      "label": "Informasi & FAQ",
      "description": "Temukan informasi Balmon",
      "href": "/layanan#faq",
      "icon": "circle-help",
      "priority": false
    }
  ],
  "servicesIntro": {
    "heading": {
      "first": "Cepat,",
      "second": "Pasti,",
      "prefix": "dan",
      "accent": "Berintegritas."
    },
    "description": "Layanan publik terintegrasi Balmon Pekanbaru untuk perizinan spektrum, sertifikasi kecakapan operator, serta audit teknis telekomunikasi di Provinsi Riau."
  },
  "updatesIntro": {
    "eyebrow": "Organisasi & Berita",
    "title": {
      "first": "Tim di Balik",
      "second": "Layanan Publik."
    },
    "description": "Didukung oleh SDM yang menjalankan pengawasan, pengendalian, dan pelayanan publik di bidang spektrum frekuensi radio."
  },
  "connectIntro": {
    "eyebrow": "Edukasi & Hubungi Kami",
    "title": {
      "first": "Belajar, Bertanya,",
      "second": "Berkontribusi."
    },
    "description": "Akses materi edukasi, ajukan pertanyaan, atau hubungi kami untuk informasi lebih lanjut."
  },
  "finalCTA": {
    "brand": "Balmon Pekanbaru",
    "title": "Spektrum tertib, komunikasi lebih andal.",
    "actionLabel": "Jelajahi Layanan",
    "actionHref": "/layanan"
  }
}
```

---

## `src/lib/contracts`

### ``

```typescript
/**
 * Canonical Data Contracts Index for Balmon Pekanbaru
 */

export * from './types/common';
export * from './types/contacts';
export * from './types/services';
export * from './types/public-information';
export * from './types/publications';
export * from './types/institution';
export * from './types/coverage';
export * from './types/performance';
export * from './types/site-content';
```

### ``

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "https://balmonpekanbaru.postel.go.id/schemas/contacts.schema.json",
  "title": "ContactsDomainSchema",
  "type": "object",
  "required": [
    "officeName",
    "parentAgency",
    "address",
    "phone",
    "whatsapp",
    "email",
    "serviceHours",
    "location",
    "socials"
  ],
  "properties": {
    "officeName": { "type": "string" },
    "parentAgency": { "type": "string" },
    "address": {
      "type": "object",
      "required": ["street", "city", "postalCode", "directions"],
      "properties": {
        "street": { "type": "string" },
        "city": { "type": "string" },
        "postalCode": { "type": "string" },
        "directions": { "type": "string" }
      }
    },
    "phone": {
      "type": "object",
      "required": ["display", "uri"],
      "properties": {
        "display": { "type": "string" },
        "uri": { "type": "string" }
      }
    },
    "whatsapp": {
      "type": "object",
      "required": ["display", "uri"],
      "properties": {
        "display": { "type": "string" },
        "uri": { "type": "string" }
      }
    },
    "email": {
      "type": "object",
      "required": ["display", "uri"],
      "properties": {
        "display": { "type": "string" },
        "uri": { "type": "string" }
      }
    },
    "serviceHours": {
      "type": "object",
      "required": ["days", "time", "note"],
      "properties": {
        "days": { "type": "string" },
        "time": { "type": "string" },
        "note": { "type": "string" }
      }
    },
    "location": {
      "type": "object",
      "required": ["latitude", "longitude", "targetUrl", "embedUrl"],
      "properties": {
        "latitude": { "type": "number" },
        "longitude": { "type": "number" },
        "targetUrl": { "type": "string" },
        "embedUrl": { "type": "string" }
      }
    },
    "socials": {
      "type": "object",
      "required": ["instagram"],
      "properties": {
        "instagram": {
          "type": "object",
          "required": ["label", "url"],
          "properties": {
            "label": { "type": "string" },
            "url": { "type": "string" }
          }
        }
      }
    }
  }
}
```

### ``

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "https://balmonpekanbaru.postel.go.id/schemas/coverage.schema.json",
  "title": "CoverageDomainSchema",
  "type": "object",
  "required": ["version"],
  "properties": {
    "version": { "type": "string" },
    "districts": {
      "type": "array",
      "items": {
        "type": "object",
        "required": ["name", "type", "areaKm2", "population", "totalIsr", "monitoredIsr"],
        "properties": {
          "name": { "type": "string" },
          "type": { "type": "string", "enum": ["Kabupaten", "Kota"] },
          "areaKm2": { "type": "number" },
          "population": { "type": "integer" },
          "totalIsr": { "type": "integer" },
          "monitoredIsr": { "type": "integer" }
        }
      }
    },
    "spectrumApplications": {
      "type": "array",
      "items": {
        "type": "object",
        "required": ["id", "label", "serviceCategory", "frequencyBand", "userSector", "criticality", "description", "imageUrl", "imageAlt"],
        "properties": {
          "id": { "type": "string" },
          "label": { "type": "string" },
          "serviceCategory": { "type": "string" },
          "frequencyBand": { "type": "string" },
          "userSector": { "type": "string" },
          "criticality": { "type": "string", "enum": ["Standar", "Tinggi", "Kritis"] },
          "description": { "type": "string" },
          "imageUrl": { "type": "string" },
          "imageAlt": { "type": "string" }
        }
      }
    },
    "summary": {
      "type": "object",
      "required": ["province", "coverageArea", "areaKm2", "infrastructure", "statistics"],
      "properties": {
        "province": { "type": "string" },
        "coverageArea": { "type": "string" },
        "areaKm2": { "type": "string" },
        "infrastructure": { "type": "string" },
        "statistics": {
          "type": "array",
          "items": {
            "type": "object",
            "required": ["value", "label", "description"],
            "properties": {
              "value": { "type": "string" },
              "label": { "type": "string" },
              "description": { "type": "string" }
            }
          }
        }
      }
    }
  }
}
```

### ``

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "https://balmonpekanbaru.postel.go.id/schemas/institution.schema.json",
  "title": "InstitutionDomainSchema",
  "type": "object",
  "required": ["version"],
  "properties": {
    "version": { "type": "string" },
    "profile": {
      "type": "object",
      "required": ["eyebrow", "name", "parentAgency", "about", "vision", "missions"],
      "properties": {
        "eyebrow": { "type": "string" },
        "name": { "type": "string" },
        "parentAgency": { "type": "string" },
        "about": { "type": "string" },
        "vision": { "type": "string" },
        "missions": { "type": "array", "items": { "type": "string" } },
        "quote": {
          "type": "object",
          "required": ["eyebrow", "text", "accent", "source"],
          "properties": {
            "eyebrow": { "type": "string" },
            "text": { "type": "string" },
            "accent": { "type": "string" },
            "source": { "type": "string" }
          }
        }
      }
    },
    "functions": {
      "type": "array",
      "items": {
        "type": "object",
        "required": ["code", "title", "description"],
        "properties": {
          "code": { "type": "string" },
          "title": { "type": "string" },
          "description": { "type": "string" },
          "icon": { "type": "string" },
          "metric": { "type": "string" }
        }
      }
    },
    "organization": {
      "type": "object",
      "required": ["title", "description", "leaders"],
      "properties": {
        "title": { "type": "string" },
        "description": { "type": "string" },
        "leaders": {
          "type": "array",
          "items": {
            "type": "object",
            "required": ["name", "role", "grade"],
            "properties": {
              "name": { "type": "string" },
              "role": { "type": "string" },
              "grade": { "type": "string" }
            }
          }
        }
      }
    },
    "legalBases": {
      "type": "array",
      "items": {
        "type": "object",
        "required": ["id", "title"],
        "properties": {
          "id": { "type": "string" },
          "title": { "type": "string" }
        }
      }
    }
  }
}
```

### ``

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "https://balmonpekanbaru.postel.go.id/schemas/performance.schema.json",
  "title": "PerformanceDomainSchema",
  "type": "object",
  "required": ["version"],
  "properties": {
    "version": { "type": "string" },
    "metrics": {
      "type": "object",
      "required": ["year", "eyebrow", "title", "description", "metrics", "chart", "documentId"],
      "properties": {
        "year": { "type": "integer" },
        "eyebrow": { "type": "string" },
        "title": {
          "type": "object",
          "required": ["first", "second"],
          "properties": {
            "first": { "type": "string" },
            "second": { "type": "string" }
          }
        },
        "description": { "type": "string" },
        "metrics": {
          "type": "array",
          "items": {
            "type": "object",
            "required": ["id", "value", "label"],
            "properties": {
              "id": { "type": "string" },
              "value": { "type": "string" },
              "label": { "type": "string" },
              "caption": { "type": "string" },
              "highlight": { "type": "boolean" },
              "icon": { "type": "string" }
            }
          }
        },
        "chart": {
          "type": "object",
          "required": ["eyebrow", "title", "year", "months", "averageAvailability", "targetAvailability", "areaPath", "linePath"],
          "properties": {
            "eyebrow": { "type": "string" },
            "title": { "type": "string" },
            "year": { "type": "string" },
            "months": { "type": "array", "items": { "type": "string" } },
            "averageAvailability": { "type": "string" },
            "targetAvailability": { "type": "string" },
            "areaPath": { "type": "string" },
            "linePath": { "type": "string" }
          }
        },
        "documentId": { "type": "string" }
      }
    },
    "distribution": {
      "type": "object",
      "required": ["eyebrow", "title", "year", "totalValue", "totalLabel", "gradient", "items"],
      "properties": {
        "eyebrow": { "type": "string" },
        "title": { "type": "string" },
        "year": { "type": "string" },
        "totalValue": { "type": "string" },
        "totalLabel": { "type": "string" },
        "gradient": { "type": "string" },
        "items": {
          "type": "array",
          "items": {
            "type": "object",
            "required": ["label", "color"],
            "properties": {
              "label": { "type": "string" },
              "color": { "type": "string" },
              "count": { "type": "integer" }
            }
          }
        }
      }
    }
  }
}
```

### ``

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "https://balmonpekanbaru.postel.go.id/schemas/publications.schema.json",
  "title": "PublicationsDomainSchema",
  "type": "object",
  "required": ["version"],
  "properties": {
    "version": { "type": "string" },
    "articles": {
      "type": "array",
      "items": {
        "type": "object",
        "required": ["id", "slug", "title", "excerpt", "content", "publishedAt", "category", "source", "featured", "published"],
        "properties": {
          "id": { "type": "string" },
          "slug": { "type": "string" },
          "title": { "type": "string" },
          "excerpt": { "type": "string" },
          "content": { "type": "array", "items": { "type": "string" } },
          "publishedAt": { "type": "string" },
          "category": { "type": "string" },
          "source": {
            "type": "object",
            "required": ["label", "publisher", "url"],
            "properties": {
              "label": { "type": "string" },
              "publisher": { "type": "string" },
              "url": { "type": "string" }
            }
          },
          "image": {
            "type": "object",
            "required": ["alt"],
            "properties": {
              "type": { "type": "string", "enum": ["url", "local"] },
              "url": { "type": "string" },
              "assetKey": { "type": "string" },
              "alt": { "type": "string" },
              "width": { "type": "integer" },
              "height": { "type": "integer" }
            }
          },
          "featured": { "type": "boolean" },
          "published": { "type": "boolean" }
        }
      }
    },
    "education": {
      "type": "array",
      "items": {
        "type": "object",
        "required": ["id", "slug", "title", "summary", "content", "icon", "source"],
        "properties": {
          "id": { "type": "string" },
          "slug": { "type": "string" },
          "title": { "type": "string" },
          "summary": { "type": "string" },
          "content": { "type": "array", "items": { "type": "string" } },
          "icon": { "type": "string" },
          "source": {
            "type": "object",
            "required": ["label", "publisher", "url"],
            "properties": {
              "label": { "type": "string" },
              "publisher": { "type": "string" },
              "url": { "type": "string" }
            }
          },
          "image": {
            "type": "object",
            "required": ["alt"],
            "properties": {
              "type": { "type": "string", "enum": ["url", "local"] },
              "url": { "type": "string" },
              "assetKey": { "type": "string" },
              "alt": { "type": "string" }
            }
          },
          "videoId": { "type": "string" }
        }
      }
    },
    "featuredVideo": {
      "type": "object",
      "required": ["id", "title", "ariaLabel", "youtubeUrl", "embedUrl", "thumbnailUrl", "thumbnailAlt"],
      "properties": {
        "id": { "type": "string" },
        "eyebrow": { "type": "string" },
        "title": { "type": "string" },
        "ariaLabel": { "type": "string" },
        "youtubeUrl": { "type": "string" },
        "embedUrl": { "type": "string" },
        "thumbnailUrl": { "type": "string" },
        "thumbnailAlt": { "type": "string" }
      }
    }
  }
}
```

### ``

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "https://balmonpekanbaru.postel.go.id/schemas/public-information.schema.json",
  "title": "PublicInformationDomainSchema",
  "type": "object",
  "required": ["version"],
  "properties": {
    "version": { "type": "string" },
    "documents": {
      "type": "array",
      "items": {
        "type": "object",
        "required": ["id", "title", "category", "year", "description", "source"],
        "properties": {
          "id": { "type": "string" },
          "title": { "type": "string" },
          "category": { "type": "string", "enum": ["regulasi", "layanan", "laporan"] },
          "year": { "type": "string" },
          "number": { "type": "string" },
          "description": { "type": "string" },
          "source": {
            "type": "object",
            "required": ["label", "publisher", "url"],
            "properties": {
              "label": { "type": "string" },
              "publisher": { "type": "string" },
              "url": { "type": "string" }
            }
          },
          "fileUrl": { "type": "string" }
        }
      }
    },
    "ppid": {
      "type": "object",
      "required": ["eyebrow", "title", "description", "legalBasis", "procedures", "rights", "contact", "source"],
      "properties": {
        "eyebrow": { "type": "string" },
        "title": { "type": "string" },
        "description": { "type": "string" },
        "legalBasis": { "type": "string" },
        "procedures": {
          "type": "array",
          "items": {
            "type": "object",
            "required": ["step", "detail"],
            "properties": {
              "step": { "type": "string" },
              "detail": { "type": "string" }
            }
          }
        },
        "rights": { "type": "array", "items": { "type": "string" } },
        "contact": {
          "type": "object",
          "required": ["officer", "email", "phone", "deskLocation"],
          "properties": {
            "officer": { "type": "string" },
            "email": { "type": "string" },
            "phone": { "type": "string" },
            "deskLocation": { "type": "string" }
          }
        },
        "source": {
          "type": "object",
          "required": ["label", "publisher", "url"],
          "properties": {
            "label": { "type": "string" },
            "publisher": { "type": "string" },
            "url": { "type": "string" }
          }
        }
      }
    }
  }
}
```

### ``

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "https://balmonpekanbaru.postel.go.id/schemas/services.schema.json",
  "title": "ServicesDomainSchema",
  "type": "object",
  "required": ["version"],
  "properties": {
    "version": { "type": "string" },
    "catalog": {
      "type": "array",
      "items": {
        "type": "object",
        "required": ["id", "slug", "title", "summary", "description", "icon", "featured", "homeOrder", "active"],
        "properties": {
          "id": { "type": "string" },
          "slug": { "type": "string" },
          "title": { "type": "string" },
          "summary": { "type": "string" },
          "description": { "type": "string" },
          "icon": { "type": "string" },
          "featured": { "type": "boolean" },
          "homeOrder": { "type": "integer" },
          "active": { "type": "boolean" },
          "requirements": { "type": "array", "items": { "type": "string" } },
          "steps": { "type": "array", "items": { "type": "string" } },
          "officialUrl": { "type": "string" }
        }
      }
    },
    "portals": {
      "type": "array",
      "items": {
        "type": "object",
        "required": ["id", "title", "category", "url", "sourceUrl"],
        "properties": {
          "id": { "type": "string" },
          "title": { "type": "string" },
          "category": { "type": "string", "enum": ["panduan", "perizinan", "pembayaran", "pengaduan", "nelayan"] },
          "url": { "type": "string" },
          "sourceUrl": { "type": "string" }
        }
      }
    },
    "faqs": {
      "type": "array",
      "items": {
        "type": "object",
        "required": ["question", "answer"],
        "properties": {
          "question": { "type": "string" },
          "answer": { "type": "string" }
        }
      }
    },
    "complaint": {
      "type": "object",
      "required": ["eyebrow", "title", "description", "actionLabel", "requiredInformation", "steps", "channels"],
      "properties": {
        "eyebrow": { "type": "string" },
        "title": { "type": "string" },
        "description": { "type": "string" },
        "actionLabel": { "type": "string" },
        "requiredInformation": { "type": "array", "items": { "type": "string" } },
        "steps": {
          "type": "array",
          "items": {
            "type": "object",
            "required": ["title", "detail"],
            "properties": {
              "title": { "type": "string" },
              "detail": { "type": "string" }
            }
          }
        },
        "channels": {
          "type": "object",
          "required": ["phone", "email", "office", "onlinePortal"],
          "properties": {
            "phone": { "type": "string" },
            "email": { "type": "string" },
            "office": { "type": "string" },
            "onlinePortal": { "type": "string" }
          }
        }
      }
    }
  }
}
```

### ``

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "https://balmonpekanbaru.postel.go.id/schemas/site-content.schema.json",
  "title": "SiteContentDomainSchema",
  "type": "object",
  "required": ["version"],
  "properties": {
    "version": { "type": "string" },
    "hero": {
      "type": "object",
      "required": ["eyebrow", "title", "description", "action", "slogan", "backgroundAssetKeys"],
      "properties": {
        "eyebrow": { "type": "string" },
        "title": {
          "type": "object",
          "required": ["first", "second"],
          "properties": {
            "first": { "type": "string" },
            "second": { "type": "string" }
          }
        },
        "description": { "type": "string" },
        "action": {
          "type": "object",
          "required": ["label", "href"],
          "properties": {
            "label": { "type": "string" },
            "href": { "type": "string" }
          }
        },
        "slogan": {
          "type": "object",
          "required": ["label", "items"],
          "properties": {
            "label": { "type": "string" },
            "items": { "type": "array", "items": { "type": "string" } }
          }
        },
        "backgroundAssetKeys": {
          "type": "object",
          "required": ["desktop", "mobile"],
          "properties": {
            "desktop": { "type": "string" },
            "mobile": { "type": "string" }
          }
        }
      }
    },
    "homepage": {
      "type": "object",
      "required": ["meta", "quickAccess", "servicesIntro", "updatesIntro", "connectIntro", "finalCTA"],
      "properties": {
        "meta": {
          "type": "object",
          "required": ["title", "description"],
          "properties": {
            "title": { "type": "string" },
            "description": { "type": "string" }
          }
        },
        "quickAccess": {
          "type": "array",
          "items": {
            "type": "object",
            "required": ["label", "description", "href", "icon", "priority"],
            "properties": {
              "label": { "type": "string" },
              "description": { "type": "string" },
              "href": { "type": "string" },
              "icon": { "type": "string", "enum": ["waves", "shield-check", "radio-tower", "circle-help"] },
              "priority": { "type": "boolean" }
            }
          }
        },
        "servicesIntro": {
          "type": "object",
          "required": ["heading", "description"],
          "properties": {
            "heading": {
              "type": "object",
              "required": ["first", "second", "prefix", "accent"],
              "properties": {
                "first": { "type": "string" },
                "second": { "type": "string" },
                "prefix": { "type": "string" },
                "accent": { "type": "string" }
              }
            },
            "description": { "type": "string" }
          }
        },
        "updatesIntro": {
          "type": "object",
          "required": ["eyebrow", "title", "description"],
          "properties": {
            "eyebrow": { "type": "string" },
            "title": {
              "type": "object",
              "required": ["first", "second"],
              "properties": {
                "first": { "type": "string" },
                "second": { "type": "string" }
              }
            },
            "description": { "type": "string" }
          }
        },
        "connectIntro": {
          "type": "object",
          "required": ["eyebrow", "title", "description"],
          "properties": {
            "eyebrow": { "type": "string" },
            "title": {
              "type": "object",
              "required": ["first", "second"],
              "properties": {
                "first": { "type": "string" },
                "second": { "type": "string" }
              }
            },
            "description": { "type": "string" }
          }
        },
        "finalCTA": {
          "type": "object",
          "required": ["brand", "title", "actionLabel", "actionHref"],
          "properties": {
            "brand": { "type": "string" },
            "title": { "type": "string" },
            "actionLabel": { "type": "string" },
            "actionHref": { "type": "string" }
          }
        }
      }
    }
  }
}
```

### ``

```typescript
/**
 * Shared API & Data Contracts for Balmon Pekanbaru
 * Contract-First, Backend-Agnostic standard types
 */

export type VerificationStatus =
	| 'verified'
	| 'source_listed'
	| 'pending_review'
	| 'conflict'
	| 'unverified';

export type PublicationStatus = 'published' | 'draft' | 'archived';

export interface SourceReferenceDTO {
	readonly documentName: string;
	readonly publisher: string;
	readonly url: string;
	readonly year: number;
}

export interface PeriodDTO {
	readonly year: number;
	readonly quarter?: 1 | 2 | 3 | 4;
	readonly label?: string;
}

export interface MetricDTO {
	readonly id: string;
	readonly label: string;
	readonly value: string | number;
	readonly unit?: string;
	readonly caption?: string;
	readonly highlight?: boolean;
	readonly icon?: string;
	readonly verificationStatus?: VerificationStatus;
}

export interface MediaReferenceDTO {
	readonly type: 'local' | 'url' | 'youtube';
	readonly assetKey?: string;
	readonly url?: string;
	readonly alt: string;
	readonly width?: number;
	readonly height?: number;
}

export interface ApiResponseMeta {
	readonly timestamp: string;
	readonly version: string;
	readonly sourceMode: 'static_snapshot' | 'live_database';
}

export interface ApiError {
	readonly code: string;
	readonly message: string;
	readonly details?: unknown;
}

export interface PaginationMeta {
	readonly total: number;
	readonly page: number;
	readonly limit: number;
	readonly totalPages: number;
}

export interface ApiResponse<T> {
	readonly success: boolean;
	readonly data?: T;
	readonly error?: ApiError;
	readonly meta: ApiResponseMeta;
}
```

### ``

```typescript
/**
 * Contacts Domain DTO Contracts
 */

export interface ContactAddressDTO {
	readonly street: string;
	readonly city: string;
	readonly postalCode: string;
	readonly directions: string;
}

export interface ContactChannelDTO {
	readonly display: string;
	readonly uri: string;
}

export interface ServiceHoursDTO {
	readonly days: string;
	readonly time: string;
	readonly note: string;
}

export interface GeoLocationDTO {
	readonly latitude: number;
	readonly longitude: number;
	readonly targetUrl: string;
	readonly embedUrl: string;
}

export interface SocialLinkDTO {
	readonly label: string;
	readonly url: string;
}

export interface OfficeContactDTO {
	readonly officeName: string;
	readonly parentAgency: string;
	readonly address: ContactAddressDTO;
	readonly phone: ContactChannelDTO;
	readonly whatsapp: ContactChannelDTO;
	readonly email: ContactChannelDTO;
	readonly serviceHours: ServiceHoursDTO;
	readonly location: GeoLocationDTO;
	readonly socials: {
		readonly instagram: SocialLinkDTO;
	};
}
```

### ``

```typescript
/**
 * Coverage Domain DTO Contracts
 */

export interface DistrictCoverageDTO {
	readonly name: string;
	readonly type: 'Kabupaten' | 'Kota';
	readonly areaKm2: number;
	readonly population: number;
	readonly totalIsr: number;
	readonly monitoredIsr: number;
}

export interface SpectrumApplicationDTO {
	readonly id: string;
	readonly label: string;
	readonly serviceCategory: string;
	readonly frequencyBand: string;
	readonly userSector: string;
	readonly criticality: 'Tinggi' | 'Kritis' | 'Standar';
	readonly description: string;
	readonly imageUrl: string;
	readonly imageAlt: string;
}

export interface CoverageSummaryDTO {
	readonly province: string;
	readonly coverageArea: string;
	readonly areaKm2: string;
	readonly infrastructure: string;
	readonly statistics: readonly {
		readonly value: string;
		readonly label: string;
		readonly description: string;
	}[];
}
```

### ``

```typescript
/**
 * Institution Domain DTO Contracts
 */

export interface OperationalFunctionDTO {
	readonly code: string;
	readonly title: string;
	readonly description: string;
	readonly icon?: string;
	readonly metric?: string;
}

export interface OrganizationLeaderDTO {
	readonly name: string;
	readonly role: string;
	readonly grade: string;
}

export interface LegalBasisDTO {
	readonly id: string;
	readonly title: string;
	readonly number?: string;
	readonly year?: number;
}

export interface InstitutionProfileDTO {
	readonly eyebrow: string;
	readonly name: string;
	readonly parentAgency: string;
	readonly about: string;
	readonly vision: string;
	readonly missions: readonly string[];
	readonly quote?: {
		readonly eyebrow: string;
		readonly text: string;
		readonly accent: string;
		readonly source: string;
	};
}
```

### ``

```typescript
/**
 * Performance Domain DTO Contracts
 */

export interface MetricItemDTO {
	readonly id: string;
	readonly value: string;
	readonly label: string;
	readonly caption?: string;
	readonly highlight?: boolean;
	readonly icon?: string;
}

export interface AvailabilitySlaDTO {
	readonly eyebrow: string;
	readonly title: string;
	readonly year: string;
	readonly months: readonly string[];
	readonly averageAvailability: string;
	readonly targetAvailability: string;
	readonly areaPath: string;
	readonly linePath: string;
}

export interface DistributionItemDTO {
	readonly label: string;
	readonly color: string;
	readonly count?: number;
}

export interface PerformanceDistributionDTO {
	readonly eyebrow: string;
	readonly title: string;
	readonly year: string;
	readonly totalValue: string;
	readonly totalLabel: string;
	readonly gradient: string;
	readonly items: readonly DistributionItemDTO[];
}

export interface PerformanceMetricsDTO {
	readonly year: number;
	readonly eyebrow: string;
	readonly title: {
		readonly first: string;
		readonly second: string;
	};
	readonly description: string;
	readonly metrics: readonly MetricItemDTO[];
	readonly chart: AvailabilitySlaDTO;
	readonly documentId: string;
}
```

### ``

```typescript
/**
 * Publications Domain DTO Contracts
 */

export interface PublicationSourceDTO {
	readonly label: string;
	readonly publisher: string;
	readonly url: string;
}

export interface PublicationMediaDTO {
	readonly type: 'url' | 'local';
	readonly url?: string;
	readonly assetKey?: string;
	readonly alt: string;
	readonly width?: number;
	readonly height?: number;
}

export interface VideoMediaDTO {
	readonly id: string;
	readonly eyebrow?: string;
	readonly title: string;
	readonly ariaLabel: string;
	readonly youtubeUrl: string;
	readonly embedUrl: string;
	readonly thumbnailUrl: string;
	readonly thumbnailAlt: string;
}

export interface NewsArticleDTO {
	readonly id: string;
	readonly slug: string;
	readonly title: string;
	readonly excerpt: string;
	readonly content: readonly string[];
	readonly publishedAt: string;
	readonly category: string;
	readonly source: PublicationSourceDTO;
	readonly image?: PublicationMediaDTO;
	readonly video?: VideoMediaDTO;
	readonly featured: boolean;
	readonly published: boolean;
}

export interface EducationTopicDTO {
	readonly id: string;
	readonly slug: string;
	readonly title: string;
	readonly summary: string;
	readonly content: readonly string[];
	readonly icon: string;
	readonly source: PublicationSourceDTO;
	readonly image?: PublicationMediaDTO;
	readonly videoId?: string;
}
```

### ``

```typescript
/**
 * Public Information Domain DTO Contracts
 */

export type DocumentCategoryDTO = 'regulasi' | 'layanan' | 'laporan';

export interface DocumentSourceDTO {
	readonly label: string;
	readonly publisher: string;
	readonly url: string;
}

export interface PublicDocumentDTO {
	readonly id: string;
	readonly title: string;
	readonly category: DocumentCategoryDTO;
	readonly year: string;
	readonly number?: string;
	readonly description: string;
	readonly source: DocumentSourceDTO;
	readonly fileUrl?: string;
}

export interface PpidProcedureDTO {
	readonly step: string;
	readonly detail: string;
}

export interface PpidContactDTO {
	readonly officer: string;
	readonly email: string;
	readonly phone: string;
	readonly deskLocation: string;
}

export interface PpidInfoDTO {
	readonly eyebrow: string;
	readonly title: string;
	readonly description: string;
	readonly legalBasis: string;
	readonly procedures: readonly PpidProcedureDTO[];
	readonly rights: readonly string[];
	readonly contact: PpidContactDTO;
	readonly source: DocumentSourceDTO;
}
```

### ``

```typescript
/**
 * Services Domain DTO Contracts
 */

export type ServicePortalCategory =
	| 'panduan'
	| 'perizinan'
	| 'pembayaran'
	| 'pengaduan'
	| 'nelayan';

export interface PortalItemDTO {
	readonly id: string;
	readonly title: string;
	readonly category: ServicePortalCategory;
	readonly url: string;
	readonly sourceUrl: string;
}

export interface ServiceItemDTO {
	readonly id: string;
	readonly slug: string;
	readonly title: string;
	readonly summary: string;
	readonly description: string;
	readonly icon: string;
	readonly featured: boolean;
	readonly homeOrder: number;
	readonly active: boolean;
	readonly requirements?: readonly string[];
	readonly steps?: readonly string[];
	readonly officialUrl?: string;
}

export interface ComplaintStepDTO {
	readonly title: string;
	readonly detail: string;
}

export interface ComplaintChannelsDTO {
	readonly phone: string;
	readonly email: string;
	readonly office: string;
	readonly onlinePortal: string;
}

export interface ComplaintInfoDTO {
	readonly eyebrow: string;
	readonly title: string;
	readonly description: string;
	readonly actionLabel: string;
	readonly requiredInformation: readonly string[];
	readonly steps: readonly ComplaintStepDTO[];
	readonly channels: ComplaintChannelsDTO;
}

export interface FaqItemDTO {
	readonly question: string;
	readonly answer: string;
}
```

### ``

```typescript
/**
 * Site Content Domain DTO Contracts
 */

export interface HeroActionDTO {
	readonly label: string;
	readonly href: string;
}

export interface HeroSloganDTO {
	readonly label: string;
	readonly items: readonly string[];
}

export interface HeroContentDTO {
	readonly eyebrow: string;
	readonly title: {
		readonly first: string;
		readonly second: string;
	};
	readonly description: string;
	readonly action: HeroActionDTO;
	readonly slogan: HeroSloganDTO;
	readonly backgroundAssetKeys: {
		readonly desktop: string;
		readonly mobile: string;
	};
}

export interface QuickAccessItemDTO {
	readonly label: string;
	readonly description: string;
	readonly href: string;
	readonly icon: 'waves' | 'shield-check' | 'radio-tower' | 'circle-help';
	readonly priority: boolean;
}

export interface SiteMetaDTO {
	readonly title: string;
	readonly description: string;
}

export interface HomepageEditorialDTO {
	readonly meta: SiteMetaDTO;
	readonly quickAccess: readonly QuickAccessItemDTO[];
	readonly servicesIntro: {
		readonly heading: {
			readonly first: string;
			readonly second: string;
			readonly prefix: string;
			readonly accent: string;
		};
		readonly description: string;
	};
	readonly updatesIntro: {
		readonly eyebrow: string;
		readonly title: {
			readonly first: string;
			readonly second: string;
		};
		readonly description: string;
	};
	readonly connectIntro: {
		readonly eyebrow: string;
		readonly title: {
			readonly first: string;
			readonly second: string;
		};
		readonly description: string;
	};
	readonly finalCTA: {
		readonly brand: string;
		readonly title: string;
		readonly actionLabel: string;
		readonly actionHref: string;
	};
}
```

### ``

```typescript
/**
 * Runtime Contract Validator for Balmon Pekanbaru
 * Zero-dependency JSON Schema Draft 2020-12 runtime validator.
 * Validates incoming API responses against domain contracts and throws ContractViolationError.
 */

import { ContractViolationError } from '$lib/api/errors';

export interface SchemaNode {
	type?: string | string[];
	required?: readonly string[];
	properties?: Record<string, SchemaNode>;
	items?: SchemaNode;
	enum?: readonly unknown[];
	[key: string]: unknown;
}

/**
 * Validates a value against a schema node, collecting all violation messages.
 */
export function validateSchema(data: unknown, schema: SchemaNode, path = 'root'): string[] {
	const issues: string[] = [];

	if (!schema || typeof schema !== 'object') {
		return issues;
	}

	const expectedType = schema.type;

	if (expectedType === 'object') {
		if (data === null || typeof data !== 'object' || Array.isArray(data)) {
			issues.push(
				`Expected object at ${path}, received ${Array.isArray(data) ? 'array' : typeof data}`
			);
			return issues;
		}

		const obj = data as Record<string, unknown>;

		if (schema.required && Array.isArray(schema.required)) {
			for (const field of schema.required) {
				if (obj[field] === undefined || obj[field] === null) {
					issues.push(`Missing required field '${field}' at ${path}`);
				}
			}
		}

		if (schema.properties && typeof schema.properties === 'object') {
			for (const [propKey, propSchema] of Object.entries(schema.properties)) {
				if (obj[propKey] !== undefined) {
					const childIssues = validateSchema(obj[propKey], propSchema, `${path}.${propKey}`);
					issues.push(...childIssues);
				}
			}
		}
	} else if (expectedType === 'array') {
		if (!Array.isArray(data)) {
			issues.push(`Expected array at ${path}, received ${typeof data}`);
			return issues;
		}

		if (schema.items && typeof schema.items === 'object') {
			for (let i = 0; i < data.length; i++) {
				const itemIssues = validateSchema(data[i], schema.items, `${path}[${i}]`);
				issues.push(...itemIssues);
			}
		}
	} else if (expectedType === 'string') {
		if (typeof data !== 'string') {
			issues.push(`Expected string at ${path}, received ${typeof data}`);
		} else if (schema.enum && Array.isArray(schema.enum) && !schema.enum.includes(data)) {
			issues.push(`Value '${data}' at ${path} is not in enum [${schema.enum.join(', ')}]`);
		}
	} else if (expectedType === 'number' || expectedType === 'integer') {
		if (typeof data !== 'number' || Number.isNaN(data)) {
			issues.push(`Expected number at ${path}, received ${typeof data}`);
		}
	} else if (expectedType === 'boolean') {
		if (typeof data !== 'boolean') {
			issues.push(`Expected boolean at ${path}, received ${typeof data}`);
		}
	}

	return issues;
}

/**
 * Asserts that data satisfies schema, throwing ContractViolationError if any issues are detected.
 */
export function assertValidContract<T>(
	data: unknown,
	schema: SchemaNode,
	contextName = 'Contract'
): asserts data is T {
	const issues = validateSchema(data, schema, contextName);
	if (issues.length > 0) {
		throw new ContractViolationError(
			`Contract validation failure for ${contextName}: ${issues[0]} (total ${issues.length} issue${issues.length > 1 ? 's' : ''})`,
			issues
		);
	}
}
```

---

## `docs/architecture/data-mapping.md`

### ``

```markdown
# Data Mapping Specification: TypeScript to Modular JSON & DTO Contracts

**Project:** Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru
**Architectural Pattern:** Modular JSON â†’ Validated DTO â†’ Static Repository â†’ View-Model Mapper â†’ SvelteKit 5
**Version:** 1.0.0
**Date:** 2026-10-13
**Status:** Canonical Baseline Specification

---

## 1. Domain Division & Canonical JSON Targets

The 14 legacy TypeScript content and homepage data files are mapped into 8 canonical domain modules:

| Domain ID            | Canonical JSON Directory           | Target JSON Files                                                         | Primary Purpose                                                                                      |
| -------------------- | ---------------------------------- | ------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `contacts`           | `src/lib/data/contacts/`           | `office.json`                                                             | Physical address, phone, email, WhatsApp, maps, service hours, social media                          |
| `services`           | `src/lib/data/services/`           | `catalog.json`, `portals.json`, `faqs.json`, `complaint.json`             | 4 core service catalog items, 8 external portal links, FAQs, harmful interference complaint workflow |
| `public_information` | `src/lib/data/public_information/` | `documents.json`, `ppid.json`                                             | Public regulations, legal documents, LAKIP reports, PPID structure and procedures                    |
| `publications`       | `src/lib/data/publications/`       | `articles.json`, `education.json`, `featured-video.json`                  | News articles, educational spectrum topics, featured YouTube video                                   |
| `institution`        | `src/lib/data/institution/`        | `profile.json`, `functions.json`, `organization.json`, `legal-bases.json` | Vision, missions, 9 statutory functions, leadership team, legal foundations                          |
| `coverage`           | `src/lib/data/coverage/`           | `districts.json`, `spectrum-applications.json`, `summary.json`            | 12 Riau districts, spectrum user sectors, territorial metrics                                        |
| `performance`        | `src/lib/data/performance/`        | `metrics-2025.json`, `distribution-2025.json`, `reports.json`             | LAKIP 2025 metrics, SMFR availability SLA, public service output distribution                        |
| `site_content`       | `src/lib/data/site_content/`       | `hero.json`, `homepage.json`                                              | Editorial headlines, slogan, quick access tiles, CTAs, navigation cards                              |

---

## 2. Field-Level Source-to-Target Mapping Table

| File                | Export/Object           | Field Path                                            | Existing Type           | Existing Value                                             | Classification           | Domain Owner         | Target JSON                           | DTO Field            | Transformation                         | Consumers                                               | Evidence / Note                   |
| ------------------- | ----------------------- | ----------------------------------------------------- | ----------------------- | ---------------------------------------------------------- | ------------------------ | -------------------- | ------------------------------------- | -------------------- | -------------------------------------- | ------------------------------------------------------- | --------------------------------- |
| `contact.ts`        | `contactData`           | `officeName`                                          | `string`                | "Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru" | `BACKEND_DOMAIN`         | `contacts`           | `contacts/office.json`                | `officeName`         | Direct copy                            | `kontak/+page.ts`, `services.ts`, `07-connect.ts`       | Verified official name            |
| `contact.ts`        | `contactData`           | `parentAgency`                                        | `string`                | "Kementerian Komunikasi dan Digital Republik Indonesia"    | `BACKEND_DOMAIN`         | `contacts`           | `contacts/office.json`                | `parentAgency`       | Direct copy                            | `kontak/+page.ts`                                       | Verified official parent agency   |
| `contact.ts`        | `contactData`           | `address.text`                                        | `string`                | "Jl. Soekarno - Hatta No. 244, Arengka Atas..."            | `BACKEND_DOMAIN`         | `contacts`           | `contacts/office.json`                | `address.street`     | Key normalized                         | `kontak/+page.ts`, `07-connect.ts`                      | Verified physical office address  |
| `contact.ts`        | `contactData`           | `address.city`                                        | `string`                | "Pekanbaru"                                                | `BACKEND_DOMAIN`         | `contacts`           | `contacts/office.json`                | `address.city`       | Direct copy                            | `kontak/+page.ts`                                       | Verified                          |
| `contact.ts`        | `contactData`           | `address.postalCode`                                  | `string`                | "28125"                                                    | `BACKEND_DOMAIN`         | `contacts`           | `contacts/office.json`                | `address.postalCode` | Direct copy                            | `kontak/+page.ts`, `07-connect.ts`                      | Verified postal code              |
| `contact.ts`        | `contactData`           | `address.directions`                                  | `string`                | "Berada di jalur utama Soekarno-Hatta..."                  | `BACKEND_DOMAIN`         | `contacts`           | `contacts/office.json`                | `address.directions` | Direct copy                            | `kontak/+page.ts`, `07-connect.ts`                      | Office landmark note              |
| `contact.ts`        | `contactData`           | `phone.label`                                         | `string`                | "(0761) 65735"                                             | `BACKEND_DOMAIN`         | `contacts`           | `contacts/office.json`                | `phone.display`      | Direct copy                            | `kontak/+page.ts`, `07-connect.ts`, `services.ts`       | Fixed landline                    |
| `contact.ts`        | `contactData`           | `phone.href`                                          | `string`                | "tel:+6276165735"                                          | `DERIVED`                | `contacts`           | `contacts/office.json`                | `phone.uri`          | Direct copy                            | `kontak/+page.ts`, `07-connect.ts`                      | Standard tel: URI scheme          |
| `contact.ts`        | `contactData`           | `whatsapp.label`                                      | `string`                | "0811-7512-748"                                            | `BACKEND_DOMAIN`         | `contacts`           | `contacts/office.json`                | `whatsapp.display`   | Direct copy                            | `kontak/+page.ts`, `07-connect.ts`, `03-services.ts`    | Official WAYAN hotline            |
| `contact.ts`        | `contactData`           | `whatsapp.href`                                       | `string`                | WhatsApp API deep link                                     | `DERIVED`                | `contacts`           | `contacts/office.json`                | `whatsapp.uri`       | Direct copy                            | `03-services.ts`, `services.ts`                         | API URI scheme                    |
| `contact.ts`        | `contactData`           | `email.label`                                         | `string`                | "upt_pekanbaru@postel.go.id"                               | `BACKEND_DOMAIN`         | `contacts`           | `contacts/office.json`                | `email.display`      | Direct copy                            | `kontak/+page.ts`, `07-connect.ts`                      | Verified domain postel.go.id      |
| `contact.ts`        | `contactData`           | `email.href`                                          | `string`                | "mailto:upt_pekanbaru@postel.go.id"                        | `DERIVED`                | `contacts`           | `contacts/office.json`                | `email.uri`          | Direct copy                            | `kontak/+page.ts`, `07-connect.ts`                      | mailto: URI scheme                |
| `contact.ts`        | `contactData`           | `serviceHours.*`                                      | `object`                | Days, time, note                                           | `BACKEND_DOMAIN`         | `contacts`           | `contacts/office.json`                | `serviceHours.*`     | Direct copy                            | `kontak/+page.ts`, `03-services.ts`, `07-connect.ts`    | Recorded in Verification Register |
| `contact.ts`        | `contactData`           | `map.latitude`                                        | `number`                | `0.4410711688313704`                                       | `BACKEND_DOMAIN`         | `contacts`           | `contacts/office.json`                | `location.latitude`  | Direct copy                            | `kontak/+page.ts`, `07-connect.ts`                      | Geographic coordinate             |
| `contact.ts`        | `contactData`           | `map.longitude`                                       | `number`                | `101.42136007621846`                                       | `BACKEND_DOMAIN`         | `contacts`           | `contacts/office.json`                | `location.longitude` | Direct copy                            | `kontak/+page.ts`, `07-connect.ts`                      | Geographic coordinate             |
| `contact.ts`        | `contactData`           | `map.googleMapsEmbedUrl`                              | `string`                | Google Maps iframe embed                                   | `DERIVED`                | `contacts`           | `contacts/office.json`                | `location.embedUrl`  | Direct copy                            | `kontak/+page.ts`, `07-connect.ts`                      | Embed URL                         |
| `contact.ts`        | `contactData`           | `socials.instagram`                                   | `object`                | @balmon_pekanbaru & URL                                    | `BACKEND_DOMAIN`         | `contacts`           | `contacts/office.json`                | `socials.instagram`  | Direct copy                            | `kontak/+page.ts`, `07-connect.ts`                      | Verified Instagram                |
| `services.ts`       | `officialServiceUrls`   | `*`                                                   | `object`                | 8 portal URLs                                              | `BACKEND_DOMAIN`         | `services`           | `services/portals.json`               | `items[].url`        | Normalized into portal list            | `services.ts`, `03-services.ts`                         | Sarpel Linktree baseline          |
| `services.ts`       | `officialServiceLinks`  | `*`                                                   | `array`                 | 8 official portal links                                    | `BACKEND_DOMAIN`         | `services`           | `services/portals.json`               | `items[]`            | Direct copy into JSON                  | `layanan/+page.svelte`, `layanan/+page.ts`              | 8 Sarpel links                    |
| `services.ts`       | `servicesData`          | `[0..3]`                                              | `array`                 | 4 Core services                                            | `BACKEND_DOMAIN`         | `services`           | `services/catalog.json`               | `items[]`            | Direct copy into JSON                  | `layanan/+page.ts`, `03-services.ts`                    | 4 existing catalog items          |
| `services.ts`       | `complaintData`         | `*`                                                   | `object`                | Harmful interference procedure                             | `BACKEND_DOMAIN`         | `services`           | `services/complaint.json`             | `*`                  | Direct copy into JSON                  | `layanan/pengaduan-gangguan/+page.ts`, `03-services.ts` | Procedure and channels            |
| `services.ts`       | `serviceFaqData`        | `[0..3]`                                              | `array`                 | 4 FAQs                                                     | `BACKEND_DOMAIN`         | `services`           | `services/faqs.json`                  | `items[]`            | Direct copy into JSON                  | `layanan/+page.ts`                                      | 4 FAQ questions                   |
| `public-info.ts`    | `publicDocumentsData`   | `[0..9]`                                              | `array`                 | 10 Documents                                               | `BACKEND_DOMAIN`         | `public_information` | `public_information/documents.json`   | `items[]`            | Direct copy into JSON                  | `informasi-publik/+page.ts`, `05-performance.ts`        | Document catalog                  |
| `public-info.ts`    | `ppidData`              | `*`                                                   | `object`                | PPID contact, rights, procedures                           | `BACKEND_DOMAIN`         | `public_information` | `public_information/ppid.json`        | `*`                  | Direct copy into JSON                  | `informasi-publik/ppid/+page.ts`, `05-performance.ts`   | Central PPID info                 |
| `publications.ts`   | `newsArticles`          | `[0..7]`                                              | `array`                 | 8 News articles                                            | `BACKEND_DOMAIN`         | `publications`       | `publications/articles.json`          | `items[]`            | Direct copy into JSON                  | `publikasi/+page.ts`, `06-updates.ts`                   | 8 published articles              |
| `publications.ts`   | `educationTopics`       | `[0..6]`                                              | `array`                 | 7 Educational topics                                       | `BACKEND_DOMAIN`         | `publications`       | `publications/education.json`         | `items[]`            | Direct copy into JSON                  | `edukasi/+page.ts`                                      | 7 topics                          |
| `publications.ts`   | `featuredSpectrumVideo` | `*`                                                   | `object`                | YouTube `j7YUD0ZfuRw`                                      | `BACKEND_DOMAIN`         | `publications`       | `publications/featured-video.json`    | `*`                  | Direct copy into JSON                  | `publications.ts`, `06-updates.ts`                      | YouTube video metadata            |
| `profile.ts`        | `profileData`           | `vision`, `missions`                                  | `string`, `string[]`    | Official vision and missions                               | `BACKEND_DOMAIN`         | `institution`        | `institution/profile.json`            | `vision`, `missions` | Direct copy into JSON                  | `profil/+page.ts`                                       | Asta Cita aligned                 |
| `profile.ts`        | `profileData`           | `functions`                                           | `OperationalFunction[]` | 9 Mandated functions                                       | `BACKEND_DOMAIN`         | `institution`        | `institution/functions.json`          | `items[]`            | Direct copy into JSON                  | `profil/+page.ts`                                       | PM Kominfo 1/2022                 |
| `profile.ts`        | `profileData`           | `legalBasis`                                          | `string[]`              | 6 Legal bases                                              | `BACKEND_DOMAIN`         | `institution`        | `institution/legal-bases.json`        | `items[]`            | Direct copy into JSON                  | `profil/+page.ts`                                       | Statutory regulations             |
| `profile.ts`        | `profileData`           | `organization`                                        | `object`                | Title, desc, 5 leaders                                     | `BACKEND_DOMAIN`         | `institution`        | `institution/organization.json`       | `*`                  | Direct copy into JSON                  | `profil/+page.ts`                                       | Flagged in Verification Register  |
| `04-coverage.ts`    | `coverage`              | `workRegion.districts`                                | `DistrictCoverage[]`    | 12 Riau districts                                          | `BACKEND_DOMAIN`         | `coverage`           | `coverage/districts.json`             | `items[]`            | Direct copy into JSON                  | `04-coverage.ts`                                        | LAKIP 2025 breakdown              |
| `04-coverage.ts`    | `coverage`              | `spectrumContext.items`                               | `SpectrumApplication[]` | 6 Sector applications                                      | `BACKEND_DOMAIN`         | `coverage`           | `coverage/spectrum-applications.json` | `items[]`            | Direct copy into JSON                  | `04-coverage.ts`                                        | Sector context                    |
| `04-coverage.ts`    | `coverage`              | `workRegion.statistics`                               | `array`                 | 10 Kab, 2 Kota, 100%, 89.936 kmÂ²                           | `BACKEND_DOMAIN`         | `coverage`           | `coverage/summary.json`               | `statistics`         | Direct copy into JSON                  | `04-coverage.ts`, `profile.ts`                          | Summary statistics                |
| `05-performance.ts` | `performance`           | `statistics.metrics`                                  | `array`                 | 784 ISR, 6.360 inspeksi, 100%, 3.92                        | `BACKEND_DOMAIN`         | `performance`        | `performance/metrics-2025.json`       | `metrics`            | Direct copy into JSON                  | `05-performance.ts`, `profile.ts`                       | LAKIP 2025 highlights             |
| `05-performance.ts` | `performance`           | `statistics.chart`                                    | `object`                | SLA SMFR 92% availability                                  | `BACKEND_DOMAIN`         | `performance`        | `performance/metrics-2025.json`       | `chart`              | Metadata to JSON, SVG to mapper/static | `05-performance.ts`                                     | Preserved in baseline             |
| `05-performance.ts` | `performance`           | `statistics.distribution`                             | `object`                | Output: SPP 175, UNAR 101, MOTS 97, Piutang 78             | `BACKEND_DOMAIN`         | `performance`        | `performance/distribution-2025.json`  | `*`                  | Direct copy into JSON                  | `05-performance.ts`                                     | LAKIP 2025 output                 |
| `01-intro.ts`       | `hero`                  | `eyebrow`, `title`, `description`, `action`, `slogan` | `object`                | Hero text & slogans                                        | `BACKEND_DOMAIN`         | `site_content`       | `site_content/hero.json`              | `*`                  | Direct copy into JSON                  | `01-intro.ts`                                           | Editorial intro                   |
| `01-intro.ts`       | `quickAccess`           | `[0..3]`                                              | `array`                 | 4 Quick access cards                                       | `BACKEND_DOMAIN`         | `site_content`       | `site_content/homepage.json`          | `quickAccess`        | Direct copy into JSON                  | `01-intro.ts`                                           | Homepage navigation               |
| `01-intro.ts`       | `homeMeta`              | `title`, `description`                                | `object`                | SEO metadata                                               | `FRONTEND_CONFIGURATION` | `site_content`       | `site_content/homepage.json`          | `meta`               | Direct copy into JSON                  | `01-intro.ts`, `+page.svelte`                           | Page metadata                     |

---

## 3. View-Model Mappers Strategy

To ensure zero breaking changes in Svelte components, each route view-model retains its exact TypeScript shape via dedicated mappers:

- `mapOfficeContactToLegacy(dto: OfficeContactDTO): ContactData`
- `mapServicesToLegacy(catalogDTO, portalsDTO, faqsDTO, complaintDTO)`
- `mapDocumentsToLegacy(documentsDTO, ppidDTO)`
- `mapPublicationsToLegacy(articlesDTO, educationDTO, videoDTO)`
- `mapInstitutionToLegacy(profileDTO, functionsDTO, orgDTO, legalDTO)`
- `mapCoverageToLegacy(districtsDTO, applicationsDTO, summaryDTO)`
- `mapPerformanceToLegacy(metricsDTO, distributionDTO)`
- `mapSiteContentToLegacy(heroDTO, homepageDTO, assets)`

This guarantees that `src/lib/content/*.ts` and `src/routes/(beranda)/data/*.ts` preserve 100% API and type compatibility for all components and load functions.
```
