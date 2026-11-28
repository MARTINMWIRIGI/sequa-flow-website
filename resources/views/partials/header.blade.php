<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#071a2b">
    <meta name="author" content="Sequa Limited">
    <meta name="robots" content="index,follow,max-image-preview:large">
    <title>@yield('title', 'Sequa | Smart Transport, Fleet & Visitor Management Systems in Kenya')</title>
    <meta name="description" content="@yield('description', 'Sequa helps schools and businesses in Kenya manage transport, fleets, fuel, visitors and security with connected digital solutions. Explore Maya and SequaPass.')">
    <link rel="canonical" href="@yield('canonical', url()->current())">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="Sequa">
    <meta property="og:title" content="@yield('og_title', 'Sequa | Making homes and businesses safer and smarter')">
    <meta property="og:description" content="@yield('og_description', 'Connected transport, fleet, fuel, visitor management and smart security solutions for organisations in Kenya.')">
    <meta property="og:url" content="{{ url()->current() }}">
    <meta property="og:image" content="https://sequaflow.com/img/logo.png">
    <meta name="twitter:card" content="summary_large_image">
    <link rel="icon" href="{{ asset('favicon.ico') }}">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="{{ asset('css/sequa-redesign.css') }}">
    <script type="application/ld+json">{!! json_encode(['@context' => 'https://schema.org', '@type' => 'Organization', 'name' => 'Sequa Limited', 'url' => 'https://sequaflow.com/', 'email' => 'info@sequaflow.com', 'telephone' => '+254748144434', 'address' => ['@type' => 'PostalAddress', 'addressLocality' => 'Nairobi', 'addressCountry' => 'KE']], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) !!}</script>
    @stack('head')
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
<div class="topline"><div class="wrap topline-inner"><span>SEQUA LIMITED <i></i> KENYA</span><span>Connected systems. Clearer operations.</span><a href="mailto:info@sequaflow.com">info@sequaflow.com</a></div></div>
<header class="site-header">
    <div class="wrap nav-wrap">
        <a class="brand" href="{{ route('home') }}" aria-label="Sequa home">
            <img src="{{ asset('images/logo.png') }}" alt="Sequa logo" onerror="this.style.display='none'">
            <span>SEQUA<small>SMARTER CONNECTED SOLUTIONS</small></span>
        </a>
        <button class="menu-toggle" aria-label="Open navigation" aria-expanded="false" aria-controls="main-nav"><b></b><b></b><b></b></button>
        <nav id="main-nav" class="main-nav" aria-label="Main navigation">
            <a href="{{ route('home') }}">Home</a>
            <a href="{{ route('about') }}">About</a>
            <div class="nav-drop"><a href="{{ route('solutions') }}">Solutions <span>⌄</span></a><div class="drop-menu">
                <a href="{{ url('/school-transport-management-system') }}">School Transport – Maya</a>
                <a href="{{ url('/transport-management-system') }}">Transport Management</a>
                <a href="{{ url('/fleet-fuel-management-system') }}">Fleet Fuel Management</a>
                <a href="{{ url('/visitor-management-system') }}">Visitor Management – SequaPass</a>
                <a href="{{ url('/smart-security-systems') }}">Smart Security Systems</a>
                <a href="{{ url('/business-automation') }}">Business Automation</a>
            </div></div>
            <a href="{{ route('platforms') }}">Platforms</a>
            <a href="{{ route('partners') }}">Partners</a>
            <a class="nav-cta" href="{{ route('contact') }}">Talk to our team <span>↗</span></a>
        </nav>
    </div>
</header>
