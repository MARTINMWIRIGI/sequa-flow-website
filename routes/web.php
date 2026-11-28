<?php

use Illuminate\Support\Facades\Route;

Route::get('/sitemap.xml', function () {
    $urls = [
        '/', '/about', '/products', '/services', '/partners', '/contact',
        '/solutions/maya-school-transport', '/solutions/transport-management',
        '/solutions/fleet-fuel-management', '/solutions/sequapass-visitor-management',
        '/solutions/smart-security-systems', '/solutions/business-automation',
    ];
    $xml = '<?xml version="1.0" encoding="UTF-8"?>';
    $xml .= '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">';
    foreach ($urls as $path) {
        $xml .= '<url><loc>' . e(url($path)) . '</loc><changefreq>monthly</changefreq></url>';
    }
    $xml .= '</urlset>';
    return response($xml, 200)->header('Content-Type', 'application/xml; charset=UTF-8');
})->name('sitemap');

Route::view('/', 'home')->name('home');
Route::view('/about', 'about')->name('about');
Route::view('/products', 'solutions')->name('products');
Route::view('/services', 'platforms')->name('services');
Route::view('/partners', 'partners')->name('partners');
Route::view('/contact', 'contact')->name('contact');

Route::view('/solutions/maya-school-transport', 'solutions.maya')->name('solutions.maya');
Route::view('/solutions/transport-management', 'solutions.transport')->name('solutions.transport');
Route::view('/solutions/fleet-fuel-management', 'solutions.fleet')->name('solutions.fleet');
Route::view('/solutions/sequapass-visitor-management', 'solutions.sequapass')->name('solutions.sequapass');
Route::view('/solutions/smart-security-systems', 'solutions.security')->name('solutions.security');
Route::view('/solutions/business-automation', 'solutions.automation')->name('solutions.automation');

require __DIR__ . '/settings.php';
require __DIR__ . '/auth.php';
