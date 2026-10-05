import type { ImageMedia, LinkSource } from '$lib/content/media';

import fungsiImage from '../sections/02-role/asset/MainVisual.webp';
import radioTvImage from '../sections/02-role/asset/Radio & TV.webp';
import selulerImage from '../sections/02-role/asset/Seluler & BTS.webp';
import microwaveImage from '../sections/02-role/asset/Microwave Link.webp';
import satelitImage from '../sections/02-role/asset/Satelit.webp';
import iotRadioImage from '../sections/02-role/asset/IoT & Radio.webp';

type RoleImage = ImageMedia & { width?: number; height?: number };

const internal = (href: string): LinkSource => ({ type: 'internal', href });

export type RoleData = {
	about: {
		eyebrow: string;
		title: { first: string; second: string };
		description: string;
		action: { label: string; target: LinkSource };
	};
	functions: {
		image: RoleImage | null;
		imageRatio: string;
		caption: string;
		eyebrow: string;
		rangeLabel: string;
		items: readonly { title: string; icon: string }[];
	};
	monitoredObjects: readonly {
		label: string;
		ratio: string;
		image: RoleImage | null;
	}[];
	quote: { eyebrow: string; text: string; accent: string };
};

export const role = {
	about: {
		eyebrow: 'Tentang Balmon',
		title: {
			first: 'Spektrum Tertib,',
			second: 'Komunikasi Andal.'
		},
		description:
			'Balmon Pekanbaru memantau, mengukur, mengawasi, dan mengendalikan penggunaan spektrum frekuensi radio di Riau.',
		action: {
			label: 'Profil Balmon',
			target: internal('/profil/tentang')
		}
	},

	functions: {
		image: {
			source: {
				type: 'file',
				src: fungsiImage
			},
			alt: 'Fungsi dan tugas Balai Monitor Spektrum Frekuensi Radio'
		},
		imageRatio: '4 : 3',
		caption: 'Profesional · Integritas · Pelayanan',
		eyebrow: 'Tugas Pokok',
		rangeLabel: '01—04',
		items: [
			{ title: 'Pengawasan', icon: 'shield-check' },
			{ title: 'Pemantauan', icon: 'activity' },
			{ title: 'Pengukuran', icon: 'ruler' },
			{ title: 'Pengendalian', icon: 'crosshair' }
		]
	},

	monitoredObjects: [
		{
			label: 'Radio & TV',
			ratio: '4 : 3',
			image: {
				source: {
					type: 'file',
					src: radioTvImage
				},
				alt: 'Menara komunikasi radio dan televisi'
			}
		},
		{
			label: 'Seluler & BTS',
			ratio: '16 : 9',
			image: {
				source: {
					type: 'file',
					src: selulerImage
				},
				alt: 'Menara telekomunikasi seluler dan BTS'
			}
		},
		{
			label: 'Microwave Link',
			ratio: '16 : 9',
			image: {
				source: {
					type: 'file',
					src: microwaveImage
				},
				alt: 'Antena microwave link pada menara telekomunikasi'
			}
		},
		{
			label: 'Satelit',
			ratio: '21 : 9',
			image: {
				source: {
					type: 'file',
					src: satelitImage
				},
				alt: 'Satelit komunikasi'
			}
		},
		{
			label: 'IoT & Radio',
			ratio: '4 : 5',
			image: {
				source: {
					type: 'file',
					src: iotRadioImage
				},
				alt: 'Perangkat IoT dan radio'
			}
		}
	],

	quote: {
		eyebrow: 'Spektrum untuk Negeri',
		text: 'Spektrum tertib, komunikasi andal.',
		accent: 'Untuk Riau yang terhubung.'
	}
} as const satisfies RoleData;