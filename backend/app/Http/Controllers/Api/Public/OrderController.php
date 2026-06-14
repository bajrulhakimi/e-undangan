<?php

namespace App\Http\Controllers\Api\Public;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Payment;
use App\Models\Template;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class OrderController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'template_id' => ['required', 'exists:templates,id'],
            'music_id' => ['nullable', 'exists:music,id'],
            'customer_name' => ['required', 'string', 'max:255'],
            'customer_phone' => ['required', 'string', 'max:30'],
            'customer_email' => ['nullable', 'email', 'max:255'],
            'event_type' => ['required', 'string', 'max:100'],
            'event_name' => ['required', 'string', 'max:255'],
            'primary_names' => ['required', 'string', 'max:255'],
            'event_date' => ['required', 'date'],
            'event_time' => ['nullable', 'date_format:H:i'],
            'venue_name' => ['nullable', 'string', 'max:255'],
            'venue_address' => ['nullable', 'string'],
            'google_maps_url' => ['nullable', 'url', 'max:2048'],
            'opening_text' => ['nullable', 'string'],
            'closing_text' => ['nullable', 'string'],
            'additional_notes' => ['nullable', 'string'],
            'desired_slug' => ['nullable', 'alpha_dash', 'max:120'],
            'main_photo' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
            'gallery_photos.*' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
            'custom_music' => ['nullable', 'file', 'mimes:mp3', 'max:10240'],
        ]);

        $template = Template::query()->where('is_active', true)->findOrFail($validated['template_id']);

        if ($request->hasFile('main_photo')) {
            $validated['main_photo_path'] = $request->file('main_photo')->store('orders/main-photos', 'public');
        }

        if ($request->hasFile('custom_music')) {
            $validated['custom_music_path'] = $request->file('custom_music')->store('orders/music', 'public');
            $validated['music_id'] = null;
        }

        unset($validated['main_photo'], $validated['gallery_photos'], $validated['custom_music']);

        $order = Order::query()->create([
            ...$validated,
            'order_code' => 'INV-'.now()->format('ymd').'-'.Str::upper(Str::random(6)),
            'user_id' => $request->user()?->id,
            'total_price' => $template->discount_price ?: $template->price,
            'status' => 'waiting_payment',
        ]);

        if ($request->hasFile('gallery_photos')) {
            foreach ($request->file('gallery_photos') as $index => $photo) {
                $order->photos()->create([
                    'file_path' => $photo->store('orders/gallery', 'public'),
                    'sort_order' => $index,
                ]);
            }
        }

        Payment::query()->create([
            'order_id' => $order->id,
            'amount' => $order->total_price,
            'status' => 'pending',
        ]);

        return response()->json([
            'message' => 'Order created successfully.',
            'data' => $order->load(['template.category', 'music', 'photos', 'payment']),
            'whatsapp_redirect' => 'https://wa.me/?text='.rawurlencode("Halo admin, saya sudah membuat order {$order->order_code}."),
        ], 201);
    }

    public function checkStatus(Request $request)
    {
        $request->validate([
            'order_code' => ['nullable', 'string'],
            'phone' => ['nullable', 'string'],
        ]);

        $order = Order::query()
            ->with(['template:id,name,slug', 'payment', 'invitation'])
            ->when($request->filled('order_code'), fn ($query) => $query->where('order_code', $request->string('order_code')))
            ->when($request->filled('phone'), fn ($query) => $query->where('customer_phone', $request->string('phone')))
            ->latest()
            ->firstOrFail();

        return response()->json(['data' => $order]);
    }

    public function uploadPaymentProof(Request $request, Order $order)
    {
        $data = $request->validate([
            'customer_phone' => ['required', 'string', 'max:30'],
            'proof' => ['required', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
        ]);

        abort_if($order->customer_phone !== $data['customer_phone'], 403, 'Nomor WhatsApp tidak cocok dengan order.');

        $payment = $order->payment()->firstOrCreate(
            ['order_id' => $order->id],
            ['amount' => $order->total_price, 'status' => 'pending', 'method' => 'bank_transfer']
        );

        $payment->update([
            'proof_path' => $request->file('proof')->store('payments/proofs', 'public'),
            'status' => 'pending',
        ]);

        return response()->json([
            'message' => 'Bukti pembayaran berhasil diupload.',
            'data' => $payment->fresh(),
        ]);
    }
}
