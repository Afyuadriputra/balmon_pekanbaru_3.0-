import type { LinkSource } from "$lib/content/media";

export const connect = {
  education: {
    eyebrow: "Edukasi & Hubungi Kami",
    title: { first: "Belajar, Bertanya,", second: "Berkontribusi." },
    description:
      "Akses materi edukasi, ajukan pertanyaan, atau hubungi kami untuk informasi lebih lanjut.",
    action: {
      label: "Lihat Materi Edukasi",
      target: { type: "internal", href: "/edukasi" } as LinkSource,
    },
  },
  contact: {
    coordinates: {
      latitude: 0.4410711688313704,
      longitude: 101.42136007621846,
    },
    googleMapsTarget: {
      type: "external",
      href: "https://www.google.com/maps/search/?api=1&query=0.4410711688313704,101.42136007621846",
    } as LinkSource,
    googleMapsEmbedUrl:
      "https://www.google.com/maps?q=0.4410711688313704,101.42136007621846&z=17&hl=id&output=embed",
    mapTitle: "Lokasi Balmon Pekanbaru di Google Maps",
    mapAction: "Muat peta interaktif",
    mapBadge: "Balmon Pekanbaru",
    openMapLabel: "Buka Google Maps",
    address: {
      eyebrow: "Alamat Kantor",
      text: "Jl. Soekarno - Hatta No. 244, Arengka Atas, Pekanbaru, Riau 28125",
      directions: "Petunjuk Lokasi",
      ariaLabel: "Buka lokasi Balmon Pekanbaru di Google Maps",
    },
    actions: [
      {
        label: "Edukasi Spektrum",
        description: "Materi, video, dan pembelajaran",
        target: { type: "internal", href: "/edukasi" } as LinkSource,
        icon: "book-open",
        tone: "blue",
      },
      {
        label: "FAQ",
        description: "Pertanyaan yang sering ditanyakan",
        target: { type: "internal", href: "/layanan/faq" } as LinkSource,
        icon: "circle-help",
        tone: "blue",
      },
      {
        label: "Kontak Kami",
        description: "Pertanyaan atau konsultasi",
        target: { type: "internal", href: "/kontak" } as LinkSource,
        icon: "message-circle",
        tone: "blue",
      },
      {
        label: "Pengaduan",
        description: "Laporkan gangguan frekuensi",
        target: {
          type: "internal",
          href: "/layanan/pengaduan-gangguan",
        } as LinkSource,
        icon: "triangle-alert",
        tone: "danger",
      },
    ],
    contactHeading: "Hubungi Kami",
    phone: { href: "tel:+6276165735", label: "(0761) 65735" },
    email: {
      href: "mailto:upt_pekanbaru@postel.go.id",
      label: "upt_pekanbaru@postel.go.id",
    },
    instagram: {
      target: {
        type: "external",
        href: "https://www.instagram.com/balmon_pekanbaru/",
      } as LinkSource,
      label: "@balmon_pekanbaru",
    },
    hours: { days: "Senin – Jumat", time: "08.00 – 16.00 WIB" },
  },
  finalCTA: {
    brand: "Balmon Pekanbaru",
    title: "Spektrum tertib, komunikasi lebih andal.",
    action: {
      label: "Jelajahi Layanan",
      target: { type: "internal", href: "/layanan" } as LinkSource,
    },
  },
} as const;

export type ConnectData = typeof connect;
