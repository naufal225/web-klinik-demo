<?php

namespace Database\Seeders;

use App\Models\Testimonial;
use Illuminate\Database\Seeder;

class TestimonialSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $testimonials = [
            [
                'name' => 'Budi, Bekasi',
                'content' => 'Pelayanan sangat ramah dan cepat. Dokter menjelaskan dengan bahasa yang mudah dipahami.',
                'rating' => 5,
            ],
            [
                'name' => 'Ibu Sari',
                'content' => 'Klinik bersih, staf responsif, dan proses pemeriksaan tidak lama. Sangat membantu keluarga kami.',
                'rating' => 5,
            ],
            [
                'name' => 'Rahmat Hidayat',
                'content' => 'Jadwal dokter jelas, lokasi mudah ditemukan, dan konsultasi berjalan nyaman.',
                'rating' => 5,
            ],
        ];

        foreach ($testimonials as $testimonial) {
            Testimonial::query()->updateOrCreate(
                [
                    'name' => $testimonial['name'],
                    'content' => $testimonial['content'],
                ],
                [
                    'name' => $testimonial['name'],
                    'content' => $testimonial['content'],
                    'rating' => $testimonial['rating'],
                ],
            );
        }
    }
}
