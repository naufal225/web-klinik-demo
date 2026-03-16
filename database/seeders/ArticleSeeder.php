<?php

namespace Database\Seeders;

use App\Models\Article;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class ArticleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $articles = [
            [
                'title' => '5 Cara Menjaga Imunitas Tubuh',
                'content' => 'Imunitas tubuh dapat dijaga dengan tidur cukup, konsumsi makanan bergizi, olahraga teratur, kelola stres, dan cukup minum air putih. Kebiasaan sederhana ini membantu tubuh tetap bugar dalam aktivitas harian.',
                'featured_image' => 'images/articles/imunitas-tubuh.jpg',
                'published_at' => now()->subDays(14),
            ],
            [
                'title' => 'Kapan Harus Periksa ke Dokter',
                'content' => 'Segera periksa ke dokter jika demam lebih dari tiga hari, nyeri tidak membaik, sesak napas, atau keluhan berulang. Pemeriksaan dini membantu penanganan lebih cepat dan tepat.',
                'featured_image' => 'images/articles/kapan-ke-dokter.jpg',
                'published_at' => now()->subDays(10),
            ],
            [
                'title' => 'Tips Menjaga Kesehatan Anak',
                'content' => 'Jaga kesehatan anak dengan pola makan seimbang, jadwal tidur teratur, imunisasi sesuai anjuran, dan aktivitas fisik rutin. Orang tua juga perlu memperhatikan kebersihan lingkungan rumah.',
                'featured_image' => 'images/articles/kesehatan-anak.jpg',
                'published_at' => now()->subDays(7),
            ],
            [
                'title' => 'Pentingnya Medical Check Up Berkala',
                'content' => 'Medical check up berkala membantu mendeteksi risiko penyakit sejak dini. Dengan pemeriksaan rutin, pasien dapat mengambil langkah pencegahan sebelum kondisi menjadi lebih serius.',
                'featured_image' => 'images/articles/medical-checkup.jpg',
                'published_at' => now()->subDays(4),
            ],
        ];

        foreach ($articles as $article) {
            Article::query()->updateOrCreate(
                ['slug' => Str::slug($article['title'])],
                [
                    'title' => $article['title'],
                    'slug' => Str::slug($article['title']),
                    'content' => $article['content'],
                    'featured_image' => $article['featured_image'],
                    'published_at' => $article['published_at'],
                ],
            );
        }
    }
}
