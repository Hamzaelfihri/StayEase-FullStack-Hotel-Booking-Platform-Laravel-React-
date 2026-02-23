<?php

namespace App\Http\Controllers\Client;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class HomeController extends Controller
{
    public function index()
    {
        $rooms = DB::table('rooms')
            ->join('categories', 'rooms.category_id', '=', 'categories.id')
            ->select(
                'rooms.id', 'rooms.name', 'rooms.floor', 'rooms.is_view',
                'rooms.no_places', 'rooms.note', 'categories.name as category',
                'categories.price'
            )
            ->limit(6)
            ->get();

        return Inertia::render('Client/Home', ['rooms' => $rooms]);
    }

    public function rooms()
    {
        $rooms = DB::table('rooms')
            ->join('categories', 'rooms.category_id', '=', 'categories.id')
            ->select(
                'rooms.id', 'rooms.name', 'rooms.floor', 'rooms.is_view',
                'rooms.no_places', 'rooms.note', 'categories.name as category',
                'categories.price'
            )
            ->get();

        return Inertia::render('Client/Rooms', ['rooms' => $rooms]);
    }

    public function roomDetail($id)
    {
        $room = DB::table('rooms')
            ->join('categories', 'rooms.category_id', '=', 'categories.id')
            ->select(
                'rooms.id', 'rooms.name', 'rooms.floor', 'rooms.is_view',
                'rooms.no_places', 'rooms.note', 'categories.name as category',
                'categories.price'
            )
            ->where('rooms.id', $id)
            ->first();

        if (!$room) {
            abort(404);
        }

        return Inertia::render('Client/RoomDetail', ['room' => $room]);
    }
}