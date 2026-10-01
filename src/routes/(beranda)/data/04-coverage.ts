import type { ImageMedia, LinkSource } from "$lib/content/media";
import mapImage from '../assets/Peta Infografis Provinsi Riau.webp';

export const coverage = {
  workRegion: {
    eyebrow: "Wilayah Kerja",

    heading: {
      first: "Provinsi Riau",
      second: "dan Sekitarnya.",
    },

    description:
      "Pemantauan spektrum dilakukan di seluruh wilayah Riau untuk memastikan komunikasi tetap tertib dan andal.",

    action: {
      label: "Lihat Peta Interaktif",
      target: { type: "internal", href: "/profil/wilayah-kerja" } as LinkSource,
    },

map: {
    image: {
      source: {
        type: "url",
        src: mapImage, // Vite akan meresolve ini menjadi URL aset yang valid saat dev & build
      },
      alt: "Peta infografis wilayah kerja Provinsi Riau",
    } as ImageMedia,

    // Sesuaikan rasio & rekomendasi resolusi asli gambar
    ratio: "12:5",
    aspectDecimal: "2.4:1",
    dimensions: {
      width: 1920,
      height: 800,
    },
    regionLabel: "Provinsi Riau",
  },

    statistics: [
      {
        value: "9",
        label: "Kabupaten",
      },
      {
        value: "2",
        label: "Kota",
      },
      {
        value: "12",
        label: "Titik Monitor",
      },
    ],
  },

  spectrumContext: {
    eyebrow: "Spectrum Context",
    title: "Spektrum dalam kehidupan sehari-hari.",
    summary: "Satu spektrum, banyak aktivitas.",
    target: { type: "internal", href: "/profil/tugas-fungsi" } as LinkSource,

    image: {
      source: {
        type: "url",
        src: "https://img.magnific.com/vektor-premium/templat-peta-provinsi-riau-untuk-aset-vektor_502996-70.jpg",
      },
      alt: "Infrastruktur telekomunikasi di kawasan perkotaan",
    } as ImageMedia,

    ratio: "16 : 9",

    items: [
      {
        label: "Komunikasi Seluler",
        image: {
          source: {
            type: "url",
            src: "https://dct.co.id/wp-content/uploads/2023/10/9.-Infrastruktur-Telco-Tower-Tips-Manfaat-Cara-Kerja-dan-Pengaplikasiannya-DCT-1.webp",
          },
          alt: "Menara komunikasi seluler dan jaringan telekomunikasi",
        } as ImageMedia,
      },
      {
        label: "Penyiaran Radio & TV",
        image: {
          source: {
            type: "url",
            src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/TVRI_Kalimantan_Timur.jpg/250px-TVRI_Kalimantan_Timur.jpg?utm_source=id.wikipedia.org&utm_campaign=parser&utm_content=thumbnail",
          },
          alt: "Menara penyiaran radio dan televisi",
        } as ImageMedia,
      },
      {
        label: "Transportasi",
        image: {
          source: {
            type: "url",
            src: "https://static.wixstatic.com/media/2d350d_0add8c97d2914bd29dd11a9403645541~mv2.jpeg/v1/fill/w_568,h_344,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/2d350d_0add8c97d2914bd29dd11a9403645541~mv2.jpeg",
          },
          alt: "Sistem komunikasi dalam sektor transportasi",
        } as ImageMedia,
      },
      {
        label: "Maritim",
        image: {
          source: {
            type: "url",
            src: "https://gmdsstesters.com/images/radio-survey/marine_radios_1.png",
          },
          alt: "Komunikasi radio pada sektor maritim",
        } as ImageMedia,
      },
      {
        label: "Penerbangan",
        image: {
          source: {
            type: "url",
            src: "https://thumb.viva.co.id/media/frontend/thumbs3/2020/01/26/5e2d7f4c8567b-gedung-jakarta-air-traffic-service-center-jatsc-airnav-bandara-soetta_1265_711.jpg",
          },
          alt: "Komunikasi radio pada sektor penerbangan",
        } as ImageMedia,
      },
      {
        label: "Layanan Darurat",
        image: {
          source: {
            type: "url",
            src: "https://disasterchannel.co/wp-content/uploads/2024/09/HT2.jpg",
          },
          alt: "Komunikasi radio untuk layanan darurat",
        } as ImageMedia,
      },
    ],
  },
} as const;

export type CoverageData = typeof coverage;
