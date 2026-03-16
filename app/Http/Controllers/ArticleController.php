<?php

namespace App\Http\Controllers;

use App\Models\Article;
use Illuminate\Http\JsonResponse;

class ArticleController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): JsonResponse
    {
        $articles = Article::query()
            ->orderByDesc('published_at')
            ->get(['id', 'title', 'slug', 'content', 'featured_image', 'published_at']);

        return response()->json($articles);
    }

    /**
     * Display the specified resource.
     */
    public function show(Article $article): JsonResponse
    {
        return response()->json($article);
    }
}
