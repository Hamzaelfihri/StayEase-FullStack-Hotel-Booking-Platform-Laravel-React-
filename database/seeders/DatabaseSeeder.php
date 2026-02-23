<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class DatabaseSeeder extends Seeder
{
    public function run()
    {
        // Categories
        DB::table('categories')->insert([
            ['name' => 'Suite', 'price' => 200, 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Standard', 'price' => 80, 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Deluxe', 'price' => 150, 'created_at' => now(), 'updated_at' => now()],
        ]);

        // Rooms
        DB::table('rooms')->insert([
            ['name' => 'Room 101', 'is_view' => 1, 'floor' => 1, 'no_places' => 2, 'category_id' => 1, 'note' => 'Vue mer', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Room 202', 'is_view' => 0, 'floor' => 2, 'no_places' => 1, 'category_id' => 2, 'note' => 'Chambre calme', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Room 303', 'is_view' => 1, 'floor' => 3, 'no_places' => 3, 'category_id' => 3, 'note' => 'Vue jardin', 'created_at' => now(), 'updated_at' => now()],
        ]);

        // Clients
        // Clients
        DB::table('clients')->insert([
            ['name' => 'Ahmed Ben Ali', 'identification' => 'CIN001', 'address' => 'Casablanca', 'telephone' => '0612345678', 'email' => 'ahmed@gmail.com', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Sarah Martin', 'identification' => 'CIN002', 'address' => 'Rabat', 'telephone' => '0698765432', 'email' => 'sarah@gmail.com', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Youssef Khalil', 'identification' => 'CIN003', 'address' => 'Marrakech', 'telephone' => '0654321987', 'email' => 'youssef@gmail.com', 'created_at' => now(), 'updated_at' => now()],
        ]);
        // Reservations
        DB::table('reservations')->insert([
            ['room_id' => 1, 'client_id' => 1, 'date' => '2026-02-20', 'no_days' => 3, 'no_persons' => 2, 'created_at' => now(), 'updated_at' => now()],
            ['room_id' => 2, 'client_id' => 2, 'date' => '2026-02-22', 'no_days' => 5, 'no_persons' => 1, 'created_at' => now(), 'updated_at' => now()],
            ['room_id' => 3, 'client_id' => 3, 'date' => '2026-02-25', 'no_days' => 2, 'no_persons' => 3, 'created_at' => now(), 'updated_at' => now()],
        ]);
    }
}