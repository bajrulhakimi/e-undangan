<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Template;
use App\Models\User;

class DashboardController extends Controller
{
    public function __invoke()
    {
        return response()->json([
            'total_orders' => Order::count(),
            'new_orders' => Order::where('status', 'waiting_payment')->count(),
            'processing_orders' => Order::where('status', 'processing')->count(),
            'completed_orders' => Order::where('status', 'completed')->count(),
            'total_templates' => Template::count(),
            'total_customers' => User::where('role', 'customer')->count(),
            'recent_orders' => Order::with('template:id,name')->latest()->limit(5)->get(),
        ]);
    }
}
