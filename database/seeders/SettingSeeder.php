<?php

namespace Database\Seeders;

use App\Models\Setting;
use Illuminate\Database\Seeder;

class SettingSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Setting::query()->updateOrCreate(
            ['clinic_name' => 'Klinik Pratama Sehat Keluarga'],
            [
                'clinic_name' => 'Klinik Pratama Sehat Keluarga',
                'address' => 'Jl Raya Bekasi No 18, Bekasi',
                'phone' => '021-88997766',
                'whatsapp' => '081234567890',
                'email' => 'info@kliniksehatbekasi.com',
                'instagram_url' => 'https://www.instagram.com/kliniksehatkeluarga',
                'x_url' => 'https://x.com/kliniksehatid',
                'facebook_url' => 'https://www.facebook.com/kliniksehatkeluarga',
                'open_hours' => 'Senin - Jumat, 08.00 - 21.00',
                'google_maps_embed' => '<iframe src="https://www.google.com/maps?q=Bekasi&output=embed" width="100%" height="320" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>',
            ],
        );
    }
}
