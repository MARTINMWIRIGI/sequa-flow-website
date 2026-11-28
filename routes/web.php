<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('home');
})->name('home');
Route::get('/about', function () {
    return view('about');
})->name('about');
Route::get('/services', function () {
    return view('products');
})->name('services');
Route::get('/partners', function () {
    return view('partners');
})->name('partners');
Route::get('/products', function () {
    return view('services');
})->name('products');
Route::get('/contact', function () {
    return view('contact');
})->name('contact');

require __DIR__ . '/settings.php';
require __DIR__ . '/auth.php';
