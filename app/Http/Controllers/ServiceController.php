<?php

namespace App\Http\Controllers;

use App\Models\Service;
use Illuminate\Http\JsonResponse;

class ServiceController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): JsonResponse
    {
        $services = Service::query()
            ->orderBy('name')
            ->get(['id', 'name', 'slug', 'description', 'icon']);

        return response()->json($services);
    }

    /**
     * Display the specified resource.
     */
    public function show(Service $service): JsonResponse
    {
        return response()->json($service->only([
            'id',
            'name',
            'slug',
            'description',
            'icon',
            'created_at',
            'updated_at',
        ]));
    }
}
