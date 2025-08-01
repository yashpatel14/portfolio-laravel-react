<?php

use App\Http\Controllers\BlogController;
use App\Models\Blog;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
    Route::get('blog',[BlogController::class, 'index'])->name('blog');
    Route::get('blog/create',[BlogController::class, 'create'])->name('blog.create');
    Route::post('blog/store',[BlogController::class, 'store'])->name('blog.store');
    Route::get('blog/edit/{id}',[BlogController::class, 'edit'])->name('blog.edit');
    Route::post('blog/update/{id}',[BlogController::class, 'update'])->name('blog.update');
    Route::delete('blog/{id}', [BlogController::class, 'destroy'])->name('blog.destroy');

});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
