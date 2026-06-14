<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Payment;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class PaymentController extends Controller
{
    public function index(Request $request)
    {
        return Payment::query()
            ->with('order:id,order_code,customer_name,customer_phone,status,total_price')
            ->when($request->filled('status'), fn ($query) => $query->where('status', $request->string('status')))
            ->latest()
            ->paginate(20);
    }

    public function confirm(Request $request, Payment $payment)
    {
        $data = $request->validate([
            'status' => ['required', Rule::in(['pending', 'confirmed', 'rejected'])],
        ]);

        $payment->update([
            'status' => $data['status'],
            'confirmed_by' => $request->user()->id,
            'confirmed_at' => $data['status'] === 'confirmed' ? now() : null,
        ]);

        if ($data['status'] === 'confirmed') {
            $payment->order()->update(['status' => 'processing']);
        }

        return response()->json(['data' => $payment->fresh(['order', 'confirmer'])]);
    }
}
