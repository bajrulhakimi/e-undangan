<?php

namespace Tests\Feature;

use App\Models\Order;
use App\Models\Template;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ApiSmokeTest extends TestCase
{
    use RefreshDatabase;

    public function test_public_catalog_endpoints_are_available(): void
    {
        $this->seed(DatabaseSeeder::class);

        $this->getJson('/api/categories')->assertOk()->assertJsonFragment(['slug' => 'pernikahan']);
        $this->getJson('/api/templates')->assertOk()->assertJsonFragment(['slug' => 'elegant-gold-wedding']);
        $this->getJson('/api/musics')->assertOk()->assertJsonFragment(['title' => 'Romantic Piano']);
    }

    public function test_customer_can_create_and_check_order(): void
    {
        $this->seed(DatabaseSeeder::class);
        $template = Template::query()->firstOrFail();

        $payload = [
            'template_id' => $template->id,
            'customer_name' => 'Rizky',
            'customer_phone' => '628123456789',
            'customer_email' => 'rizky@example.com',
            'event_type' => 'pernikahan',
            'event_name' => 'Undangan Pernikahan',
            'primary_names' => 'Rizky & Dinda',
            'event_date' => '2026-12-12',
            'event_time' => '10:00',
            'venue_name' => 'Gedung Bahagia',
            'venue_address' => 'Jl. Mawar No. 1',
            'desired_slug' => 'rizky-dinda',
        ];

        $orderCode = $this->postJson('/api/orders', $payload)
            ->assertCreated()
            ->assertJsonPath('data.status', 'waiting_payment')
            ->json('data.order_code');

        $this->getJson('/api/orders/check-status?order_code='.$orderCode)
            ->assertOk()
            ->assertJsonPath('data.order_code', $orderCode);
    }

    public function test_admin_can_login_and_create_invitation(): void
    {
        $this->seed(DatabaseSeeder::class);
        $template = Template::query()->firstOrFail();

        $order = Order::query()->create([
            'order_code' => 'INV-TEST-001',
            'template_id' => $template->id,
            'customer_name' => 'Sinta',
            'customer_phone' => '62811111111',
            'event_type' => 'pernikahan',
            'event_name' => 'Pernikahan Sinta',
            'primary_names' => 'Sinta & Andi',
            'event_date' => '2026-10-10',
            'status' => 'processing',
            'total_price' => 99000,
        ]);

        $token = $this->postJson('/api/admin/login', [
            'email' => 'admin@undangin.test',
            'password' => 'password',
        ])->assertOk()->json('token');

        $this->withToken($token)->getJson('/api/admin/dashboard')->assertOk();

        $slug = $this->withToken($token)
            ->postJson("/api/admin/orders/{$order->id}/create-invitation", [
                'slug' => 'sinta-andi',
                'is_published' => true,
            ])
            ->assertCreated()
            ->json('data.slug');

        $this->getJson('/api/invitations/'.$slug)
            ->assertOk()
            ->assertJsonPath('data.slug', 'sinta-andi');
    }
}
