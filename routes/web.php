<?php

use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

use App\Http\Controllers\CategoryController;
use App\Http\Controllers\ClientController;
use App\Http\Controllers\RoomController;
use App\Http\Controllers\ReservationController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\Client\HomeController;
use App\Http\Controllers\Client\BookingController;


// ==================== CÔTÉ CLIENT ====================
Route::get('/', [HomeController::class, 'index'])->name('home');
Route::get('/chambres', [HomeController::class, 'rooms'])->name('client.rooms');
Route::get('/reserver/{room}', [BookingController::class, 'create'])->name('client.booking.create');
Route::post('/reserver', [BookingController::class, 'store'])->name('client.booking.store');

Route::middleware(['auth'])->group(function () {
    Route::get('/mes-reservations', [BookingController::class, 'myReservations'])->name('client.my_reservations');
});

// ==================== CÔTÉ ADMIN ====================
Route::middleware(['auth', 'admin'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
    Route::resource('categories', CategoryController::class);
    Route::resource('clients', ClientController::class);
    Route::resource('rooms', RoomController::class);
    Route::resource('reservations', ReservationController::class);
    Route::get('/chambre/{id}', [HomeController::class, 'roomDetail'])->name('client.room.detail');
});

require __DIR__ . '/auth.php';