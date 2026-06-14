<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

class Order extends Model
{
    protected $fillable = [
        'order_code', 'user_id', 'template_id', 'music_id', 'customer_name',
        'customer_phone', 'customer_email', 'event_type', 'event_name', 'primary_names',
        'event_date', 'event_time', 'venue_name', 'venue_address', 'google_maps_url',
        'opening_text', 'closing_text', 'additional_notes', 'main_photo_path',
        'custom_music_path', 'desired_slug', 'status', 'total_price',
    ];

    protected function casts(): array
    {
        return ['event_date' => 'date'];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function template(): BelongsTo
    {
        return $this->belongsTo(Template::class);
    }

    public function music(): BelongsTo
    {
        return $this->belongsTo(Music::class);
    }

    public function photos(): HasMany
    {
        return $this->hasMany(OrderPhoto::class)->orderBy('sort_order');
    }

    public function payment(): HasOne
    {
        return $this->hasOne(Payment::class);
    }

    public function invitation(): HasOne
    {
        return $this->hasOne(Invitation::class);
    }
}
