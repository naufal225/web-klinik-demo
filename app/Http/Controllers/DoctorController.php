<?php

namespace App\Http\Controllers;

use App\Models\Doctor;
use Illuminate\Http\JsonResponse;

class DoctorController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): JsonResponse
    {
        $doctors = Doctor::query()
            ->with([
                'schedules' => fn ($query) => $query
                    ->orderBy('day_of_week')
                    ->orderBy('start_time'),
            ])
            ->orderBy('name')
            ->get([
                'id',
                'name',
                'photo',
                'specialization',
                'education',
                'experience_years',
                'bio',
            ]);

        return response()->json($doctors);
    }

    /**
     * Display the specified resource.
     */
    public function show(Doctor $doctor): JsonResponse
    {
        $doctor->load([
            'schedules' => fn ($query) => $query
                ->orderBy('day_of_week')
                ->orderBy('start_time'),
        ]);

        return response()->json($doctor);
    }
}
