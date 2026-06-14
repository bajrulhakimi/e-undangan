<?php

namespace App\Http\Controllers\Api\Public;

use App\Http\Controllers\Controller;
use App\Models\Invitation;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class InvitationController extends Controller
{
    public function show(string $slug)
    {
        $invitation = Invitation::query()
            ->with([
                'order.template.category',
                'order.music',
                'order.photos',
                'digitalGifts' => fn ($query) => $query->where('is_active', true),
                'guestBooks' => fn ($query) => $query->where('is_visible', true)->latest(),
            ])
            ->where('slug', $slug)
            ->where('is_published', true)
            ->firstOrFail();

        return response()->json(['data' => $invitation]);
    }

    public function rsvp(Request $request, string $slug)
    {
        $invitation = Invitation::query()->where('slug', $slug)->where('is_published', true)->firstOrFail();

        $data = $request->validate([
            'guest_name' => ['required', 'string', 'max:255'],
            'phone' => ['nullable', 'string', 'max:30'],
            'attendance_status' => ['required', Rule::in(['attending', 'not_attending', 'maybe'])],
            'guest_count' => ['nullable', 'integer', 'min:1', 'max:10'],
            'message' => ['nullable', 'string', 'max:1000'],
        ]);

        $rsvp = $invitation->rsvps()->create($data);

        return response()->json(['message' => 'RSVP saved.', 'data' => $rsvp], 201);
    }

    public function guestBook(Request $request, string $slug)
    {
        $invitation = Invitation::query()->where('slug', $slug)->where('is_published', true)->firstOrFail();

        $data = $request->validate([
            'guest_name' => ['required', 'string', 'max:255'],
            'message' => ['required', 'string', 'max:1000'],
        ]);

        $guestBook = $invitation->guestBooks()->create($data);

        return response()->json(['message' => 'Guest book entry saved.', 'data' => $guestBook], 201);
    }
}
