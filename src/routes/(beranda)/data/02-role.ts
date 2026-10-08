import type { ImageMedia, LinkSource } from '$lib/content/media';

import fungsiImage from '../sections/02-role/asset/MainVisual1.webp';
import radioTvImage from '../sections/02-role/asset/Radio & TV.webp';
import selulerImage from '../sections/02-role/asset/Seluler & BTS.webp';
import microwaveImage from '../sections/02-role/asset/Microwave Link.webp';
import satelitImage from '../sections/02-role/asset/Satelit.webp';
import iotRadioImage from '../sections/02-role/asset/IoT & Radio.webp';

type RoleImage = ImageMedia & { width?: number; height?: number };

const internal = (href: string): LinkSource => ({ type: 'internal', href });

export type RoleData = {
    dataSource: {
        documentName: string;
        publisher: string;
        url: string;
        year: number;
    };
    about: {
        eyebrow: string;
        title: { first: string; second: string };
        description: string;
        territoryMetrics: readonly { value: string; label: string }[];
        action: { label: string; target: LinkSource };
    };
    functions: {
        image: RoleImage | null;
        imageRatio: string;
        caption: string;
        eyebrow: string;
        rangeLabel: string;
        items: readonly {
            title: string;
            description: string;
            metric: string;
            icon: string;
        }[];
    };
    monitoredObjects: readonly {
        label: string;
        subservice: string;
        frequencyBand: string;
        ratio: string;
        image: RoleImage | null;
    }[];
    quote: {
        eyebrow: string;
        text: string;
        accent: string;
        source: string;
    };
};

export const role = {
    dataSource: {
        documentName: 'Laporan Kinerja Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru Tahun 2025',
        publisher: 'Direktorat Jenderal Infrastruktur Digital, Kementerian Komunikasi dan Digital RI',
        url: 'https://postel.go.id/publikasi-lakip-balai-monitor-kelas-i-pekanbaru-84',
        year: 2025
    },

    about: {
        eyebrow: 'Tentang Balmon Pekanbaru',
        title: {
            first: 'Menjaga Spektrum,',
            second: 'Menghubungkan Riau.'
        },
        description:
            'Unit Pelaksana Teknis (UPT) di bawah Direktorat Jenderal Infrastruktur Digital (Komdigi) yang bertugas mengawasi dan mengendalikan pemanfaatan spektrum frekuensi radio di Provinsi Riau, mengamankan frekuensi maritim Selat Malaka, serta menjaga kedaulatan komunikasi di wilayah perbatasan Indonesia–Malaysia.',
        territoryMetrics: [
            { value: '12', label: 'Kabupaten/Kota Termonitor' },
            { value: '89.935 km²', label: 'Luas Wilayah Kerja' },
            { value: '9 Unit', label: 'Infrastruktur SMFR Terpasang' }
        ],
		action: {
			label: 'Pelajari Profil Lembaga',
			target: internal('/profil#tentang')
		}
    },

    functions: {
        image: {
            source: {
                type: 'file',
                src: fungsiImage
            },
            alt: 'Pengawasan dan Pengendalian Spektrum Frekuensi Radio di Provinsi Riau'
        },
        imageRatio: '4 : 3',
        caption: 'Pengawasan Spektrum BerAKHLAK · Bebas Gangguan Merugikan',
        eyebrow: '4 Pilar Mandat Utama',
        rangeLabel: '01—04',
        items: [
            {
                title: 'Monitoring Spektrum',
                description: 'Pemantauan okupansi 15 subservice pita frekuensi radio menggunakan stasiun tetap, transportable, dan mobile DF.',
                metric: '784 ISR Teridentifikasi',
                icon: 'activity'
            },
            {
                title: 'Inspeksi Stasiun Radio',
                description: 'Pemeriksaan kepatuhan teknis Microwave Link metode Remote Site, Open Shelter, dan audit pemancar siaran.',
                metric: '6.360 ISR & Stasiun Terukur',
                icon: 'ruler'
            },
            {
                title: 'Operasi Penertiban',
                description: 'Penindakan frekuensi tanpa izin (ilegal), peredaran jammer/repeater liar, serta pengenaan denda administratif.',
                metric: '32 Stasiun Ditertibkan (100% Lunas)',
                icon: 'shield-check'
            },
            {
                title: 'Penanganan Gangguan',
                description: 'Lokalisir dan eliminasi harmful interference dengan SLA respons 1x24 jam untuk dinas keselamatan penerbangan dan pelayaran.',
                metric: '100% Aduan Selesai (Nihil Insiden)',
                icon: 'crosshair'
            }
        ]
    },

    monitoredObjects: [
        {
            label: 'Radio FM & TV Digital',
            subservice: 'Dinas Penyiaran Terestrial',
            frequencyBand: '87–108 MHz & 478–806 MHz',
            ratio: '4 : 3',
            image: {
                source: {
                    type: 'file',
                    src: radioTvImage
                },
                alt: 'Pengukuran karakteristik teknis 53 stasiun Radio FM dan 10 TV Digital di Riau'
            }
        },
        {
            label: 'Jaringan Bergerak Seluler',
            subservice: 'IMT & Pengukuran Kualitas (QoS)',
            frequencyBand: '806–960 MHz, 1.8–2.3 GHz',
            ratio: '16 : 9',
            image: {
                source: {
                    type: 'file',
                    src: selulerImage
                },
                alt: 'Audit drive test dan static test kualitas jaringan seluler di 12 Kab/Kota'
            }
        },
        {
            label: 'Microwave Link',
            subservice: 'Dinas Tetap (Program PrimaAksi)',
            frequencyBand: 'Pita Transmisi Point-to-Point',
            ratio: '16 : 9',
            image: {
                source: {
                    type: 'file',
                    src: microwaveImage
                },
                alt: 'Validasi kesesuaian koordinat 2.534 site Microwave Link dengan MDRS'
            }
        },
        {
            label: 'Keselamatan Maritim & Penerbangan',
            subservice: 'Maritim VHF/HF & Aeronautical VHF',
            frequencyBand: '108–137 MHz & 156–174 MHz',
            ratio: '21 : 9',
            image: {
                source: {
                    type: 'file',
                    src: satelitImage
                },
                alt: 'Pengawasan frekuensi maritim Selat Malaka, program MOTS, dan komunikasi bandara'
            }
        },
        {
            label: 'Komunikasi Radio & Perangkat Digital',
            subservice: 'Dinas Bergerak Darat & Standardisasi APT',
            frequencyBand: '137–174 MHz & 430–470 MHz',
            ratio: '4 : 5',
            image: {
                source: {
                    type: 'file',
                    src: iotRadioImage
                },
                alt: 'Pengawasan radio instansi, sertifikasi perangkat, dan penertiban repeater liar'
            }
        }
    ],

    quote: {
        eyebrow: 'Mandat Transformasi Digital',
        text: 'Mewujudkan konektivitas digital yang merata, aman, dan bebas interferensi,',
        accent: 'Mendukung kedaulatan infrastruktur digital di Provinsi Riau.',
        source: 'Renstra Kementerian Komunikasi dan Digital 2025–2029'
    }
} as const satisfies RoleData;