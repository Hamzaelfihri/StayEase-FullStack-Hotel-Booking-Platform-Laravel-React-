<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $stats = [
            'total_rooms' => DB::table('rooms')->count(),
            'total_clients' => DB::table('clients')->count(),
            'total_reservations' => DB::table('reservations')->count(),
            'total_categories' => DB::table('categories')->count(),
            'revenue' => DB::table('reservations')
                ->join('rooms', 'reservations.room_id', '=', 'rooms.id')
                ->join('categories', 'rooms.category_id', '=', 'categories.id')
                ->select(DB::raw('SUM(categories.price * reservations.no_persons * reservations.no_days) as total'))
                ->value('total') ?? 0,
        ];

        $recent_reservations = DB::table('reservations')
            ->select('reservations.id', 'clients.name as client_name', 'rooms.name as room_name', 'reservations.date', 'reservations.no_days', 'reservations.no_persons')
            ->leftJoin('rooms', 'reservations.room_id', '=', 'rooms.id')
            ->leftJoin('clients', 'reservations.client_id', '=', 'clients.id')
            ->orderBy('reservations.created_at', 'desc')
            ->limit(5)
            ->get();

        return Inertia::render('Dashboard', [
            'stats' => $stats,
            'recent_reservations' => $recent_reservations,
        ]);
    }
}