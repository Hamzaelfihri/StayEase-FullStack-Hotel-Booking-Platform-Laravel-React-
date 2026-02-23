<?php
namespace App\Http\Controllers\Client;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class BookingController extends Controller
{
    public function create($room_id)
    {
        $room = DB::table('rooms')
            ->join('categories', 'rooms.category_id', '=', 'categories.id')
            ->select('rooms.id', 'rooms.name', 'rooms.floor', 'rooms.is_view', 'rooms.no_places', 'rooms.note', 'categories.name as category', 'categories.price')
            ->where('rooms.id', $room_id)
            ->first();

        return Inertia::render('Client/Booking', ['room' => $room]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'room_id'    => 'required|exists:rooms,id',
            'nom'        => 'required|string|max:255',
            'email'      => 'required|email|max:255',
            'telephone'  => 'required|string|max:20',
            'adresse'    => 'required|string|max:255',
            'date'       => 'required|date',
            'no_days'    => 'required|integer|min:1',
            'no_persons' => 'required|integer|min:1',
        ]);

        // Chercher ou créer le client par email
        $client = DB::table('clients')->where('email', $request->email)->first();

        if (!$client) {
            $clientId = DB::table('clients')->insertGetId([
                'name'           => $request->nom,
                'email'          => $request->email,
                'identification' => 'GUEST-' . uniqid(),
                'address'        => $request->adresse,
                'telephone'      => $request->telephone,
                'created_at'     => now(),
                'updated_at'     => now(),
            ]);
        } else {
            $clientId = $client->id;
        }

        DB::table('reservations')->insert([
            'room_id'    => $request->room_id,
            'client_id'  => $clientId,
            'date'       => $request->date,
            'no_days'    => $request->no_days,
            'no_persons' => $request->no_persons,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        return response()->json(['success' => true]);
    }

    public function myReservations()
    {
        $user = auth()->user();
        $client = DB::table('clients')->where('email', $user->email)->first();

        $reservations = [];
        if ($client) {
            $reservations = DB::table('reservations')
                ->join('rooms', 'reservations.room_id', '=', 'rooms.id')
                ->join('categories', 'rooms.category_id', '=', 'categories.id')
                ->select(
                    'reservations.id',
                    'rooms.name as room_name',
                    'reservations.date',
                    'reservations.no_days',
                    'reservations.no_persons',
                    DB::raw('(categories.price * reservations.no_persons * reservations.no_days) as total')
                )
                ->where('reservations.client_id', $client->id)
                ->orderBy('reservations.created_at', 'desc')
                ->get();
        }

        return Inertia::render('Client/MyReservations', ['reservations' => $reservations]);
    }
}