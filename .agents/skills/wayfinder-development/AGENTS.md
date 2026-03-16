# PRD — Website Klinik Pratama Sehat Keluarga

Version: 1.1  
Owner: Naufal Web Studio  
Product Type: Clinic Website  
Last Updated: 2026

---

# 1. Product Overview

Website Klinik Pratama Sehat Keluarga adalah website company profile yang dirancang untuk memberikan informasi layanan kesehatan kepada pasien serta memudahkan pasien menghubungi klinik.

Website ini juga berfungsi sebagai media kredibilitas digital bagi klinik sehingga pasien dapat menemukan informasi klinik dengan mudah melalui Google atau media sosial.

Website berfokus pada pengalaman pengguna yang sederhana, mobile-friendly, dan memungkinkan pasien untuk mengetahui layanan, jadwal dokter, serta lokasi klinik dengan cepat.

---

# 2. Problem Statement

Banyak klinik kecil atau klinik pratama memiliki keterbatasan dalam penyediaan informasi digital.

Masalah yang sering terjadi:

- pasien sulit mengetahui jadwal praktik dokter
- informasi layanan tidak lengkap
- klinik hanya memiliki akun media sosial
- tidak ada website resmi yang meningkatkan kepercayaan pasien

Akibatnya, pasien sering mencari klinik lain yang memiliki informasi lebih jelas secara online.

Website klinik dapat membantu meningkatkan kredibilitas klinik dan mempermudah komunikasi antara pasien dan pihak klinik.

---

# 3. Goals

Tujuan utama produk:

1. Menyediakan informasi layanan kesehatan secara jelas.
2. Menampilkan jadwal praktik dokter.
3. Menampilkan profil dokter untuk meningkatkan kepercayaan pasien.
4. Memudahkan pasien menghubungi klinik melalui WhatsApp.
5. Menyediakan lokasi klinik melalui Google Maps.

---

# 4. Target Users

## Primary User — Pasien

Karakteristik:

- usia 20–55 tahun
- mencari layanan kesehatan untuk diri sendiri atau keluarga
- menggunakan smartphone untuk mencari informasi klinik

Kebutuhan utama:

- mengetahui layanan klinik
- mengetahui jadwal dokter
- mengetahui lokasi klinik
- menghubungi klinik dengan mudah

---

# 5. User Persona

## Persona 1

Nama: Budi  
Usia: 35  
Profesi: Karyawan  

Kebutuhan:

- mencari klinik terdekat
- mengetahui jadwal dokter malam hari
- ingin menghubungi klinik dengan cepat

Pain point:

- sulit menemukan informasi jadwal dokter
- tidak tahu apakah dokter sedang praktik

---

# 6. Scope

## In Scope

Fitur yang termasuk dalam fase pertama:

- halaman home
- halaman layanan klinik
- halaman profil dokter
- halaman jadwal dokter
- halaman artikel kesehatan
- halaman kontak
- integrasi WhatsApp
- integrasi Google Maps

## Out of Scope

Fitur berikut tidak termasuk dalam fase pertama:

- sistem rekam medis
- sistem manajemen pasien
- sistem pembayaran online
- sistem booking dokter online

---

# 7. Core Features

## 7.1 Layanan Klinik

Website menampilkan layanan kesehatan yang tersedia.

Contoh layanan:

- pemeriksaan umum
- konsultasi dokter
- pemeriksaan anak
- suntik vitamin
- medical check up

---

## 7.2 Jadwal Dokter

Website menampilkan jadwal praktik dokter.

Informasi yang ditampilkan:

- nama dokter
- hari praktik
- jam praktik

Contoh:

| Dokter | Senin | Selasa |
|------|------|------|
| dr. Andi | 16.00–21.00 | 16.00–21.00 |
| dr. Rina | 08.00–14.00 | 08.00–14.00 |

---

## 7.3 Profil Dokter

Setiap dokter memiliki halaman profil.

Informasi yang ditampilkan:

- nama dokter
- foto dokter
- pendidikan
- pengalaman
- jadwal praktik

---

## 7.4 Artikel Kesehatan

Website menyediakan artikel edukasi kesehatan.

Tujuan:

- meningkatkan SEO
- memberikan edukasi kepada pasien

---

## 7.5 Kontak Klinik

Halaman kontak menyediakan informasi:

- alamat klinik
- nomor WhatsApp
- email
- Google Maps
- jam operasional

---

# 8. User Journey

Contoh alur pengguna:

1. pengguna menemukan website klinik melalui Google atau media sosial
2. pengguna membuka halaman utama
3. pengguna melihat layanan klinik
4. pengguna melihat jadwal dokter
5. pengguna mengklik tombol WhatsApp
6. pengguna menghubungi klinik

---

# 9. Success Metrics

Keberhasilan website diukur dari beberapa indikator:

- jumlah klik tombol WhatsApp
- jumlah pengunjung website
- waktu rata-rata pengguna di halaman website
- jumlah pasien yang datang setelah melihat website

---

# 10. Non Functional Requirements

Website harus memenuhi standar berikut:

- mobile responsive
- waktu loading halaman < 3 detik
- SEO friendly
- mudah digunakan oleh pengguna awam
- aman dari spam

---

# 11. Tech Stack

Backend

- Laravel

Frontend

- React
- TailwindCSS

Database

- MySQL

Deployment

- VPS Ubuntu
- Nginx

---

# 12. Risks

Risiko yang mungkin terjadi:

- konten artikel tidak rutin diperbarui
- klinik tidak aktif mengelola website
- traffic website rendah jika SEO tidak dioptimasi

---

# 13. Future Improvements

Pengembangan yang dapat dilakukan di masa depan:

- sistem booking dokter
- sistem pendaftaran pasien online
- dashboard manajemen klinik
- integrasi WhatsApp automation

---

# 14. Timeline

Estimasi waktu pengerjaan:

Week 1  
UI design dan wireframe

Week 2  
Development halaman utama dan layanan

Week 3  
Integrasi jadwal dokter dan artikel

Week 4  
Testing dan deployment

---

# 15. Deployment

Website akan di-deploy pada server VPS dengan stack berikut:

- Ubuntu
- Nginx
- PHP
- MySQL

Domain contoh:

kliniksehatbekasi.com
