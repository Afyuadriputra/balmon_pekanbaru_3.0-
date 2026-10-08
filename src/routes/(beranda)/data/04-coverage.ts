import type { ImageMedia, LinkSource } from "$lib/content/media";
import mapImage from "../assets/Peta Infografis Provinsi Riau.webp";

const internal = (href: string): LinkSource => ({ type: "internal", href });

export type DistrictCoverage = {
  name: string;
  type: "Kabupaten" | "Kota";
  areaKm2: number;
  population: number;
  totalIsr: number;
  monitoredIsr: number;
};

export type SpectrumApplication = {
  id: string;
  label: string;
  serviceCategory: string;
  frequencyBand: string;
  userSector: string;
  criticality: "Tinggi" | "Kritis" | "Standar";
  description: string;
  image: ImageMedia;
};

export type CoverageData = {
  dataSource: {
    documentName: string;
    publisher: string;
    url: string;
    year: number;
  };
  workRegion: {
    eyebrow: string;
    heading: {
      first: string;
      second: string;
    };
    description: string;
    borderlandNotice: string;
    action: {
      label: string;
      target: LinkSource;
    };
    map: {
      image: ImageMedia;
      ratio: string;
      aspectDecimal: string;
      dimensions: {
        width: number;
        height: number;
      };
      regionLabel: string;
    };
    statistics: readonly {
      value: string;
      label: string;
      description: string;
    }[];
    districts: readonly DistrictCoverage[];
  };
  spectrumContext: {
    eyebrow: string;
    title: string;
    summary: string;
    target: LinkSource;
    ratio: string;
    items: readonly SpectrumApplication[];
  };
};

export const coverage: CoverageData = {
  dataSource: {
    documentName:
      "Laporan Kinerja Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru Tahun 2025",
    publisher:
      "Direktorat Jenderal Infrastruktur Digital, Kementerian Komunikasi dan Digital RI",
    url: "https://postel.go.id/publikasi-lakip-balai-monitor-kelas-i-pekanbaru-84",
    year: 2025,
  },

  workRegion: {
    eyebrow: "Wilayah Kerja Operasional",

    heading: {
      first: "Provinsi Riau",
      second: "dan Perbatasan Negara.",
    },

    description:
      "Pengawasan dan pengendalian penggunaan spektrum frekuensi radio di 12 Kabupaten/Kota Provinsi Riau, mengamankan jalur pelayaran internasional Selat Malaka, serta menjaga kedaulatan frekuensi perbatasan Indonesia–Malaysia.",

    borderlandNotice:
      "Wilayah perbatasan prioritas: Dumai, Bengkalis, dan Rokan Hilir berhadapan langsung dengan negara tetangga.",

    action: {
      label: "Eksplorasi Wilayah Pengawasan",
      target: internal("/#work-region"),
    },

    map: {
      image: {
        source: {
          type: "file",
          src: mapImage,
        },
        alt: "Peta infografis wilayah kerja pengawasan Balmon Pekanbaru di Provinsi Riau",
      },
      ratio: "12:5",
      aspectDecimal: "2.4:1",
      dimensions: {
        width: 1942,
        height: 809,
      },
      regionLabel: "Provinsi Riau (10 Kabupaten, 2 Kota)",
    },

    statistics: [
      {
        value: "10",
        label: "Kabupaten",
        description: "Wilayah administratif kabupaten daratan dan pesisir",
      },
      {
        value: "2",
        label: "Kota",
        description: "Pusat aktivitas Kota Pekanbaru dan Kota Dumai",
      },
      {
        value: "100%",
        label: "Capaian Monitoring",
        description: "12 Kabupaten/Kota termonitor penuh (Target 80%)",
      },
      {
        value: "89.936 km²",
        label: "Luas Wilayah Kerja",
        description: "Meliputi 144 pulau dan pesisir Selat Malaka",
      },
    ],

    districts: [
      {
        name: "Kota Pekanbaru",
        type: "Kota",
        areaKm2: 632.26,
        population: 1036560,
        totalIsr: 193,
        monitoredIsr: 191,
      },
      {
        name: "Kota Dumai",
        type: "Kota",
        areaKm2: 2065.59,
        population: 349389,
        totalIsr: 134,
        monitoredIsr: 128,
      },
      {
        name: "Kab. Pelalawan",
        type: "Kabupaten",
        areaKm2: 13408.72,
        population: 434590,
        totalIsr: 145,
        monitoredIsr: 91,
      },
      {
        name: "Kab. Bengkalis",
        type: "Kabupaten",
        areaKm2: 8612.56,
        population: 591800,
        totalIsr: 117,
        monitoredIsr: 66,
      },
      {
        name: "Kab. Siak",
        type: "Kabupaten",
        areaKm2: 8556.09,
        population: 495760,
        totalIsr: 78,
        monitoredIsr: 70,
      },
      {
        name: "Kab. Rokan Hilir",
        type: "Kabupaten",
        areaKm2: 9068.63,
        population: 688073,
        totalIsr: 70,
        monitoredIsr: 55,
      },
      {
        name: "Kab. Kampar",
        type: "Kabupaten",
        areaKm2: 11289.28,
        population: 908390,
        totalIsr: 55,
        monitoredIsr: 54,
      },
      {
        name: "Kab. Indragiri Hilir",
        type: "Kabupaten",
        areaKm2: 13136.14,
        population: 692190,
        totalIsr: 46,
        monitoredIsr: 32,
      },
      {
        name: "Kab. Indragiri Hulu",
        type: "Kabupaten",
        areaKm2: 8198.21,
        population: 487039,
        totalIsr: 40,
        monitoredIsr: 25,
      },
      {
        name: "Kab. Rokan Hulu",
        type: "Kabupaten",
        areaKm2: 7588.13,
        population: 586994,
        totalIsr: 33,
        monitoredIsr: 33,
      },
      {
        name: "Kab. Kuantan Singingi",
        type: "Kabupaten",
        areaKm2: 7656.03,
        population: 365989,
        totalIsr: 32,
        monitoredIsr: 25,
      },
      {
        name: "Kab. Kepulauan Meranti",
        type: "Kabupaten",
        areaKm2: 3144.18,
        population: 212000,
        totalIsr: 15,
        monitoredIsr: 14,
      },
    ],
  },

  spectrumContext: {
    eyebrow: "Pemanfaatan Spektrum Frekuensi",
    title: "Frekuensi Radio dalam Kehidupan Publik",
    summary:
      "Spektrum frekuensi radio merupakan sumber daya alam terbatas yang menjadi urat nadi konektivitas seluler, penerbangan, kelautan, dan penyiaran di Provinsi Riau.",
    target: internal("/profil#tugas-fungsi"),
    ratio: "16 : 9",

    items: [
      {
        id: "aeronautical",
        label: "Keselamatan Penerbangan",
        serviceCategory: "Dinas Penerbangan VHF",
        frequencyBand: "108 – 137 MHz",
        userSector: "AirNav Indonesia & Bandara SSK II Pekanbaru",
        criticality: "Kritis",
        description:
          "Komunikasi navigasi udara dan pemandu lalu lintas pesawat udara yang wajib bebas dari interferensi pancaran ilegal.",
        image: {
          source: {
            type: "url",
            src: "https://thumb.viva.co.id/media/frontend/thumbs3/2020/01/26/5e2d7f4c8567b-gedung-jakarta-air-traffic-service-center-jatsc-airnav-bandara-soetta_1265_711.jpg",
          },
          alt: "Pemandu lalu lintas penerbangan udara",
        },
      },
      {
        id: "maritime",
        label: "Komunikasi Pelayaran & Nelayan",
        serviceCategory: "Dinas Maritim VHF/HF & IKRAN",
        frequencyBand: "156 – 174 MHz & HF Nelayan",
        userSector: "Kapal Niaga, Penjaga Pantai, Nelayan Selat Malaka",
        criticality: "Kritis",
        description:
          "Jalur komunikasi keselamatan kapal di perairan internasional Selat Malaka, didukung perizinan radio nelayan terpadu (MOTS/IKRAN).",
        image: {
          source: {
            type: "url",
            src: "https://gmdsstesters.com/images/radio-survey/marine_radios_1.png",
          },
          alt: "Peralatan komunikasi radio maritim kapal",
        },
      },
      {
        id: "cellular",
        label: "Jaringan Bergerak Seluler",
        serviceCategory: "IMT & Broadband Data",
        frequencyBand: "800, 900, 1800, 2100, 2300 MHz",
        userSector: "Telkomsel, Indosat Ooredoo Hutchison, XL Axiata",
        criticality: "Tinggi",
        description:
          "Tulang punggung akses data internet broadband masyarakat yang dipantau melalui pengujian kualitas layanan drive test di 12 Kabupaten/Kota.",
        image: {
          source: {
            type: "url",
            src: "https://dct.co.id/wp-content/uploads/2023/10/9.-Infrastruktur-Telco-Tower-Tips-Manfaat-Cara-Kerja-dan-Pengaplikasiannya-DCT-1.webp",
          },
          alt: "Infrastruktur menara telekomunikasi seluler",
        },
      },
      {
        id: "broadcasting",
        label: "Penyiaran Radio FM & TV Digital",
        serviceCategory: "Dinas Siaran Terestrial",
        frequencyBand: "87 – 108 MHz & 478 – 806 MHz",
        userSector: "53 Lembaga Penyiaran Radio & 10 TV Digital Riau",
        criticality: "Standar",
        description:
          "Diseminasi informasi publik dan hiburan terestrial yang diukur daya pancar, lebar pita, serta harmonisa frekuensinya.",
        image: {
          source: {
            type: "url",
            src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/TVRI_Kalimantan_Timur.jpg/250px-TVRI_Kalimantan_Timur.jpg",
          },
          alt: "Pemancar siaran televisi dan radio",
        },
      },
      {
        id: "public-protection",
        label: "Layanan Darurat & Kebencanaan",
        serviceCategory: "Komrad Instansi Pemerintah & Telsus",
        frequencyBand: "137 – 174 MHz & 300 – 470 MHz",
        userSector: "BPBD Riau, Basarnas, Kepolisian, Komunitas Radio",
        criticality: "Tinggi",
        description:
          "Frekuensi tanggap darurat bencana alam, kebakaran hutan dan lahan, serta koordinasi teknis kepolisian daerah.",
        image: {
          source: {
            type: "url",
            src: "https://disasterchannel.co/wp-content/uploads/2024/09/HT2.jpg",
          },
          alt: "Perangkat radio komunikasi darurat kebencanaan",
        },
      },
      {
        id: "fixed-transport",
        label: "Transmisi Backbone Microwave",
        serviceCategory: "Dinas Tetap Point-to-Point",
        frequencyBand: "Pita Gelombang Mikro GHz",
        userSector: "Penyelenggara Jaringan Telekomunikasi & ISP",
        criticality: "Standar",
        description:
          "Jalur transmisi data antar-menara telekomunikasi yang divalidasi koordinatnya melalui Program PrimaAksi.",
        image: {
          source: {
            type: "url",
            src: "https://static.wixstatic.com/media/2d350d_0add8c97d2914bd29dd11a9403645541~mv2.jpeg/v1/fill/w_568,h_344,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/2d350d_0add8c97d2914bd29dd11a9403645541~mv2.jpeg",
          },
          alt: "Antena microwave link pada menara komunikasi",
        },
      },
    ],
  },
} as const;

