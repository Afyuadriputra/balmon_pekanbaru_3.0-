import type { ImageMedia, LinkSource } from "$lib/content/media";

export const role = {
  about: {
    eyebrow: "Tentang Balmon",
    title: {
      first: "Mengawasi Spektrum,",
      second: "Mendukung Indonesia.",
    },
    description:
      "Balmon Pekanbaru menjaga keteraturan penggunaan spektrum frekuensi radio melalui pengawasan, pemantauan, pengukuran, dan pengendalian di wilayah Riau.",
    action: {
      label: "Profil Lengkap",
      target: { type: "internal", href: "/profil/tentang" } as LinkSource,
    },
  },
  functions: {
    image: {
      source: {
        type: "url",
        src: "https://postel.go.id/uploads/pages/20201104095050-Balmon_Banjarmasin.jpg",
      },
      alt: "Infrastruktur komunikasi dan pemantauan frekuensi radio",
    } as ImageMedia,
    imageRatio: "Rasio 4 : 3",
    caption: "Profesional · Integritas · Pelayanan",
    eyebrow: "Tugas Pokok",
    rangeLabel: "01—04",

    items: [
      { title: "Pengawasan", icon: "shield-check" },
      { title: "Pemantauan", icon: "activity" },
      { title: "Pengukuran", icon: "ruler" },
      { title: "Pengendalian", icon: "crosshair" },
    ],
  },
  monitoredObjects: [
    {
      label: "Stasiun Radio & TV",
      ratio: "16 : 9",
      image: {
        source: {
          type: "url",
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSm27tM5T1xKZQ962DOcU9F9QZZe6UcYS519PpLUBFK6g&s=10",
        },
        alt: "Menara penyiaran radio dan televisi",
      } as ImageMedia,
    },
    {
      label: "Seluler & BTS",
      ratio: "16 : 9",
      image: {
        source: {
          type: "url",
          src: "https://rricoid-assets.obs.ap-southeast-4.myhuaweicloud.com/berita/Entikong/o/1746364617321-Tower/d807ah4sli4ef3z.avif",
        },
        alt: "Menara telekomunikasi seluler",
      } as ImageMedia,
    },
    {
      label: "Link Microwave",
      ratio: "16 : 9",
      image: {
        source: {
          type: "url",
          src: "https://images.pexels.com/photos/18379732/pexels-photo-18379732/free-photo-of-teknologi-tiang-kapal-komunikasi-telekomunikasi.jpeg",
        },
        alt: "Antena komunikasi pada menara telekomunikasi",
      } as ImageMedia,
    },
    {
      label: "Satelit",
      ratio: "16 : 9",
      image: {
        source: {
          type: "url",
          src: "https://asset.kompas.com/crops/GTLoW4k5TG7dkLACfKS48FGNkBM=/7x0:971x643/1200x800/data/photo/2020/10/08/5f7ecf64a28ef.jpg",
        },
        alt: "Satelit komunikasi",
      } as ImageMedia,
    },
    {
      label: "Perangkat IoT & Radio Lainnya",
      ratio: "16 : 9",
      image: {
        source: {
          type: "url",
          src: "https://i0.wp.com/bisaioti.com/wp-content/uploads/2025/06/PERANGKAT-KERAS-IOT.jpg?resize=611%2C470&ssl=1",
        },
        alt: "Perangkat teknologi dan Internet of Things",
      } as ImageMedia,
    },
  ],


  quote: {
	eyebrow: 'Spektrum untuk Negeri',
	text: 'Spektrum yang tertib menjadi fondasi komunikasi yang andal.',
	accent: 'Menghubungkan Riau, mendukung Indonesia.'
},

} as const;

export type RoleData = typeof role;
