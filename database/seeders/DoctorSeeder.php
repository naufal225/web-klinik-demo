<?php

namespace Database\Seeders;

use App\Models\Doctor;
use Illuminate\Database\Seeder;

class DoctorSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $doctors = [
            [
                'name' => 'dr. Andi Saputra',
                'photo' => 'images/doctors/male_doctor_1.jpg',
                'specialization' => 'Dokter Umum',
                'education' => 'Profesi Dokter, Universitas Indonesia',
                'experience_years' => 10,
                'bio' => 'Berpengalaman dalam layanan kesehatan keluarga dan penanganan keluhan umum pasien dewasa di berbagai klinik pratama.',
            ],
            [
                'name' => 'dr. Rina Putri, Sp.A',
                'photo' => 'images/doctors/female_doctor_1.jpg',
                'specialization' => 'Dokter Anak',
                'education' => 'Spesialis Ilmu Kesehatan Anak, Universitas Airlangga',
                'experience_years' => 8,
                'bio' => 'Berfokus pada tumbuh kembang anak, edukasi nutrisi, serta pencegahan penyakit menular pada bayi dan balita.',
            ],
            [
                'name' => 'drg. Budi Santoso',
                'photo' => 'images/doctors/male_doctor_2.jpg',
                'specialization' => 'Dokter Gigi',
                'education' => 'Kedokteran Gigi & Profesi Dokter Gigi, Universitas Padjadjaran',
                'experience_years' => 12,
                'bio' => 'Ahli dalam tindakan preventif kesehatan gigi dan mulut serta prosedur restorasi gigi untuk segala usia.',
            ],
        ];

        foreach ($doctors as $doctor) {
            Doctor::query()->updateOrCreate(
                ['name' => $doctor['name']],
                $doctor,
            );
        }
    }
}
