import type { ImageMedia, VideoMedia, LinkSource } from "$lib/content/media";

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
        href: "/profil/struktur-organisasi",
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
            type: "url",
            src: "https://www.postel.go.id/uploads/pages/20180725234015-pelatihan-smfr.jpg",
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
            type: "url",
            src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEeegqHTpmgco2EGfS6EM4Hw7BowR1URuZYAj2WrU8dw6NC7UZM5P5ZUU&s=10",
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
            type: "url",
            src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnaHFvP79tl_TtIAApBRV_t49bPipDJdPB_lEAO92X2s07dk42f0INIZU&s=10",
          },
          alt: "Kegiatan teknologi dan komunikasi",
        } as ImageMedia,
      },
    ],
  },
} as const;

export type UpdatesData = typeof updates;
