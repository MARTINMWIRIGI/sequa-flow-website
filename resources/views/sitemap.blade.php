<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
@php($pages = ['', 'about', 'solutions', 'platforms', 'partners', 'contact', 'school-transport-management-system', 'transport-management-system', 'fleet-fuel-management-system', 'visitor-management-system', 'smart-security-systems', 'business-automation'])
@foreach($pages as $page)
<url><loc>{{ url($page) }}</loc><changefreq>{{ $page === '' ? 'weekly' : 'monthly' }}</changefreq><priority>{{ $page === '' ? '1.0' : (in_array($page, ['school-transport-management-system', 'fleet-fuel-management-system', 'visitor-management-system']) ? '0.9' : '0.7') }}</priority></url>
@endforeach
</urlset>