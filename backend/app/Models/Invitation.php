<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Invitation extends Model
{
    protected $fillable = ['order_id', 'slug', 'title', 'content', 'is_published', 'published_at'];

    protected function casts(): array
    {
        return [
            'content' => 'array',
            'is_published' => 'boolean',
            'published_at' => 'datetime',
        ];
    }

    public function order(): BelongsTo
    {
        return $this->belongsTo(Order::class);
    }

    public function rsvps(): HasMany
    {
        return $this->hasMany(Rsvp::class);
    }

    public function guestBooks(): HasMany
    {
        return $this->hasMany(GuestBook::class);
    }

    public function digitalGifts(): HasMany
    {
        return $this->hasMany(DigitalGift::class);
    }
}
