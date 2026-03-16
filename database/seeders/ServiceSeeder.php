<?php

namespace Database\Seeders;

use App\Models\Service;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class ServiceSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $services = [
            [
                'name' => 'Pemeriksaan Umum',
                'description' => 'Layanan pemeriksaan kesehatan umum untuk keluhan ringan hingga evaluasi kondisi tubuh secara menyeluruh.',
                'icon' => 'stethoscope',
            ],
            [
                'name' => 'Konsultasi Dokter',
                'description' => 'Konsultasi langsung dengan dokter untuk mendapatkan diagnosis awal dan rencana penanganan yang tepat.',
                'icon' => 'message-circle-heart',
            ],
            [
                'name' => 'Pemeriksaan Anak',
                'description' => 'Pemeriksaan kesehatan anak meliputi keluhan harian, tumbuh kembang, dan edukasi orang tua.',
                'icon' => 'baby',
            ],
            [
                'name' => 'Suntik Vitamin',
                'description' => 'Layanan injeksi vitamin sesuai anjuran dokter untuk menjaga daya tahan tubuh.',
                'icon' => 'syringe',
            ],
            [
                'name' => 'Rapid Test',
                'description' => 'Pemeriksaan cepat untuk kebutuhan skrining kesehatan dengan proses yang praktis.',
                'icon' => 'shield-check',
            ],
            [
                'name' => 'Medical Check Up',
                'description' => 'Paket pemeriksaan kesehatan berkala untuk deteksi dini dan pemantauan kondisi tubuh.',
                'icon' => 'clipboard-check',
            ],
        ];

        foreach ($services as $service) {
            Service::query()->updateOrCreate(
                ['slug' => Str::slug($service['name'])],
                [
                    'name' => $service['name'],
                    'slug' => Str::slug($service['name']),
                    'description' => $service['description'],
                    'icon' => $service['icon'],
                ],
            );
        }
    }
}
