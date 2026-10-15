# Task 14 — UX Principles & Design Decisions Matrix

**Project:** Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru  
**Scope:** 25 UX principles matrix, Golden Ratio ($\phi \approx 1.618$) typography evaluation, accessibility prioritization, and UI rationale.  
**Author:** Senior UI/UX Specialist & Frontend Quality Engineer  
**Date:** October 2026  

---

## 1. Executive Design Philosophy

Sistem Preferensi Aksesibilitas Balmon Pekanbaru dirancang dengan prinsip **Inklusivitas Berbasis Kendali Pengguna (*User-Controlled Accessibility*)**. Kami menghindari widget pihak ketiga yang mengambang (*floating overlays*) yang sering kali menutupi tombol formulir penting, mengganggu keyboard navigation, dan merusak performa. Sebagai gantinya, kontrol preferensi diintegrasikan secara organik ke dalam *App Shell* (Desktop Navbar dan Mobile Nav Drawer) menggunakan dialog modal berbasis Bits-UI.

---

## 2. Matriks Penerapan 25 UX Principles & Laws

| # | UX Principle / Law | Deskripsi Singkat | Penerapan Konkret pada Task 14 Balmon Pekanbaru |
| :-: | :--- | :--- | :--- |
| **01** | **Fitts's Law** | Waktu mencapai target bergantung pada ukuran dan jarak target. | Seluruh target sentuh (*touch target*) pada kontrol A−, A+, tombol radio level, dan toggle kontras memiliki ukuran minimal **$44 \times 44\text{px}$**. Tombol trigger diletakkan di header yang mudah dijangkau. |
| **02** | **Hick's Law** | Waktu pengambilan keputusan meningkat seiring bertambahnya jumlah pilihan. | Menyediakan 4 tingkat tipografi yang terkurasi (*Normal 100%*, *Besar 115%*, *Ekstra Besar 130%*, *Maksimum 150%*) alih-alih slider tak berhingga yang membingungkan. |
| **03** | **Jakob's Law** | Pengguna terbiasa dengan pola interaksi yang lazim di web lain. | Menggunakan ikon standar internasional Lucide `Accessibility` (figur manusia), tombol A−/A+ yang intuitif, serta switch kontras toggle yang familier. |
| **04** | **Miller's Law** | Kapasitas memori kerja manusia terbatas pada $7 \pm 2$ item. | Kontrol dibagi menjadi 3 blok kognitif sederhana: (1) Ukuran Teks, (2) Kontras Tinggi, dan (3) Tombol Aksi (Atur Ulang & Selesai). |
| **05** | **Postel's Law (Robustness)** | Bersikap longgar dalam apa yang diterima, ketat dalam apa yang dikirim. | Fungsi parser `sanitizeStoredPreferences` menerima input `localStorage` yang mungkin korup, string acak, atau tipe data salah dan secara aman kembali (*fallback*) ke default tanpa melempar error. |
| **06** | **Doherty Threshold** | Respons sistem $< 400\text{ms}$ mempertahankan perhatian pengguna. | Seluruh perubahan skala font dan kontras terjadi secara instan ($< 16\text{ms}$ / satu frame rendering CSS custom property) tanpa reload halaman. |
| **07** | **Law of Proximity** | Objek yang berdekatan dipersepsikan memiliki keterkaitan fungsional. | Stepper A− dan A+ dikelompokkan berdampingan langsung di bawah label Ukuran Teks, diiringi indikator persentase saat ini. |
| **08** | **Law of Similarity** | Elemen dengan tampilan serupa dianggap menjalankan fungsi serupa. | Keempat tombol pilihan level teks memiliki visual radio chip yang identik dengan highlight warna aktif biru laut `#006FB4`. |
| **09** | **Law of Common Region** | Elemen dalam batas yang sama dipersepsikan satu kelompok. | Setiap seksi di dalam modal dipisahkan oleh pembatas halus (`border-b border-[#E3EBF0]`) dan padding yang proporsional. |
| **10** | **Law of Prägnanz (Simplicity)** | Otak manusia menyukai bentuk yang sederhana dan simetris. | Modal menggunakan bentuk rounded-2xl modern dengan layout grid teratur dan tipografi berbobot jelas. |
| **11** | **Aesthetic-Usability Effect** | Desain yang bersih dan estetis dipersepsikan lebih mudah digunakan. | Panel didesain selaras dengan identitas brand Balmon Pekanbaru: perpaduan warna navy `#102F46`, aksen biru `#006FB4`, dan sentuhan emas `#C7942F`. |
| **12** | **Peak-End Rule** | Pengalaman dinilai berdasarkan momen puncak dan akhir. | Transisi modal yang mulus (200ms cubic bezier), pesan screen reader konfirmasi langsung, serta tombol "Selesai" primer yang menutup dialog dengan nyaman. |
| **13** | **Serial Position Effect** | Pengguna cenderung mengingat item pertama dan terakhir. | Pilihan ukuran disusun runut dari Normal (pertama) ke Maksimum (terakhir), diakhiri tombol aksi Atur Ulang di kiri dan Selesai di kanan. |
| **14** | **Von Restorff Effect** | Item yang berbeda visualnya akan paling diingat. | Ketika preferensi aktif (skala $\neq 100\%$ atau kontras tinggi aktif), trigger di navbar menampilkan *golden indicator dot* (`#C7942F`) yang menandakan status modifikasi. |
| **15** | **Tesler's Law (Conservation of Complexity)** | Kompleksitas komputasi ditangani di layer kode, bukan dibebankan ke pengguna. | Penghitungan skala teks berbasis CSS variable `--reading-scale` dilakukan di root, sehingga seluruh layout beradaptasi tanpa pengguna perlu mengonfigurasi per halaman. |
| **16** | **Occam's Razor** | Solusi paling sederhana adalah yang terbaik. | Menggunakan CSS Custom Property `--reading-scale` murni pada `:root` dan `font-size: calc(100% * var(--reading-scale))` pada `html`, menghindari re-rendering DOM pohon penuh. |
| **17** | **Zeigarnik Effect** | Tugas yang belum selesai menimbulkan tegangan kognitif. | Status modal yang jelas (tertutup secara tuntas dan mengembalikan fokus keyboard) memberikan penutupan tugas (*closure*) yang tegas bagi pengguna. |
| **18** | **Parkinson's Law** | Waktu yang dibutuhkan menyesuaikan dengan kemudahan aksi. | Dialog dilengkapi tombol instan "Atur Ulang ke Standar" satu klik untuk mengembalikan semua nilai ke default seketika. |
| **19** | **Law of Uniform Connectedness** | Elemen yang terhubung secara visual dipersepsikan berkaitan. | Radio button grup pilihan level dihubungkan dalam wadah grid terpadu yang menampilkan label dan persentase numerik. |
| **20** | **Law of Continuity** | Mata secara alami mengikuti garis atau kurva. | Susunan vertikal: Judul $\rightarrow$ Ukuran Teks $\rightarrow$ Kontras $\rightarrow$ Reset & Konfirmasi mengalir secara alami dari atas ke bawah. |
| **21** | **Law of Focal Point** | Elemen visual yang menonjol menarik perhatian utama. | Tombol "Selesai" menggunakan latar belakang kontras `#102F46` dan teks putih sebagai aksi primer penutup dialog. |
| **22** | **Goal-Gradient Effect** | Keinginan menyelesaikan tugas meningkat seiring mendekati tujuan. | Indikator live status (`Normal (100%)`, `Besar (115%)`) memberi umpan balik langsung seketika tombol ditekan. |
| **23** | **Heuristik Nielsen #3: User Control & Freedom** | Pengguna harus memiliki jalan keluar darurat yang mudah. | Tombol Escape keyboard, tombol X di pojok kanan atas, backdrop click, dan tombol "Atur Ulang ke Standar" selalu tersedia. |
| **24** | **Heuristik Nielsen #5: Error Prevention** | Mencegah kesalahan sebelum terjadi. | Tombol A− otomatis di-*disable* saat sudah berada di batas minimal (100%), dan A+ otomatis di-*disable* saat batas maksimal (150%) tercapai. Tombol Atur Ulang di-*disable* jika preferensi sudah default. |
| **25** | **Heuristik Nielsen #8: Aesthetic & Minimalist Design** | Dialog tidak memuat informasi redundan. | Hanya berisi pengaturan yang benar-benar esensial untuk kenyamanan membaca publik, tanpa jargon teknis CSS. |

---

## 3. Evaluasi Rasio Emas (Golden Ratio $\phi \approx 1.618$)

Prinsip Rasio Emas dipertimbangkan secara cermat dalam hierarki spasial dan tipografi:

### 3.1 Skala Tipografi Modular
- Skala dasar: $16\text{px}$
- Skala heading dan subteks dalam panel menggunakan rasio modular yang harmonis:
  - Label sekunder: $10\text{px}$ – $12\text{px}$ ($\sim 16 / 1.618 \approx 9.9\text{px}$)
  - Teks bodi: $14\text{px}$ – $16\text{px}$
  - Judul panel: $18\text{px}$ – $20\text{px}$ ($\sim 12 \times 1.618 \approx 19.4\text{px}$)
- Lebar maksimal modal: $\text{max-w}-[460\text{px}]$, memberikan perbandingan visual yang elegan antara tinggi modal ($\sim 380\text{px}$) dan lebarnya ($\sim 460\text{px}$), mendekati rasio kenyamanan pandang $1 : 1.2 - 1.4$.

### 3.2 Aksesibilitas Sebagai Prioritas Utama Di Atas Geometri Murni
> **Keputusan Arsitektural Penting:**
> Ketika Rasio Emas murni berpotensi menghasilkan teks yang terlalu kecil (misalnya $16 / \phi^2 \approx 6.1\text{px}$), **aturan aksesibilitas WCAG selalu dimenangkan**. Teks terkecil di seluruh sistem dibatasi minimal $10\text{px}$ (pada mobile/badge) dan minimal $12\text{px}$ pada teks interaktif, dengan line-height minimal 1.5.

---

## 4. Rationale Pemilihan UI & Integrasi Shell

1. **Mengapa Modal Dialog (Bukan Dropdown Menus):**
   - Dropdown menu mudah tertutup saat kursor bergeser sedikit (*hover loss*), sangat sulit diakses oleh pengguna lanjut usia dengan kontrol motorik terbatas.
   - Dialog modal berbasis Bits-UI menyediakan fokus terisolasi (*focus trap*), mudah dioperasikan pada layar sentuh ponsel, dan sepenuhnya dapat dikontrol melalui tombol `Tab` dan `Enter/Space`.
2. **Mengapa Single Shared Panel State:**
   - Baik tombol di Desktop Navbar maupun tombol di Mobile Nav memicu instance store preferensi yang sama (`prefs.togglePanel()`). Tidak ada redundansi komponen, tidak ada inkonsistensi state antar tampilan.
3. **Mengapa CSS Root Variable (Bukan Zoom / Transform Scale):**
   - `transform: scale()` merusak koordinat klik, menyebabkan teks blur (*subpixel anti-aliasing degradation*), dan memicu *horizontal scrollbar* raksasa.
   - Mengubah `html { font-size: calc(100% * var(--reading-scale)); }` memungkinkan browser memanfaatkan mesin layout reflow bawaan, menjaga crispness teks dan elastisitas container responsif.

