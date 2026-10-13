
import type { LinkSource } from '$lib/content/media';
import { contactData } from '$lib/content/contact';

// 01. HELPERS
const internal = (href: string): LinkSource => ({ type: 'internal', href });
const external = (href: string): LinkSource => ({ type: 'external', href });
const address = `${contactData.address.text} ${contactData.address.postalCode}`;

// 02. HOMEPAGE CONNECT DATA
export const connect = {
  education: {
    eyebrow: 'Edukasi & Hubungi Kami',
    title: { first: 'Belajar, Bertanya,', second: 'Berkontribusi.' },
    description: 'Akses materi edukasi, ajukan pertanyaan, atau hubungi kami untuk informasi lebih lanjut.',
    action: { label: 'Lihat Materi Edukasi', target: internal('/edukasi') }
  },

  contact: {
    // Single Source of Truth: contact.ts
    coordinates: {
      latitude: contactData.map.latitude,
      longitude: contactData.map.longitude
    },
    googleMapsTarget: external(contactData.map.googleMapsTarget),
    googleMapsEmbedUrl: contactData.map.googleMapsEmbedUrl,

    mapTitle: 'Lokasi Balmon Pekanbaru di Google Maps',
    mapAction: 'Muat peta interaktif',
    mapBadge: 'Balmon Pekanbaru',
    openMapLabel: 'Buka Google Maps',

    address: {
      eyebrow: 'Alamat Kantor',
      text: address,
      directions: 'Petunjuk Lokasi',
      ariaLabel: 'Buka lokasi Balmon Pekanbaru di Google Maps'
    },

    // Empat aksi existing; tidak menambah kartu/kolom baru.
    actions: [
      {
        label: 'Edukasi Spektrum', description: 'Materi, video, dan pembelajaran',
        target: internal('/edukasi'), icon: 'book-open', tone: 'blue'
      },
      {
        label: 'FAQ', description: 'Pertanyaan yang sering ditanyakan',
        target: internal('/layanan#faq'), icon: 'circle-help', tone: 'blue'
      },
      {
        label: 'Kontak Kami', description: 'Pertanyaan atau konsultasi',
        target: internal('/kontak'), icon: 'message-circle', tone: 'blue'
      },
      {
        label: 'Pengaduan', description: 'Laporkan gangguan frekuensi',
        target: internal('/layanan/pengaduan-gangguan'),
        icon: 'triangle-alert', tone: 'danger'
      }
    ],

    contactHeading: 'Hubungi Kami',
    phone: { ...contactData.phone },
    email: { ...contactData.email },

    // Data tersedia; belum otomatis dirender oleh Contact.svelte.
    whatsapp: {
      label: contactData.whatsapp.label,
      target: external(contactData.whatsapp.href)
    },

    instagram: {
      label: contactData.socials.instagram.label,
      target: external(contactData.socials.instagram.url)
    },

    hours: {
      days: contactData.serviceHours.days,
      time: contactData.serviceHours.time
    }
  },

  finalCTA: {
    brand: 'Balmon Pekanbaru',
    title: 'Spektrum tertib, komunikasi lebih andal.',
    action: { label: 'Jelajahi Layanan', target: internal('/layanan') }
  }
} as const;

export type ConnectData = typeof connect;
