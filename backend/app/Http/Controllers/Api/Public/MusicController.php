<?php

namespace App\Http\Controllers\Api\Public;

use App\Http\Controllers\Controller;
use App\Models\Music;

class MusicController extends Controller
{
    public function index()
    {
        return Music::query()
            ->where('is_active', true)
            ->orderBy('title')
            ->get();
    }
}
