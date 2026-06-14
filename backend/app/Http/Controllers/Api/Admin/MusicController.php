<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Music;
use Illuminate\Http\Request;

class MusicController extends Controller
{
    public function index()
    {
        return Music::query()->latest()->paginate(20);
    }

    public function store(Request $request)
    {
        $data = $this->validated($request);
        $data['file_path'] = $request->file('file')->store('music', 'public');

        return response()->json(['data' => Music::create($data)], 201);
    }

    public function show(Music $music)
    {
        return $music;
    }

    public function update(Request $request, Music $music)
    {
        $data = $this->validated($request, false);

        if ($request->hasFile('file')) {
            $data['file_path'] = $request->file('file')->store('music', 'public');
        }

        $music->update($data);

        return response()->json(['data' => $music]);
    }

    public function destroy(Music $music)
    {
        $music->delete();

        return response()->noContent();
    }

    private function validated(Request $request, bool $requireFile = true): array
    {
        return $request->validate([
            'title' => [$requireFile ? 'required' : 'sometimes', 'string', 'max:255'],
            'artist' => ['nullable', 'string', 'max:255'],
            'file' => [$requireFile ? 'required' : 'nullable', 'file', 'mimes:mp3', 'max:10240'],
            'duration_seconds' => ['nullable', 'integer', 'min:0'],
            'is_active' => ['boolean'],
        ]);
    }
}
