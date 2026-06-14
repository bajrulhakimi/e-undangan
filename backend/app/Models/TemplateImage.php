<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class TemplateImage extends Model
{
    protected $fillable = ['template_id', 'image_path', 'alt_text', 'sort_order'];

    public function template(): BelongsTo
    {
        return $this->belongsTo(Template::class);
    }
}
