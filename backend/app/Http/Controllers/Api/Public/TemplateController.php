<?php

namespace App\Http\Controllers\Api\Public;

use App\Http\Controllers\Controller;
use App\Models\Template;
use Illuminate\Http\Request;

class TemplateController extends Controller
{
    public function index(Request $request)
    {
        $templates = Template::query()
            ->with('category')
            ->where('is_active', true)
            ->when($request->filled('category'), fn ($query) => $query->whereHas(
                'category',
                fn ($category) => $category->where('slug', $request->string('category'))
            ))
            ->when($request->filled('style'), fn ($query) => $query->whereJsonContains('styles', $request->string('style')->toString()))
            ->when($request->filled('min_price'), fn ($query) => $query->where('price', '>=', $request->integer('min_price')))
            ->when($request->filled('max_price'), fn ($query) => $query->where('price', '<=', $request->integer('max_price')))
            ->latest()
            ->paginate($request->integer('per_page', 12));

        return response()->json($templates);
    }

    public function show(Template $template)
    {
        abort_if(! $template->is_active, 404);

        return $template->load(['category', 'images']);
    }
}
