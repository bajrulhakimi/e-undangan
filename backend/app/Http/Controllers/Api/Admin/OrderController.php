<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Invitation;
use App\Models\Order;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class OrderController extends Controller
{
    public function index(Request $request)
    {
        return Order::query()
            ->with(['template:id,name,slug', 'payment'])
            ->when($request->filled('status'), fn ($query) => $query->where('status', $request->string('status')))
            ->latest()
            ->paginate(20);
    }

    public function show(Order $order)
    {
        return $order->load(['template.category', 'music', 'photos', 'payment', 'invitation']);
    }

    public function updateStatus(Request $request, Order $order)
    {
        $data = $request->validate([
            'status' => ['required', Rule::in(['waiting_payment', 'processing', 'completed', 'revision', 'cancelled'])],
            'admin_notes' => ['nullable', 'string'],
        ]);

        $order->update(['status' => $data['status']]);

        return response()->json(['data' => $order->fresh(['template', 'payment', 'invitation'])]);
    }

    public function createInvitation(Request $request, Order $order)
    {
        $data = $request->validate([
            'slug' => ['nullable', 'alpha_dash', 'max:120', 'unique:invitations,slug'],
            'title' => ['nullable', 'string', 'max:255'],
            'content' => ['nullable', 'array'],
            'is_published' => ['boolean'],
        ]);

        $baseSlug = $data['slug'] ?? $order->desired_slug ?? Str::slug($order->event_name.' '.$order->primary_names);
        $slug = $this->uniqueSlug($baseSlug, $order->invitation?->id);

        $invitation = Invitation::query()->updateOrCreate(
            ['order_id' => $order->id],
            [
                'slug' => $slug,
                'title' => $data['title'] ?? $order->event_name,
                'content' => $data['content'] ?? [],
                'is_published' => $data['is_published'] ?? true,
                'published_at' => ($data['is_published'] ?? true) ? now() : null,
            ]
        );

        $order->update(['status' => 'completed']);

        return response()->json(['data' => $invitation->load('order')], 201);
    }

    private function uniqueSlug(string $slug, ?int $ignoreId = null): string
    {
        $slug = Str::slug($slug) ?: Str::random(8);
        $candidate = $slug;
        $counter = 2;

        while (Invitation::where('slug', $candidate)->when($ignoreId, fn ($query) => $query->where('id', '!=', $ignoreId))->exists()) {
            $candidate = $slug.'-'.$counter++;
        }

        return $candidate;
    }
}
