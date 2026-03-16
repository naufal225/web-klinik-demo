<?php

namespace Database\Factories;

use App\Models\Service;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Service>
 */
class ServiceFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $serviceName = fake()->randomElement([
            'Pemeriksaan Umum',
            'Konsultasi Dokter',
            'Pemeriksaan Anak',
            'Suntik Vitamin',
            'Rapid Test',
            'Medical Check Up',
        ]);

        return [
            'name' => $serviceName,
            'slug' => Str::slug($serviceName).'-'.fake()->unique()->numberBetween(10, 999),
            'description' => fake()->sentence(12),
            'icon' => fake()->randomElement(['stethoscope', 'heart-pulse', 'baby', 'syringe', 'shield-check', 'clipboard-check']),
        ];
    }
}
