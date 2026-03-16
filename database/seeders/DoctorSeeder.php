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
                'photo' => 'images/doctors/dr-andi-saputra.jpg',
                'specialization' => 'Dokter Umum',
                'education' => 'S1 Kedokteran Universitas Indonesia',
                'experience_years' => 10,
                'bio' => 'Berpengalaman dalam layanan kesehatan keluarga dan penanganan keluhan umum pasien dewasa.',
            ],
            [
                'name' => 'dr. Rina Putri',
                'photo' => 'images/doctors/dr-rina-putri.jpg',
                'specialization' => 'Dokter Umum',
                'education' => 'S1 Kedokteran Universitas Airlangga',
                'experience_years' => 8,
                'bio' => 'Fokus pada edukasi pasien, pencegahan penyakit, serta pemeriksaan kesehatan rutin untuk keluarga.',
            ],
            [
                'name' => 'dr. Budi Santoso',
                'photo' => 'images/doctors/dr-budi-santoso.jpg',
                'specialization' => 'Dokter Umum',
                'education' => 'S1 Kedokteran Universitas Padjadjaran',
                'experience_years' => 12,
                'bio' => 'Memiliki pengalaman panjang dalam layanan klinik pratama dan pemeriksaan kesehatan anak.',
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
