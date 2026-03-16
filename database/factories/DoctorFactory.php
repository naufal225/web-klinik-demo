<?php

namespace Database\Factories;

use App\Models\Doctor;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Doctor>
 */
class DoctorFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => 'dr. '.fake()->name(),
            'photo' => 'images/doctors/default-doctor.jpg',
            'specialization' => fake()->randomElement(['Dokter Umum', 'Dokter Anak']),
            'education' => fake()->randomElement(['S1 Kedokteran Universitas Indonesia', 'S1 Kedokteran Universitas Airlangga']),
            'experience_years' => fake()->numberBetween(5, 15),
            'bio' => fake()->paragraph(),
        ];
    }
}
