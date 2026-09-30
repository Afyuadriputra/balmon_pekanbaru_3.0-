export const coverage = {
	workRegion: {
		eyebrow: 'Wilayah Kerja',

		heading: {
			first: 'Provinsi Riau',
			second: 'dan Sekitarnya.'
		},

		description:
			'Pemantauan spektrum dilakukan di seluruh wilayah Riau untuk memastikan komunikasi tetap tertib dan andal.',

		action: {
			label: 'Lihat Peta Interaktif',
			href: '/profil/wilayah-kerja'
		},

		map: {
			image: {
				src: 'https://img.magnific.com/vektor-premium/templat-peta-provinsi-riau-untuk-aset-vektor_502996-70.jpg',
				alt: 'Peta wilayah Provinsi Riau'
			},

			ratio: 'Rasio 4 : 3',
			regionLabel: 'Riau'
		},

		statistics: [
			{
				value: '9',
				label: 'Kabupaten'
			},
			{
				value: '2',
				label: 'Kota'
			},
			{
				value: '12',
				label: 'Titik Monitor'
			}
		]
	},

	spectrumContext: {
		eyebrow: 'Spectrum Context',
		title: 'Spektrum dalam kehidupan sehari-hari.',
		summary: 'Satu spektrum, banyak aktivitas.',
		href: '/profil/tugas-fungsi',

		image: {
			src: 'https://img.magnific.com/vektor-premium/templat-peta-provinsi-riau-untuk-aset-vektor_502996-70.jpg',
			alt: 'Infrastruktur telekomunikasi di kawasan perkotaan'
		},

		ratio: '16 : 9',

		items: [
			{
				label: 'Komunikasi Seluler',
				image: {
					src: 'https://dct.co.id/wp-content/uploads/2023/10/9.-Infrastruktur-Telco-Tower-Tips-Manfaat-Cara-Kerja-dan-Pengaplikasiannya-DCT-1.webp',
					alt: 'Menara komunikasi seluler dan jaringan telekomunikasi'
				}
			},
			{
				label: 'Penyiaran Radio & TV',
				image: {
					src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/TVRI_Kalimantan_Timur.jpg/250px-TVRI_Kalimantan_Timur.jpg?utm_source=id.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
					alt: 'Menara penyiaran radio dan televisi'
				}
			},
			{
				label: 'Transportasi',
				image: {
					src: 'https://static.wixstatic.com/media/2d350d_0add8c97d2914bd29dd11a9403645541~mv2.jpeg/v1/fill/w_568,h_344,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/2d350d_0add8c97d2914bd29dd11a9403645541~mv2.jpeg',
					alt: 'Sistem komunikasi dalam sektor transportasi'
				}
			},
			{
				label: 'Maritim',
				image: {
					src: 'https://gmdsstesters.com/images/radio-survey/marine_radios_1.png',
					alt: 'Komunikasi radio pada sektor maritim'
				}
			},
			{
				label: 'Penerbangan',
				image: {
					src: 'https://thumb.viva.co.id/media/frontend/thumbs3/2020/01/26/5e2d7f4c8567b-gedung-jakarta-air-traffic-service-center-jatsc-airnav-bandara-soetta_1265_711.jpg',
					alt: 'Komunikasi radio pada sektor penerbangan'
				}
			},
			{
				label: 'Layanan Darurat',
				image: {
					src: 'https://disasterchannel.co/wp-content/uploads/2024/09/HT2.jpg',
					alt: 'Komunikasi radio untuk layanan darurat'
				}
			}
		]
	}
} as const;

export type CoverageData = typeof coverage;