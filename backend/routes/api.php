<?php

use App\Http\Controllers\Api\Admin\AuthController as AdminAuthController;
use App\Http\Controllers\Api\Admin\CategoryController as AdminCategoryController;
use App\Http\Controllers\Api\Admin\DashboardController as AdminDashboardController;
use App\Http\Controllers\Api\Admin\MusicController as AdminMusicController;
use App\Http\Controllers\Api\Admin\OrderController as AdminOrderController;
use App\Http\Controllers\Api\Admin\PaymentController as AdminPaymentController;
use App\Http\Controllers\Api\Admin\TemplateController as AdminTemplateController;
use App\Http\Controllers\Api\Public\CategoryController;
use App\Http\Controllers\Api\Public\InvitationController;
use App\Http\Controllers\Api\Public\MusicController;
use App\Http\Controllers\Api\Public\OrderController;
use App\Http\Controllers\Api\Public\TemplateController;
use Illuminate\Support\Facades\Route;

Route::get('categories', [CategoryController::class, 'index']);
Route::get('templates', [TemplateController::class, 'index']);
Route::get('templates/{template}', [TemplateController::class, 'show']);
Route::get('musics', [MusicController::class, 'index']);
Route::post('orders', [OrderController::class, 'store']);
Route::get('orders/check-status', [OrderController::class, 'checkStatus']);
Route::post('orders/{order}/payment-proof', [OrderController::class, 'uploadPaymentProof']);
Route::get('invitations/{slug}', [InvitationController::class, 'show']);
Route::post('invitations/{slug}/rsvp', [InvitationController::class, 'rsvp']);
Route::post('invitations/{slug}/guest-book', [InvitationController::class, 'guestBook']);

Route::prefix('admin')->group(function () {
    Route::post('login', [AdminAuthController::class, 'login']);

    Route::middleware(['auth:sanctum', 'admin'])->group(function () {
        Route::post('logout', [AdminAuthController::class, 'logout']);
        Route::get('dashboard', AdminDashboardController::class);
        Route::apiResource('categories', AdminCategoryController::class);
        Route::apiResource('templates', AdminTemplateController::class);
        Route::apiResource('musics', AdminMusicController::class);
        Route::get('orders', [AdminOrderController::class, 'index']);
        Route::get('orders/{order}', [AdminOrderController::class, 'show']);
        Route::put('orders/{order}/status', [AdminOrderController::class, 'updateStatus']);
        Route::post('orders/{order}/create-invitation', [AdminOrderController::class, 'createInvitation']);
        Route::get('payments', [AdminPaymentController::class, 'index']);
        Route::put('payments/{payment}/confirm', [AdminPaymentController::class, 'confirm']);
    });
});
