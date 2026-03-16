<?php

namespace Database\Factories;

use App\Models\Doctor;
use App\Models\DoctorSchedule;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<DoctorSchedule>
 */
class DoctorScheduleFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $schedule = fake()->randomElement([
            ['start_time' => '08:00:00', 'end_time' => '14:00:00'],
            ['start_time' => '10:00:00', 'end_time' => '15:00:00'],
            ['start_time' => '16:00:00', 'end_time' => '21:00:00'],
        ]);

        return [
            'doctor_id' => Doctor::factory(),
            'day_of_week' => fake()->randomElement([
                'Monday',
                'Tuesday',
                'Wednesday',
                'Thursday',
                'Friday',
                'Saturday',
            ]),
            'start_time' => $schedule['start_time'],
            'end_time' => $schedule['end_time'],
        ];
    }
}
