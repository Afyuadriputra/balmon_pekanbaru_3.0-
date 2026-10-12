export type ContactData = {
	officeName: string;
	parentAgency: string;
	address: {
		text: string;
		city: string;
		postalCode: string;
		directions: string;
	};
	phone: {
		label: string;
		href: string;
	};
	email: {
		label: string;
		href: string;
	};
	serviceHours: {
		days: string;
		time: string;
		note: string;
	};
	map: {
		latitude: number;
		longitude: number;
		googleMapsTarget: string;
		googleMapsEmbedUrl: string;
		title: string;
	};
	socials: {
		instagram: {
			label: string;
			url: string;
		};
	};
};

export const contactData: ContactData = {
	officeName: 'Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru',
	parentAgency: 'Kementerian Komunikasi dan Digital Republik Indonesia',
	address: {
		text: 'Jl. Soekarno - Hatta No. 244, Arengka Atas, Pekanbaru, Riau',
		city: 'Pekanbaru',
		postalCode: '28125',
		directions:
			'Berada di jalur utama Soekarno-Hatta (Arengka Atas), dekat persimpangan lampu merah Arifin Achmad.'
	},
	phone: {
		label: '(0761) 65735',
		href: 'tel:+6276165735'
	},
	email: {
		label: 'upt_pekanbaru@postel.go.id',
		href: 'mailto:upt_pekanbaru@postel.go.id'
	},
	serviceHours: {
		days: 'Senin – Jumat',
		time: '08.00 – 16.00 WIB',
		note: 'Hari Sabtu, Minggu, dan Hari Libur Nasional tutup. Layanan aduan interferensi darurat keselamatan tetap dipantau.'
	},
	map: {
		latitude: 0.4410711688313704,
		longitude: 101.42136007621846,
		googleMapsTarget:
			'https://www.google.com/maps/search/?api=1&query=0.4410711688313704,101.42136007621846',
		googleMapsEmbedUrl:
			'https://www.google.com/maps?q=0.4410711688313704,101.42136007621846&z=17&hl=id&output=embed',
		title: 'Peta Lokasi Kantor Balmon Pekanbaru'
	},
	socials: {
		instagram: {
			label: '@balmon_pekanbaru',
			url: 'https://www.instagram.com/balmon_pekanbaru/'
		}
	}
};

export function getContact(): ContactData {
	return contactData;
}
