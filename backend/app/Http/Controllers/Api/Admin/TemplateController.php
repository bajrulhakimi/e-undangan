<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Template;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class TemplateController extends Controller
{
    public function index()
    {
        return Template::query()->with('category')->latest()->paginate(20);
    }

    public function store(Request $request)
    {
        $data = $this->validated($request);
        $data['slug'] ??= Str::slug($data['name']);

        if ($request->hasFile('preview_image')) {
            $data['preview_image'] = $request->file('preview_image')->store('templates/previews', 'public');
        }

        return response()->json(['data' => Template::create($data)->load('category')], 201);
    }

    public function show(Template $template)
    {
        return $template->load(['category', 'images']);
    }

    public function update(Request $request, Template $template)
    {
        $data = $this->validated($request, $template);

        if ($request->hasFile('preview_image')) {
            $data['preview_image'] = $request->file('preview_image')->store('templates/previews', 'public');
        }

        $template->update($data);

        return response()->json(['data' => $template->load('category')]);
    }

    public function destroy(Template $template)
    {
        $template->delete();

        return response()->noContent();
    }

    private function validated(Request $request, ?Template $template = null): array
    {
        $id = $template?->id ?? 'NULL';

        return $request->validate([
            'category_id' => [$template ? 'sometimes' : 'required', 'exists:categories,id'],
            'name' => [$template ? 'sometimes' : 'required', 'string', 'max:255'],
            'slug' => ['nullable', 'alpha_dash', 'max:255', 'unique:templates,slug,'.$id],
            'description' => ['nullable', 'string'],
            'features' => ['nullable', 'array'],
            'styles' => ['nullable', 'array'],
            'styles.*' => ['string', 'max:80'],
            'price' => [$template ? 'sometimes' : 'required', 'integer', 'min:0'],
            'discount_price' => ['nullable', 'integer', 'min:0'],
            'preview_image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
            'demo_url' => ['nullable', 'url', 'max:2048'],
            'is_popular' => ['boolean'],
            'is_active' => ['boolean'],
        ]);
    }
}
