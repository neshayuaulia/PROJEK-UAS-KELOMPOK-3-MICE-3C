
**Proyek UAS Kelompok 3 — MICE 3C**

Website statis informatif tentang **aksesibilitas dalam industri MICE** (*Meetings, Incentives, Conferences, and Exhibitions*). Website ini menyediakan panduan, checklist, dan edukasi agar penyelenggara dapat merencanakan event yang inklusif, serta membantu calon peserta menemukan informasi fasilitas aksesibilitas sebelum menghadiri acara.

| | |
|---|---|
| **Topik** | Aksesibilitas dalam Industri MICE |
| **SDG yang didukung** | SDG 3 (Good Health and Well-Being) dan SDG 9 (Industry, Innovation and Infrastructure) |
| **Jenis website** | Website statis informatif (HTML5 dan CSS3, tanpa framework) |

## Daftar Isi

- [Latar Belakang](#latar-belakang)
- [Tujuan](#tujuan)
- [Fitur Utama](#fitur-utama)
- [Keterkaitan dengan SDGs](#keterkaitan-dengan-sdgs)
- [Teknologi](#teknologi)
- [Struktur Proyek](#struktur-proyek)
- [Cara Menjalankan](#cara-menjalankan)
- [Kebutuhan Website](#kebutuhan-website)
- [Referensi](#referensi)
- [Anggota Kelompok](#anggota-kelompok)

## Latar Belakang

Event MICE perlu dirancang agar dapat diakses berbagai kelompok masyarakat, termasuk penyandang disabilitas. Aksesibilitas tidak hanya soal fasilitas fisik seperti ramp, lift, dan toilet aksesibel, tetapi juga akses terhadap informasi, komunikasi, pelayanan, partisipasi, dan keselamatan.

WHO memperkirakan sekitar 1,3 miliar orang (16% populasi dunia) mengalami disabilitas signifikan. Di Indonesia, BPS menerbitkan publikasi *Potret Penyandang Disabilitas di Indonesia: Hasil Long Form Sensus Penduduk 2020*. Data tersebut menunjukkan bahwa kebutuhan aksesibilitas relevan bagi banyak orang, tetapi tidak secara langsung mengukur tingkat aksesibilitas venue MICE.

**Accessible MICE** dikembangkan sebagai platform informasi digital untuk membantu penyelenggara memahami aspek aksesibilitas dan memudahkan calon peserta mencari informasi fasilitas.

### Permasalahan yang diangkat

1. Informasi fasilitas aksesibilitas venue perlu tersedia secara jelas dan mudah ditemukan.
2. Penyelenggara perlu mempertimbangkan kebutuhan peserta disabilitas sejak tahap perencanaan.
3. Aksesibilitas mencakup fasilitas fisik, informasi, komunikasi, pelayanan, partisipasi, dan keselamatan.
4. Diperlukan media edukasi digital bagi penyelenggara.
5. Informasi aksesibilitas venue perlu disajikan secara transparan dan dapat dipertanggungjawabkan.

## Tujuan

1. Menyediakan informasi mengenai aksesibilitas dalam industri MICE.
2. Meningkatkan pemahaman penyelenggara tentang kebutuhan peserta dengan disabilitas.
3. Menyediakan panduan dan checklist sebagai referensi awal kesiapan aksesibilitas venue.
4. Memudahkan calon peserta menemukan informasi fasilitas sebelum menghadiri acara.
5. Mendukung pemanfaatan teknologi digital untuk event yang lebih inklusif dan aman.
6. Meningkatkan kesadaran tentang aksesibilitas sebagai bagian dari pembangunan berkelanjutan (SDG 3 dan SDG 9).

## Fitur Utama

- **Informasi Accessible MICE:** pengertian aksesibilitas dalam MICE, pentingnya event inklusif, dan tujuan website.
- **Accessible Venue Guide:** informasi fasilitas venue seperti ramp dan jalur kursi roda, lift, toilet aksesibel, penunjuk arah, area duduk, dan jalur evakuasi. Fasilitas hanya dinyatakan tersedia jika sudah terverifikasi.
- **Accessibility Checklist:** kriteria pemeriksaan awal kesiapan venue, misalnya jalur masuk aksesibel, akses menuju ruang acara, toilet aksesibel, keterbacaan penunjuk arah, informasi acara dalam format aksesibel, dan informasi keselamatan. Checklist bersifat informatif dan **bukan pengganti audit aksesibilitas profesional**.
- **SDG Information:** penjelasan hubungan website dengan SDG 3 dan SDG 9.

## Keterkaitan dengan SDGs

**SDG 3 — Good Health and Well-Being.** Mendukung keselamatan, kenyamanan, dan kesejahteraan peserta melalui informasi jalur evakuasi, fasilitas, dan edukasi penyelenggara. Kontribusinya bersifat tidak langsung; website ini bukan layanan medis.

**SDG 9 — Industry, Innovation and Infrastructure.** Memanfaatkan teknologi digital untuk menyediakan informasi aksesibilitas dalam satu platform dan mendorong perencanaan infrastruktur event yang inklusif. Website ini tidak menggantikan pembangunan atau renovasi fisik venue.

## Teknologi

- HTML5
- CSS3 (Flexbox / Grid, media queries untuk desain responsif)
- framework Whimsical dan Figma 
- Visual Studio Code, Git, dan GitHub
- Prinsip aksesibilitas digital: semantic HTML, alt text, fokus keyboard, kontras warna, dan struktur heading yang jelas

## Struktur Proyek

```text
.
├── index.html
├── css/
│   ├── base.css
│   └── components.css
├── assets/
│   └── images/
├── docs/
│   ├── requirements.md
│   ├── wireframe
├── README.md
```

| File | Keterangan |
|------|------------|
| `index.html` | Halaman utama |
| `css/base.css` | Pengaturan dasar dan variabel |
| `css/components.css` | Header, tombol, kartu, dan layout |
| `docs/requirements.md` | Kebutuhan website |
| `docs/wireframe` | Rancangan layout |
| `README.md` | Petunjuk menjalankan proyek |

## Cara Menjalankan

1. Clone repositori:
   ```bash
   git clone https://github.com/neshayuaulia/PROJEK-UAS-KELOMPOK-3-MICE-3C.git
   ```
2. Masuk ke folder proyek:
   ```bash
   cd PROJEK-UAS-KELOMPOK-3-MICE-3C
   ```
3. Buka `index.html` di browser (Google Chrome atau Mozilla Firefox), atau gunakan ekstensi **Live Server** di VS Code.

Tidak ada instalasi tambahan karena proyek hanya memakai HTML dan CSS.

## Kebutuhan Website

Rincian lengkap ada di [`docs/requirements.md`](docs/requirements.md).

## Referensi

1. World Health Organization. (2023). *Disability and Health.* https://www.who.int/news-room/fact-sheets/detail/disability-and-health
2. Badan Pusat Statistik. (2024). *Potret Penyandang Disabilitas di Indonesia: Hasil Long Form Sensus Penduduk 2020.* https://www.bps.go.id/
3. Republik Indonesia. (2016). *Undang-Undang Nomor 8 Tahun 2016 tentang Penyandang Disabilitas.* https://peraturan.bpk.go.id/Details/37251/uu-no-8-tahun-2016
4. United Nations. *Goal 3: Good Health and Well-Being.* https://sdgs.un.org/goals/goal3
5. United Nations. *Goal 9: Industry, Innovation and Infrastructure.* https://sdgs.un.org/goals/goal9
6. *Menjembatani Kesenjangan Akses Event: Perspektif Multi-stakeholder dalam Penyelenggaraan Event Inklusif di Indonesia.* Journal of Event, Travel and Tour Management. https://journal.poltekpar-nhi.ac.id/index.php/jett/article/view/2547
7. W3C. *Web Content Accessibility Guidelines (WCAG) 2.2.* https://www.w3.org/TR/WCAG22/
8. W3C. *Nu HTML Checker.* https://validator.w3.org/nu/
9. Google Chrome for Developers. *Lighthouse Overview.* https://developer.chrome.com/docs/lighthouse/overview/

## Anggota Kelompok

**Kelompok 3 — MICE 3C**

No.|       Nama Lengkap        |   NIM    | Deskripsi pekerjaan |
1. | Almira Davinta Saffanah   |2505413061|Bertanggung jawab dalam penyusunan konsep dan Sitemap sebagai gambaran struktur website, pembuatan desain UI menggunakan Figma pada bagian Guide, serta proses slicing desain ke dalam kode menggunakan HTML dan CSS.
2. | Gadis Nayla Indira Amalia |2505413055|Membantu perancangan tata letak (wireframe) dilanjutkan dengan pembuatan desain antarmuka (UI Design) pada halaman Checklist serta menerjemahkannya ke dalam kode (slicing) menggunakan HTML dan CSS.
3. | Najwa Eliza Putri Hidayat |2505413057|Bertanggung jawab dalam pembuatan Sitemap, serta pembuatan Design User Interface menggunakan Figma pada bagian Guide, serta proses slicing bagian panduan menggunakan HTML dan CSS
4. | Neshayu Aulia Azzahra     |2505413022|Membantu perancangan tata letak (wireframe) dilanjutkan dengan pembuatan desain antarmuka (UI Design) pada halaman Checklist serta menerjemahkannya ke dalam kode (slicing) menggunakan HTML dan CSS.                 
5. | Rihhadatul Aisy           |2505413063|Bertanggung jawab dalam penyusunan konsep Sitemap gambaran struktur dan alur navigasi website, lalu  berperan dalam proses User Interface Design bagian halaman Home dan ke proses Slicing dalam bentuk kode menggunakan HTML dan CSS                     
