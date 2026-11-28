<!doctype html>
<html lang="en-KE">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#071b35">
    <title>@yield('title', 'SequaFlow | Safer, Smarter Homes & Businesses')</title>
    <meta name="description" content="@yield('meta_description', 'SequaFlow by Sequa Limited delivers school transport, fleet and fuel management, visitor management and smart security solutions in Kenya.')">
    <meta name="robots" content="index,follow,max-image-preview:large">
    <link rel="canonical" href="{{ url()->current() }}">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="SequaFlow">
    <meta property="og:title" content="@yield('og_title', 'SequaFlow | Making Homes and Businesses Safer and Smarter')">
    <meta property="og:description" content="@yield('meta_description', 'Technology-led transport, visitor management and security solutions for organisations in Kenya.')">
    <meta property="og:url" content="{{ url()->current() }}">
    <link rel="icon" href="{{ asset('img/favicon.jpg') }}" type="image/jpeg">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <link href="{{ asset('css/bootstrap.min.css') }}" rel="stylesheet">
    <link href="{{ asset('css/font-awesome.min.css') }}" rel="stylesheet">
    <link href="{{ asset('css/sequaflow-redesign.css') }}" rel="stylesheet">
    @stack('head')
</head>
<body>
<a class="skip-link" href="#main-content">Skip to content</a>
<div class="utility-bar"><div class="container utility-inner"><span><i class="fa fa-map-marker"></i> Built for homes, schools and businesses in Kenya</span><span><a href="mailto:info@sequaflow.com"><i class="fa fa-envelope"></i> info@sequaflow.com</a><a href="tel:+254748144434"><i class="fa fa-phone"></i> +254 748 144 434</a></span></div></div>
<header class="site-header"><nav class="container nav-wrap" aria-label="Main navigation">
    <a class="brand" href="{{ route('home') }}"><img src="{{ asset('img/logo.png') }}" alt="SequaFlow" onerror="this.style.display='none'"><span>SEQUA<span>FLOW</span></span></a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="main-nav" aria-label="Open navigation"><i class="fa fa-bars"></i></button>
    <div class="main-nav" id="main-nav"><a href="{{ route('home') }}" @class(['current'=>request()->routeIs('home')])>Home</a><a href="{{ route('about') }}" @class(['current'=>request()->routeIs('about')])>About</a><a href="{{ route('products') }}" @class(['current'=>request()->routeIs('products') || request()->routeIs('solutions.*')])>Solutions</a><a href="{{ route('services') }}" @class(['current'=>request()->routeIs('services')])>Platforms</a><a href="{{ route('partners') }}" @class(['current'=>request()->routeIs('partners')])>Partner with us</a><a href="{{ route('contact') }}" class="nav-cta">Talk to our team <i class="fa fa-arrow-right"></i></a></div>
</nav></header>
<main id="main-content">@yield('content')</main>
<footer class="site-footer"><div class="container footer-grid"><div class="footer-brand"><a class="brand brand-light" href="{{ route('home') }}"><span>SEQUA<span>FLOW</span></span></a><p>Making homes and businesses safer and smarter through practical technology for transport, access, security and operations.</p><p class="footer-tag">A Sequa Limited platform</p></div><div><h3>Solutions</h3><a href="{{ route('solutions.maya') }}">Maya School Transport</a><a href="{{ route('solutions.transport') }}">Transport Management</a><a href="{{ route('solutions.fleet') }}">Fleet & Fuel Management</a><a href="{{ route('solutions.sequapass') }}">SequaPass Visitor Management</a><a href="{{ route('solutions.security') }}">Smart Security Systems</a></div><div><h3>Explore</h3><a href="{{ route('about') }}">About SequaFlow</a><a href="{{ route('products') }}">All Solutions</a><a href="{{ route('services') }}">Platforms</a><a href="{{ route('partners') }}">Partner with us</a><a href="{{ route('contact') }}">Contact</a></div><div><h3>Get in touch</h3><a href="mailto:info@sequaflow.com">info@sequaflow.com</a><a href="tel:+254748144434">+254 748 144 434</a><a href="https://wa.me/254748144434" target="_blank" rel="noopener">WhatsApp our team <i class="fa fa-external-link"></i></a><span>Nairobi, Kenya</span></div></div><div class="container footer-bottom"><span>© {{ date('Y') }} Sequa Limited. All rights reserved.</span><span>Safer journeys. Smarter operations. Better visibility.</span></div></footer>
<script src="{{ asset('js/sequaflow-redesign.js') }}" defer></script>
@stack('scripts')
</body></html>
