# UI-WIREFRAME.md

Project: Web Klinik  
Owner: Naufal Web Studio  
Version: 1.1

Dokumen ini menjelaskan struktur wireframe UI untuk website klinik.
Wireframe bersifat low-fidelity dan digunakan sebagai blueprint layout
sebelum implementasi desain visual.

Website dirancang dengan pendekatan mobile-first karena mayoritas
pengguna mengakses melalui smartphone.

---

# Global Layout

Struktur layout dasar website:


Navbar
Main Content
Footer


Elemen global tambahan:


Floating WhatsApp Button
Sticky Mobile CTA


---

# Navbar


LOGO

Home | Layanan | Jadwal Dokter | Dokter | Artikel | Kontak

                   [ Konsultasi WhatsApp ]

Behavior:

- Sticky navbar
- Hamburger menu pada mobile
- WhatsApp CTA harus selalu terlihat

---

# Homepage Wireframe

Struktur halaman utama:


Hero
Trust Indicators
Services
Doctor Schedule
Doctors
Clinic Advantages
Testimonials
Articles
Location
CTA Section


---

# Hero Section

| Pelayanan Kesehatan Terpercaya |
| |
| Klinik menyediakan layanan kesehatan keluarga |
| dengan dokter profesional dan pelayanan ramah. |
| |
| [ Konsultasi WhatsApp ] [ Lihat Layanan ] |
| |
| ✓ Dokter berpengalaman |
| ✓ Pelayanan cepat |
| ✓ Lokasi strategis |
| |
| Image dokter / klinik |

Tujuan:

- menjelaskan klinik dalam 3 detik
- memberikan CTA utama

---

# Trust Indicators

| 10+ Tahun Pengalaman | 5000+ Pasien | Dokter Ahli |
| Pelayanan Cepat |

Tujuan:

- meningkatkan kredibilitas
- membangun kepercayaan pasien

---

# Services Section

| Layanan Klinik |
| |
| [ Pemeriksaan Umum ] [ Konsultasi Dokter ] |
| [ Pemeriksaan Anak ] [ Suntik Vitamin ] |
| [ Rapid Test ] [ Medical Check Up ] |

Setiap service card berisi:

- icon
- nama layanan
- deskripsi singkat

Klik service → halaman detail layanan.

---

# Doctor Schedule Section

Section ini sangat penting karena pasien sering mencari jadwal praktik.

| Jadwal Dokter Hari Ini |
| |
| Senin |
| |
| dr. Andi Saputra 16.00 – 21.00 |
| dr. Rina Putri 08.00 – 14.00 |
| |
| Selasa |
| |
| dr. Andi Saputra 16.00 – 21.00 |
| dr. Rina Putri 08.00 – 14.00 |
| |
| [ Lihat Jadwal Lengkap ] |

Alternatif layout (table style):

| Dokter | Senin | Selasa |
| dr. Andi Saputra | 16.00-21.00 | 16.00-21.00 |
| dr. Rina Putri | 08.00-14.00 | 08.00-14.00 |

Tujuan:

- memberikan informasi jadwal praktik
- mengurangi pertanyaan pasien
- meningkatkan kemungkinan pasien datang

---

# Doctors Section

| Dokter Kami |
| |
| [ Foto ] |
| dr. Andi Saputra |
| Dokter Umum |
| Pengalaman 10 tahun |
| [ Lihat Profil ] |
| |
| [ Foto ] |
| dr. Rina Putri |
| Dokter Umum |
| Pengalaman 8 tahun |

Klik dokter → halaman profil dokter.

---

# Clinic Advantages

| Mengapa Memilih Klinik Kami |
| |
| [ Icon ] Pelayanan Cepat |
| Pasien tidak perlu menunggu lama |
| |
| [ Icon ] Dokter Profesional |
| Tim medis berpengalaman |
| |
| [ Icon ] Lokasi Strategis |
| Mudah dijangkau masyarakat |

---

# Testimonials Section

| Testimoni Pasien |
| |
| ⭐⭐⭐⭐⭐ |
| Pelayanan sangat ramah dan cepat. |
| - Budi, Bekasi |
| |
| ⭐⭐⭐⭐⭐ |
| Klinik bersih dan dokter menjelaskan dengan jelas. |
| - Ibu Sari |

Tujuan:

- meningkatkan trust
- memberikan social proof

---

# Articles Section

| Artikel Kesehatan |
| |
| [ Artikel Card ] |
| 5 Cara Menjaga Imunitas Tubuh |
| |
| [ Artikel Card ] |
| Kapan Harus Periksa ke Dokter |
| |
| [ Artikel Card ] |
| Tips Menjaga Kesehatan Anak |

Tujuan:

- edukasi pasien
- meningkatkan SEO

---

# Location Section

| Google Maps | Info Klinik |
| | |
| | Alamat |
| | Jl Raya Bekasi No 18 |
| | |
| | Jam Operasional |
| | Senin - Jumat |
| | 08.00 - 21.00 |
| | |
| | [ Buka di Google Maps ] |

---

# CTA Section

| Butuh Konsultasi Kesehatan? |
| |
| Hubungi tim klinik kami melalui WhatsApp |
| untuk informasi layanan dan jadwal dokter. |
| |
| [ Konsultasi via WhatsApp ] |

---

# Footer

| Logo Klinik |
| |
| Menu |
| Home | Layanan | Jadwal Dokter | Dokter | Artikel |
| |
| Kontak |
| WhatsApp |
| Email |
| Alamat |

---

# Mobile Layout

Mobile layout mengikuti urutan berikut:


Navbar
Hero
Services
Doctor Schedule
Doctors
Advantages
Testimonials
Articles
Location
CTA
Footer


Tambahan mobile UX:


Sticky bottom button:
[ Konsultasi WhatsApp ]


Floating WhatsApp button juga tersedia di seluruh halaman.

---

# UX Notes

Prinsip UX yang harus diikuti:

1. WhatsApp CTA selalu terlihat
2. Jadwal dokter mudah ditemukan
3. Informasi layanan jelas
4. Layout mobile-first
5. Loading website cepat

Sedikit insight UX yang sering dilewatkan developer:

Pada website klinik, jadwal dokter sering lebih penting daripada profil dokter.

Urutan psikologi pasien biasanya:

dokter praktik kapan
↓
layanan apa
↓
dokternya siapa
↓
alamat dimana
↓
hubungi

Makanya section Jadwal Dokter harus muncul cukup awal di homepage.
