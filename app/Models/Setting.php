<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Setting extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'clinic_name',
        'address',
        'phone',
        'whatsapp',
        'email',
        'instagram_url',
        'x_url',
        'facebook_url',
        'open_hours',
        'google_maps_embed',
    ];
}
