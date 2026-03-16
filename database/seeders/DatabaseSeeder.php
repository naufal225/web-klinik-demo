<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->call([
            DoctorSeeder::class,
            DoctorScheduleSeeder::class,
            ServiceSeeder::class,
            ArticleSeeder::class,
            TestimonialSeeder::class,
            SettingSeeder::class,
        ]);
    }
}
