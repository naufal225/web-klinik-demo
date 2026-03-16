<?php

namespace Tests\Feature;

use App\Models\Article;
use App\Models\Doctor;
use App\Models\DoctorSchedule;
use App\Models\Service;
use App\Models\Setting;
use App\Models\Testimonial;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Cache;
use Inertia\Testing\AssertableInertia;
use Tests\TestCase;

class HomePageTest extends TestCase
{
    use RefreshDatabase;

    public function test_home_page_returns_the_expected_clinic_data(): void
    {
        Cache::forget('home-page:v1');

        Service::factory()->count(2)->create();

        $doctor = Doctor::factory()->create([
            'name' => 'dr. Intan Pratama',
            'specialization' => 'Dokter Umum',
        ]);

        DoctorSchedule::factory()->for($doctor)->create([
            'day_of_week' => 'Monday',
            'start_time' => '08:00:00',
            'end_time' => '12:00:00',
        ]);

        Article::factory()->create();
        Testimonial::factory()->create();

        Setting::query()->create([
            'clinic_name' => 'Klinik Pratama Sehat Keluarga',
            'address' => 'Jl Raya Bekasi No 18, Bekasi',
            'phone' => '021-88997766',
            'whatsapp' => '081234567890',
            'email' => 'info@kliniksehatbekasi.com',
            'instagram_url' => 'https://www.instagram.com/kliniksehatkeluarga',
            'x_url' => 'https://x.com/kliniksehatid',
            'facebook_url' => 'https://www.facebook.com/kliniksehatkeluarga',
            'open_hours' => 'Senin - Jumat, 08.00 - 21.00',
            'google_maps_embed' => '<iframe src="https://www.google.com/maps?q=Bekasi&output=embed" width="100%" height="320" style="border:0;"></iframe>',
        ]);

        $response = $this->get(route('home'));

        $response->assertOk();
        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->component('home')
            ->has('services', 2)
            ->has('doctors', 1)
            ->has('articles', 1)
            ->has('testimonials', 1)
            ->where('setting.clinic_name', 'Klinik Pratama Sehat Keluarga')
            ->where(
                'setting.instagram_url',
                'https://www.instagram.com/kliniksehatkeluarga',
            )
            ->where('setting.x_url', 'https://x.com/kliniksehatid')
            ->where(
                'setting.facebook_url',
                'https://www.facebook.com/kliniksehatkeluarga',
            )
            ->where('doctors.0.name', 'dr. Intan Pratama'));
    }
}
