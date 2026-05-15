<?php

namespace App\Http\Controllers;

use App\Models\Article;
use App\Models\Doctor;
use App\Models\Service;
use App\Models\Setting;
use App\Models\Testimonial;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    /**
     * Display the clinic homepage.
     */
    public function index(): Response
    {
        $homeData = Cache::remember('home-page:v1', now()->addMinutes(10), function (): array {
            $services = Service::query()
                ->orderBy('name')
                ->get(['id', 'name', 'slug', 'description', 'icon']);

            $doctors = Doctor::query()
                ->with([
                    'schedules' => fn ($query) => $query
                        ->orderByRaw(
                            "CASE day_of_week
                                WHEN 'Monday' THEN 1
                                WHEN 'Tuesday' THEN 2
                                WHEN 'Wednesday' THEN 3
                                WHEN 'Thursday' THEN 4
                                WHEN 'Friday' THEN 5
                                WHEN 'Saturday' THEN 6
                                WHEN 'Sunday' THEN 7
                                ELSE 8
                            END",
                        )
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

            $articles = Article::query()
                ->orderByDesc('published_at')
                ->limit(3)
                ->get(['id', 'title', 'slug', 'content', 'featured_image', 'published_at'])
                ->map(fn (Article $article) => [
                    'id' => $article->id,
                    'title' => $article->title,
                    'slug' => $article->slug,
                    'featured_image' => $article->featured_image,
                    'published_at' => $article->published_at,
                    'excerpt' => Str::limit(strip_tags($article->content), 140),
                ]);

            $testimonials = Testimonial::query()
                ->orderByDesc('created_at')
                ->limit(6)
                ->get(['id', 'name', 'content', 'rating', 'created_at']);

            $setting = Setting::query()
                ->latest('id')
                ->first([
                    'id',
                    'clinic_name',
                    'address',
                    'phone',
                    'whatsapp',
                    'email',
                    'instagram_url',
                    'x_url',
                    'facebook_url',
                    'open_hours',
                    'google_maps_embed',
                ]);

            return [
                'services' => $services,
                'doctors' => $doctors,
                'articles' => $articles,
                'testimonials' => $testimonials,
                'setting' => $setting,
            ];
        });

        return Inertia::render('home', [
            ...$homeData,
            'clinicTodayDay' => now('Asia/Jakarta')->englishDayOfWeek,
        ]);
    }
}
