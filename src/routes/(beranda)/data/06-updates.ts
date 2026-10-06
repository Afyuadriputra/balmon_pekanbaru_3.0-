import type { ImageMedia, VideoMedia, LinkSource } from "$lib/content/media";

import pisahSambutImage from '../sections/06-updates/asset/pisah sambut.webp';
import postelImage from '../sections/06-updates/asset/postel.webp';
import seminarImage from '../sections/06-updates/asset/seminar.webp';

export const updates = {
  organization: {
    eyebrow: "Organisasi & Berita",

    title: {
      first: "Tim di Balik",
      second: "Layanan Publik.",
    },

    description:
      "Didukung oleh SDM profesional dan berkomitmen dalam pelayanan kepada masyarakat.",

    action: {
      label: "Lihat Struktur Organisasi",
      target: {
        type: "internal",
        href: "/profil#struktur-organisasi",
      } as LinkSource,
    },
  },

  news: {
    video: {
      id: "ubywHcc_v7g",
      eyebrow: "Video Profil",
      title: "Bersama menjaga spektrum untuk Indonesia.",
      ariaLabel: "Putar video profil Balmon Pekanbaru",
      source: {
        type: "youtube",
        url: "https://www.youtube.com/watch?v=ubywHcc_v7g",
        embedUrl: "https://www.youtube-nocookie.com/embed/ubywHcc_v7g?rel=0",
        thumbnail: {
          source: {
            type: "url",
            src: "https://i.ytimg.com/vi/ubywHcc_v7g/hqdefault.jpg",
          },
          alt: "",
        },
      },
    } as VideoMedia & { id: string; eyebrow: string },

    eyebrow: "Informasi Terbaru",
    title: "Berita Terkini",

    allNews: {
      label: "Lihat Semua Berita",
      target: { type: "internal", href: "/publikasi/berita" } as LinkSource,
    },

    items: [
      {
        date: "12 Nov 2026",
        title: "Pengukuran Frekuensi Radio di Kota Dumai",
        ratio: "16 : 6",
        target: { type: "internal", href: "/publikasi/berita" } as LinkSource,

        image: {
          source: {
            type: "file",
            src: postelImage,
          },
          alt: "Kegiatan teknis pengukuran komunikasi radio",
        } as ImageMedia,
      },
      {
        date: "5 Nov 2026",
        title: "Sosialisasi Penggunaan Spektrum di Pelalawan",
        ratio: "16 : 6",
        target: { type: "internal", href: "/publikasi/berita" } as LinkSource,

        image: {
          source: {
            type: "file",
            src: seminarImage,
          },
          alt: "Kegiatan sosialisasi dan pertemuan teknologi",
        } as ImageMedia,
      },
      {
        date: "20 Okt 2026",
        title: "Balmon Pekanbaru Dukung Event Nasional di Riau",
        ratio: "16 : 6",
        target: { type: "internal", href: "/publikasi/berita" } as LinkSource,

        image: {
          source: {
            type: "file",
            src: pisahSambutImage,
          },
          alt: "pisah sambut",
        } as ImageMedia,
      },
    ],
  },
} as const;

export type UpdatesData = typeof updates;
