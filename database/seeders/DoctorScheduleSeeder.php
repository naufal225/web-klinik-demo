<?php

namespace Database\Seeders;

use App\Models\Doctor;
use App\Models\DoctorSchedule;
use Illuminate\Database\Seeder;

class DoctorScheduleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $schedules = [
            ['doctor_name' => 'dr. Andi Saputra', 'day_of_week' => 'Monday', 'start_time' => '16:00:00', 'end_time' => '21:00:00'],
            ['doctor_name' => 'dr. Andi Saputra', 'day_of_week' => 'Tuesday', 'start_time' => '16:00:00', 'end_time' => '21:00:00'],
            ['doctor_name' => 'dr. Andi Saputra', 'day_of_week' => 'Thursday', 'start_time' => '16:00:00', 'end_time' => '21:00:00'],
            ['doctor_name' => 'dr. Rina Putri, Sp.A', 'day_of_week' => 'Monday', 'start_time' => '08:00:00', 'end_time' => '14:00:00'],
            ['doctor_name' => 'dr. Rina Putri, Sp.A', 'day_of_week' => 'Wednesday', 'start_time' => '08:00:00', 'end_time' => '14:00:00'],
            ['doctor_name' => 'dr. Rina Putri, Sp.A', 'day_of_week' => 'Friday', 'start_time' => '08:00:00', 'end_time' => '14:00:00'],
            ['doctor_name' => 'drg. Budi Santoso', 'day_of_week' => 'Tuesday', 'start_time' => '10:00:00', 'end_time' => '15:00:00'],
            ['doctor_name' => 'drg. Budi Santoso', 'day_of_week' => 'Thursday', 'start_time' => '10:00:00', 'end_time' => '15:00:00'],
            ['doctor_name' => 'drg. Budi Santoso', 'day_of_week' => 'Saturday', 'start_time' => '09:00:00', 'end_time' => '13:00:00'],
        ];

        foreach ($schedules as $schedule) {
            $doctor = Doctor::query()->where('name', $schedule['doctor_name'])->first();

            if (! $doctor) {
                continue;
            }

            DoctorSchedule::query()->updateOrCreate(
                [
                    'doctor_id' => $doctor->id,
                    'day_of_week' => $schedule['day_of_week'],
                    'start_time' => $schedule['start_time'],
                    'end_time' => $schedule['end_time'],
                ],
                [
                    'doctor_id' => $doctor->id,
                    'day_of_week' => $schedule['day_of_week'],
                    'start_time' => $schedule['start_time'],
                    'end_time' => $schedule['end_time'],
                ],
            );
        }
    }
}
