# DATABASE_SCHEMA.md

Project: Web Klinik  
Owner: Naufal Web Studio  
Version: 1.0  
Database: MySQL

Dokumen ini menjelaskan struktur database untuk website klinik.

Database dirancang untuk kebutuhan website company profile klinik
yang menampilkan layanan, dokter, jadwal dokter, artikel kesehatan,
dan testimoni pasien.

---

# Entity Relationship Overview

Entity utama dalam sistem:


Doctors
DoctorSchedules
Services
Articles
Testimonials
Settings


Relasi utama:


Doctors
|
| 1
|-----< DoctorSchedules


Satu dokter dapat memiliki banyak jadwal praktik.

---

# Table: doctors

Menyimpan informasi dokter yang praktik di klinik.

Fields:

| Field | Type | Description |
|------|------|-------------|
| id | bigint | primary key |
| name | string | nama dokter |
| photo | string | foto dokter |
| specialization | string | spesialisasi dokter |
| education | string | pendidikan terakhir |
| experience_years | integer | pengalaman kerja |
| bio | text | deskripsi dokter |
| created_at | timestamp | waktu dibuat |
| updated_at | timestamp | waktu update |

---

# Table: doctor_schedules

Menyimpan jadwal praktik dokter.

Fields:

| Field | Type | Description |
|------|------|-------------|
| id | bigint | primary key |
| doctor_id | bigint | relasi ke doctors |
| day_of_week | string | hari praktik |
| start_time | time | jam mulai |
| end_time | time | jam selesai |
| created_at | timestamp | waktu dibuat |
| updated_at | timestamp | waktu update |

Relasi:


doctor_schedules.doctor_id → doctors.id


Contoh data:

| doctor_id | day_of_week | start_time | end_time |
|-----------|-------------|------------|----------|
| 1 | Monday | 16:00 | 21:00 |
| 1 | Tuesday | 16:00 | 21:00 |

---

# Table: services

Menyimpan daftar layanan klinik.

Fields:

| Field | Type | Description |
|------|------|-------------|
| id | bigint | primary key |
| name | string | nama layanan |
| slug | string | URL slug |
| description | text | deskripsi layanan |
| icon | string | ikon layanan |
| created_at | timestamp | waktu dibuat |
| updated_at | timestamp | waktu update |

Contoh data:

| name |
|-----|
| Pemeriksaan Umum |
| Konsultasi Dokter |
| Pemeriksaan Anak |

---

# Table: articles

Menyimpan artikel kesehatan.

Fields:

| Field | Type | Description |
|------|------|-------------|
| id | bigint | primary key |
| title | string | judul artikel |
| slug | string | slug artikel |
| content | longtext | isi artikel |
| featured_image | string | gambar artikel |
| published_at | timestamp | waktu publish |
| created_at | timestamp | waktu dibuat |
| updated_at | timestamp | waktu update |

Tujuan tabel ini:

- SEO
- edukasi pasien

---

# Table: testimonials

Menyimpan testimoni pasien.

Fields:

| Field | Type | Description |
|------|------|-------------|
| id | bigint | primary key |
| name | string | nama pasien |
| content | text | isi testimoni |
| rating | integer | rating |
| created_at | timestamp | waktu dibuat |

---

# Table: settings

Menyimpan konfigurasi klinik.

Fields:

| Field | Type | Description |
|------|------|-------------|
| id | bigint | primary key |
| clinic_name | string | nama klinik |
| address | text | alamat klinik |
| phone | string | nomor telepon |
| whatsapp | string | nomor WhatsApp |
| email | string | email klinik |
| open_hours | string | jam operasional |
| google_maps_embed | text | iframe maps |
| created_at | timestamp | waktu dibuat |
| updated_at | timestamp | waktu update |

---

# Index Recommendations

Tambahkan index berikut untuk performa:


articles.slug
services.slug
doctor_schedules.doctor_id


---

# Migration Order

Urutan migration Laravel:


create_doctors_table
create_doctor_schedules_table
create_services_table
create_articles_table
create_testimonials_table
create_settings_table


---

# Future Tables (Optional)

Jika fitur berkembang, tabel tambahan bisa dibuat:


appointments
patients
clinic_users
payments


Namun tabel ini tidak termasuk dalam scope awal.

---

# Notes

Database ini dirancang sederhana untuk kebutuhan website klinik.

Jika sistem berkembang menjadi sistem manajemen klinik,
maka perlu penambahan tabel seperti:

- patients
- medical_records
- appointments

Sekarang saya kasih insight penting sebagai backend engineer.

Struktur database yang tadi kita buat sudah cukup untuk:

website klinik

CMS artikel

jadwal dokter

Tetapi belum cocok untuk sistem klinik.

Jika suatu saat kamu ingin menjual sistem klinik (harga 30–80 juta), database akan berubah menjadi jauh lebih kompleks:

patients
medical_records
appointments
prescriptions
payments
users
roles

Itu sudah masuk clinic management system.
