<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\DigitalGift;
use App\Models\Invitation;
use App\Models\Music;
use App\Models\Order;
use App\Models\Payment;
use App\Models\Template;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    public function run(): void
    {
        User::query()->updateOrCreate(
            ['email' => 'admin@undangin.test'],
            [
                'name' => 'Admin Undangin',
                'phone' => '6281234567890',
                'role' => 'admin',
                'password' => 'password',
            ]
        );

        $categories = collect([
            ['name' => 'Pernikahan', 'slug' => 'pernikahan', 'icon' => 'rings'],
            ['name' => 'Ulang Tahun', 'slug' => 'ulang-tahun', 'icon' => 'cake'],
            ['name' => 'Wisuda', 'slug' => 'wisuda', 'icon' => 'graduation-cap'],
            ['name' => 'Aqiqah', 'slug' => 'aqiqah', 'icon' => 'sparkles'],
            ['name' => 'Khitanan', 'slug' => 'khitanan', 'icon' => 'star'],
            ['name' => 'Engagement', 'slug' => 'engagement', 'icon' => 'heart'],
        ])->map(fn ($category) => Category::query()->updateOrCreate(
            ['slug' => $category['slug']],
            $category + ['is_active' => true]
        ));

        $wedding = $categories->firstWhere('slug', 'pernikahan');
        $birthday = $categories->firstWhere('slug', 'ulang-tahun');
        $categoryBySlug = $categories->keyBy('slug');

        $weddingTemplate = Template::query()->updateOrCreate(
            ['slug' => 'elegant-gold-wedding'],
            [
                'category_id' => $wedding->id,
                'name' => 'Elegant Gold Wedding',
                'description' => 'Template undangan pernikahan elegan dengan nuansa putih, hitam, dan emas.',
                'features' => ['Countdown', 'Google Maps', 'RSVP', 'Buku tamu', 'Amplop digital', 'Musik'],
                'styles' => ['elegan', 'luxury', 'modern'],
                'price' => 149000,
                'discount_price' => 99000,
                'preview_image' => 'templates/previews/elegant-gold-wedding.jpg',
                'demo_url' => 'https://example.com/demo/elegant-gold-wedding',
                'is_popular' => true,
                'is_active' => true,
            ]
        );

        Template::query()->updateOrCreate(
            ['slug' => 'pastel-birthday'],
            [
                'category_id' => $birthday->id,
                'name' => 'Pastel Birthday',
                'description' => 'Template ulang tahun ceria dan modern dengan warna pastel.',
                'features' => ['Countdown', 'Galeri foto', 'RSVP', 'Musik', 'Share WhatsApp'],
                'styles' => ['aesthetic', 'simple', 'modern'],
                'price' => 99000,
                'discount_price' => null,
                'preview_image' => 'templates/previews/pastel-birthday.jpg',
                'demo_url' => 'https://example.com/demo/pastel-birthday',
                'is_popular' => true,
                'is_active' => true,
            ]
        );

        collect([
            [
                'category' => 'pernikahan',
                'slug' => 'adat-minang-rumah-gadang',
                'name' => 'Adat Minang Rumah Gadang',
                'description' => 'Template pernikahan adat Minang dengan aksen gonjong rumah gadang, merah marun, emas, dan nuansa megah.',
                'styles' => ['adat-minang', 'tradisional', 'luxury'],
                'price' => 179000,
                'discount_price' => 129000,
            ],
            [
                'category' => 'pernikahan',
                'slug' => 'adat-jawa-keraton',
                'name' => 'Adat Jawa Keraton',
                'description' => 'Template adat Jawa bernuansa keraton dengan cokelat sogan, emas halus, dan komposisi klasik elegan.',
                'styles' => ['adat-jawa', 'elegan', 'classic'],
                'price' => 169000,
                'discount_price' => 119000,
            ],
            [
                'category' => 'pernikahan',
                'slug' => 'adat-sunda-siger',
                'name' => 'Adat Sunda Siger',
                'description' => 'Template adat Sunda dengan inspirasi siger, hijau lembut, krem, dan ornamen floral yang anggun.',
                'styles' => ['adat-sunda', 'floral', 'elegan'],
                'price' => 159000,
                'discount_price' => 109000,
            ],
            [
                'category' => 'pernikahan',
                'slug' => 'adat-melayu-songket',
                'name' => 'Adat Melayu Songket',
                'description' => 'Template Melayu dengan aksen songket, hijau zamrud, emas, dan tata letak yang formal premium.',
                'styles' => ['adat-melayu', 'islami', 'luxury'],
                'price' => 169000,
                'discount_price' => 119000,
            ],
            [
                'category' => 'pernikahan',
                'slug' => 'adat-batak-ulos',
                'name' => 'Adat Batak Ulos',
                'description' => 'Template adat Batak dengan motif ulos, merah hitam, garis geometris, dan kesan hangat berkarakter.',
                'styles' => ['adat-batak', 'geometric', 'bold'],
                'price' => 169000,
                'discount_price' => 119000,
            ],
            [
                'category' => 'pernikahan',
                'slug' => 'adat-betawi-ondel',
                'name' => 'Adat Betawi Modern',
                'description' => 'Template Betawi dengan warna cerah, ornamen gigi balang, dan gaya modern yang tetap meriah.',
                'styles' => ['adat-betawi', 'modern', 'colorful'],
                'price' => 149000,
                'discount_price' => 99000,
            ],
            [
                'category' => 'pernikahan',
                'slug' => 'adat-bali-kembang',
                'name' => 'Adat Bali Kembang',
                'description' => 'Template adat Bali dengan nuansa batu alam, bunga kamboja, emas, dan suasana sakral tropis.',
                'styles' => ['adat-bali', 'floral', 'elegan'],
                'price' => 179000,
                'discount_price' => 129000,
            ],
            [
                'category' => 'pernikahan',
                'slug' => 'adat-aceh-rencong',
                'name' => 'Adat Aceh Rencong',
                'description' => 'Template Aceh dengan detail emas, hijau tua, ornamen islami, dan tampilan formal berwibawa.',
                'styles' => ['adat-aceh', 'islami', 'classic'],
                'price' => 169000,
                'discount_price' => 119000,
            ],
            [
                'category' => 'pernikahan',
                'slug' => 'adat-palembang-songket',
                'name' => 'Adat Palembang Songket',
                'description' => 'Template Palembang dengan inspirasi songket merah emas dan tampilan kerajaan yang mewah.',
                'styles' => ['adat-palembang', 'luxury', 'tradisional'],
                'price' => 179000,
                'discount_price' => 129000,
            ],
            [
                'category' => 'pernikahan',
                'slug' => 'adat-bugis-bodo',
                'name' => 'Adat Bugis Bodo',
                'description' => 'Template Bugis dengan inspirasi baju bodo, warna lembut, emas, dan layout bersih modern.',
                'styles' => ['adat-bugis', 'soft', 'modern'],
                'price' => 159000,
                'discount_price' => 109000,
            ],
            [
                'category' => 'pernikahan',
                'slug' => 'adat-dayak-borneo',
                'name' => 'Adat Dayak Borneo',
                'description' => 'Template Dayak dengan motif etnik Borneo, warna hitam, merah, kuning, dan tampilan artistik.',
                'styles' => ['adat-dayak', 'ethnic', 'bold'],
                'price' => 169000,
                'discount_price' => 119000,
            ],
            [
                'category' => 'pernikahan',
                'slug' => 'adat-lampung-siger',
                'name' => 'Adat Lampung Siger',
                'description' => 'Template Lampung dengan inspirasi siger, emas terang, merah, dan komposisi pernikahan adat premium.',
                'styles' => ['adat-lampung', 'luxury', 'tradisional'],
                'price' => 169000,
                'discount_price' => 119000,
            ],
            [
                'category' => 'pernikahan',
                'slug' => 'modern-black-gold',
                'name' => 'Modern Black Gold',
                'description' => 'Template modern hitam emas untuk acara premium dengan animasi halus dan tampilan editorial.',
                'styles' => ['modern', 'luxury', 'minimalis'],
                'price' => 149000,
                'discount_price' => 99000,
            ],
            [
                'category' => 'pernikahan',
                'slug' => 'minimal-white-sage',
                'name' => 'Minimal White Sage',
                'description' => 'Template minimalis putih sage dengan ruang lega, tipografi bersih, dan nuansa intimate.',
                'styles' => ['minimalis', 'simple', 'aesthetic'],
                'price' => 129000,
                'discount_price' => 89000,
            ],
            [
                'category' => 'pernikahan',
                'slug' => 'floral-rose-garden',
                'name' => 'Floral Rose Garden',
                'description' => 'Template floral pastel dengan aksen bunga mawar, cocok untuk wedding garden party.',
                'styles' => ['floral', 'aesthetic', 'romantic'],
                'price' => 139000,
                'discount_price' => 99000,
            ],
            [
                'category' => 'engagement',
                'slug' => 'engagement-soft-blush',
                'name' => 'Engagement Soft Blush',
                'description' => 'Template engagement lembut dengan blush, krem, dan detail modern untuk acara lamaran.',
                'styles' => ['engagement', 'soft', 'modern'],
                'price' => 119000,
                'discount_price' => 79000,
            ],
            [
                'category' => 'ulang-tahun',
                'slug' => 'birthday-candy-pop',
                'name' => 'Birthday Candy Pop',
                'description' => 'Template ulang tahun cerah dengan warna candy, galeri foto, countdown, dan share WhatsApp.',
                'styles' => ['colorful', 'modern', 'fun'],
                'price' => 99000,
                'discount_price' => 69000,
            ],
            [
                'category' => 'ulang-tahun',
                'slug' => 'birthday-luxury-night',
                'name' => 'Birthday Luxury Night',
                'description' => 'Template ulang tahun dewasa dengan gaya dark luxury, gold accent, dan tampilan party elegan.',
                'styles' => ['luxury', 'modern', 'dark'],
                'price' => 119000,
                'discount_price' => 79000,
            ],
            [
                'category' => 'wisuda',
                'slug' => 'wisuda-academic-gold',
                'name' => 'Wisuda Academic Gold',
                'description' => 'Template wisuda elegan dengan tema akademik, hitam, emas, foto utama, dan lokasi acara.',
                'styles' => ['wisuda', 'elegan', 'modern'],
                'price' => 99000,
                'discount_price' => 69000,
            ],
            [
                'category' => 'aqiqah',
                'slug' => 'aqiqah-soft-islamic',
                'name' => 'Aqiqah Soft Islamic',
                'description' => 'Template aqiqah islami dengan warna lembut, ornamen bulan bintang, dan layout mobile friendly.',
                'styles' => ['islami', 'soft', 'simple'],
                'price' => 99000,
                'discount_price' => 69000,
            ],
            [
                'category' => 'khitanan',
                'slug' => 'khitanan-ceria',
                'name' => 'Khitanan Ceria',
                'description' => 'Template khitanan ceria dengan warna segar, foto anak, jadwal acara, dan tombol maps.',
                'styles' => ['ceria', 'modern', 'colorful'],
                'price' => 99000,
                'discount_price' => 69000,
            ],
        ])->each(function (array $template) use ($categoryBySlug): void {
            Template::query()->updateOrCreate(
                ['slug' => $template['slug']],
                [
                    'category_id' => $categoryBySlug[$template['category']]->id,
                    'name' => $template['name'],
                    'description' => $template['description'],
                    'features' => ['Countdown', 'Google Maps', 'RSVP', 'Buku tamu', 'Amplop digital', 'Musik', 'Galeri foto'],
                    'styles' => $template['styles'],
                    'price' => $template['price'],
                    'discount_price' => $template['discount_price'],
                    'preview_image' => 'templates/previews/'.$template['slug'].'.jpg',
                    'demo_url' => 'https://example.com/demo/'.$template['slug'],
                    'is_popular' => true,
                    'is_active' => true,
                ]
            );
        });

        $music = Music::query()->updateOrCreate(
            ['title' => 'Romantic Piano'],
            [
                'artist' => 'Undangin',
                'file_path' => 'music/romantic-piano.mp3',
                'duration_seconds' => 180,
                'is_active' => true,
            ]
        );

        $demoOrder = Order::query()->updateOrCreate(
            ['order_code' => 'INV-DEMO-001'],
            [
                'template_id' => $weddingTemplate->id,
                'music_id' => $music->id,
                'customer_name' => 'Andi',
                'customer_phone' => '6281234567890',
                'customer_email' => 'andi@example.com',
                'event_type' => 'pernikahan',
                'event_name' => 'Undangan Pernikahan',
                'primary_names' => 'Andi & Sinta',
                'event_date' => '2026-12-12',
                'event_time' => '10:00',
                'venue_name' => 'Gedung Bahagia',
                'venue_address' => 'Jl. Mawar No. 1, Jakarta',
                'google_maps_url' => 'https://maps.google.com',
                'opening_text' => 'Dengan memohon rahmat Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk hadir.',
                'closing_text' => 'Merupakan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberi doa restu.',
                'desired_slug' => 'andi-sinta',
                'status' => 'completed',
                'total_price' => 99000,
            ]
        );

        Payment::query()->updateOrCreate(
            ['order_id' => $demoOrder->id],
            [
                'amount' => 99000,
                'method' => 'bank_transfer',
                'status' => 'confirmed',
                'confirmed_at' => now(),
            ]
        );

        $invitation = Invitation::query()->updateOrCreate(
            ['order_id' => $demoOrder->id],
            [
                'slug' => 'andi-sinta',
                'title' => 'Pernikahan Andi & Sinta',
                'content' => [],
                'is_published' => true,
                'published_at' => now(),
            ]
        );

        DigitalGift::query()->updateOrCreate(
            ['invitation_id' => $invitation->id, 'bank_name' => 'BCA'],
            [
                'account_number' => '1234567890',
                'account_holder' => 'Sinta Rahma',
                'is_active' => true,
            ]
        );

        $invitation->guestBooks()->updateOrCreate(
            ['guest_name' => 'Dina'],
            ['message' => 'Selamat menempuh hidup baru. Semoga bahagia selalu.', 'is_visible' => true]
        );
    }
}
