import type { ImageMedia, LinkSource } from "$lib/content/media";
import complaintImage from "../assets/postel-complaint.webp";

export const services = {
  services: {
    heading: ["Mudah,", "Cepat,", "dan Transparan."],
    description:
      "Layanan masyarakat dalam pengelolaan spektrum frekuensi radio.",
    action: {
      label: "Lihat Semua Layanan",
      target: { type: "internal", href: "/layanan" } as LinkSource,
    },
    measurement: {
      eyebrow: "Layanan",
      title: "Permohonan Pengukuran",
      target: { type: "internal", href: "/layanan/pengukuran" } as LinkSource,

      image: {
        source: {
          type: "url",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqBs4n5AfFyZPB64QSLrWLeztjTR1SHdrNSYeag8-AlUe_mF8yPrLnBu4&s=10",
        },
        alt: "Peralatan teknis untuk pengukuran dan monitoring",
      } as ImageMedia,

      ratio: "5 : 2",
    },
    items: [
      {
        label: "Sertifikasi Perangkat",
        description: "Informasi sertifikasi perangkat.",
        target: {
          type: "internal",
          href: "/layanan/sertifikasi",
        } as LinkSource,
        icon: "radio",

        image: {
          source: {
            type: "url",
            src: "https://radiokomunikasi.com/wp-content/uploads/2025/12/Jenis-Jenis-HT-Digital.webp",
          },
          alt: "Perangkat elektronik dan komunikasi radio",
        } as ImageMedia,

        ratio: "4 : 3",
      },
      {
        label: "Konsultasi Spektrum",
        description: "Konsultasi penggunaan spektrum.",
        target: { type: "internal", href: "/layanan/konsultasi" } as LinkSource,
        icon: "message-circle",

        image: {
          source: {
            type: "url",
            src: "https://balmonaceh.id/my_content/uploads/2025/08/WhatsApp-Image-2025-08-11-at-10.16.18_11549928-768x432.jpg",
          },
          alt: "Diskusi dan konsultasi teknis",
        } as ImageMedia,

        ratio: "4 : 3",
      },
      {
        label: "Informasi Perizinan",
        description: "Panduan dan informasi perizinan.",
        target: { type: "internal", href: "/layanan/perizinan" } as LinkSource,
        icon: "file-text",

        image: {
          source: {
            type: "url",
            src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6Hx12jd4pLBEXwkRgt4cuQ4dwADa7C0Xi92SE9XkSwqCgvehCFJssAZIM&s=10",
          },
          alt: "Dokumen dan administrasi layanan",
        } as ImageMedia,

        ratio: "4 : 3",
      },
    ],
  },
  complaint: {
    label: "Pengaduan Gangguan Frekuensi",
    ariaLabel: "Pengaduan Gangguan Frekuensi",
    eyebrow: "Layanan prioritas",
    target: {
      type: "internal",
      href: "/layanan/pengaduan-gangguan",
    } as LinkSource,

    image: {
      source: {
        type: "file",
        src: complaintImage,
      },
      alt: "Infrastruktur radio dan komunikasi",
      width: 943,
      height: 570,
    } as ImageMedia,

    ratio: "5 : 2",
    icon: "headphones",
  },
} as const;

export type ServicesData = typeof services;
