<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ParticipantController;
use Laravel\Fortify\Features;

Route::inertia('/', 'welcome', [
    'canRegister' => Features::enabled(Features::registration()),
])->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');

    //Route::redirect('participants', '/participants/list');

    Route::inertia('participants/list', 'participants/list')->name('participants.list');
    Route::inertia('participants/create', 'participants/create')->name('participants.create');
    // Route::get('participants', [ParticipantsController::class, 'index'])->name('participants.index');
    
});

Route::post('participants/store', [ParticipantController::class, 'store'])->name('participants.store');
Route::get('participants/list', [ParticipantController::class, 'index'])->name('participants.index')->middleware(['auth', 'verified']);

require __DIR__.'/settings.php';
