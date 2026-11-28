@extends('layouts.site')
@section('title', 'Sequa | School Transport, Fleet Fuel & Visitor Management Systems in Kenya')
@section('description', 'Discover Sequa digital solutions in Kenya: Maya School Transport Management System, transport and fleet management, fleet fuel management, SequaPass visitor management and smart security systems.')
@section('og_title', 'Sequa | Making homes and businesses safer and smarter')
@section('og_description', 'Smarter school transport, fleet fuel oversight, visitor management and security solutions for Kenya.')

@section('content')
<main id="main">
<section class="hero">
    <div class="hero-grid"></div><div class="hero-orb orb-one"></div><div class="hero-orb orb-two"></div>
    <div class="wrap hero-layout">
        <div class="hero-copy">
            <div class="eyebrow"><span class="eyebrow-line"></span> SMARTER CONNECTED SOLUTIONS <span class="eyebrow-tag">KENYA</span></div>
            <h1>Make every journey, <em>entry</em> and operation count.</h1>
            <p class="hero-lead">Technology that helps schools move with confidence, businesses stay in control and spaces become safer. One connected approach. Real-world solutions.</p>
            <div class="hero-actions"><a class="btn btn-primary" href="{{ route('solutions') }}">Explore our solutions <span>↗</span></a><a class="btn btn-ghost" href="{{ route('contact') }}">Talk to Sequa <span>→</span></a></div>
            <div class="hero-proof"><span class="proof-icon">✳</span><span><strong>Built around your operations</strong><small>Practical digital systems for schools, fleets and facilities.</small></span></div>
        </div>
        <div class="hero-visual">
            <div class="visual-frame">
                <div class="visual-top"><span class="live-dot"></span> CONNECTED OPERATIONS <span class="visual-time">SEQUA / 01</span></div>
                <div class="visual-map">
                    <div class="map-lines"></div><div class="map-pin pin-a">✦</div><div class="map-pin pin-b">⌖</div><div class="map-pin pin-c">↗</div>
                    <div class="map-label label-a"><b>01</b> JOURNEY VISIBILITY</div><div class="map-label label-b"><b>02</b> ACCESS CONTROL</div>
                    <div class="route-path"></div>
                </div>
                <div class="visual-cards"><div class="mini-card"><span class="mini-icon">↗</span><span><small>TRANSPORT</small><b>Move smarter</b></span><span class="mini-arrow">↗</span></div><div class="mini-card"><span class="mini-icon orange">⌑</span><span><small>SECURITY</small><b>Stay in control</b></span><span class="mini-arrow">↗</span></div></div>
            </div>
            <div class="floating-note"><span class="note-mark">S.</span><span><b>One partner.</b><small>Connected solutions.</small></span></div>
            <div class="hero-index">01 <span>/</span> 04</div>
        </div>
    </div>
    <div class="hero-bottom wrap"><span>TRANSPORT</span><i></i><span>FLEET & FUEL</span><i></i><span>VISITOR MANAGEMENT</span><i></i><span>SMART SECURITY</span></div>
</section>

<section class="intro-section section-pad">
    <div class="wrap intro-grid"><div><p class="kicker">THE SEQUA APPROACH</p><h2>Complex operations deserve <span>clearer systems.</span></h2></div><div class="intro-copy"><p>From the school bus route to the reception desk, the fuel record to the facility entrance, the details matter. Sequa brings practical digital tools closer to the people who manage them every day.</p><a class="text-link" href="{{ route('about') }}">Get to know Sequa <span>↗</span></a></div></div>
</section>

<section class="solutions-section section-pad">
    <div class="wrap">
        <div class="section-heading"><div><p class="kicker">WHAT WE HELP YOU MANAGE</p><h2>Solutions built for <span>real operations.</span></h2></div><a class="text-link" href="{{ route('solutions') }}">View all solutions <span>↗</span></a></div>
        <div class="solution-grid">
            <a class="solution-card solution-featured" href="{{ url('/school-transport-management-system') }}"><div class="card-number">01 / EDUCATION</div><div class="card-art art-school"><div class="art-sun"></div><div class="art-road"></div><div class="art-bus">MAYA <span>● ●</span></div><div class="art-route">ROUTE VISIBILITY <b>↗</b></div></div><div class="card-body"><div><h3>School Transport Management</h3><p>Maya helps schools bring transport coordination, journey information and parent communication into clearer view.</p></div><span class="card-arrow">↗</span></div><span class="card-label">MAYA SCHOOL TRANSPORT</span></a>
            <a class="solution-card" href="{{ url('/transport-management-system') }}"><div class="card-number">02 / OPERATIONS</div><div class="card-art art-fleet"><div class="fleet-ring"></div><div class="fleet-glyph">⌁</div><div class="fleet-data">FLEET<br><b>CONTROL</b></div></div><div class="card-body"><div><h3>Transport & Fleet Management</h3><p>Coordinate vehicles, journeys and the information behind your transport operations.</p></div><span class="card-arrow">↗</span></div></a>
            <a class="solution-card" href="{{ url('/fleet-fuel-management-system') }}"><div class="card-number">03 / ACCOUNTABILITY</div><div class="card-art art-fuel"><div class="fuel-drop">◉</div><div class="fuel-bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><span>FUEL INTELLIGENCE</span></div><div class="card-body"><div><h3>Fleet Fuel Management</h3><p>Understand fuel activity, review records and strengthen fleet accountability.</p></div><span class="card-arrow">↗</span></div></a>
            <a class="solution-card" href="{{ url('/visitor-management-system') }}"><div class="card-number">04 / ACCESS</div><div class="card-art art-visitor"><div class="qr-visual"><span>▦</span><small>SEQUAPASS</small></div><div class="visitor-check">✓<small>VERIFIED</small></div></div><div class="card-body"><div><h3>Visitor Management</h3><p>SequaPass makes visitor registration, verification and entry processes more organised.</p></div><span class="card-arrow">↗</span></div><span class="card-label">SEQUAPASS</span></a>
            <a class="solution-card" href="{{ url('/smart-security-systems') }}"><div class="card-number">05 / PROTECTION</div><div class="card-art art-security"><div class="shield-shape">S</div><div class="security-scan"></div><span>SMART SECURITY</span></div><div class="card-body"><div><h3>Smart Security Systems</h3><p>Explore connected access control, surveillance and monitoring for safer environments.</p></div><span class="card-arrow">↗</span></div></a>
            <a class="solution-card" href="{{ url('/business-automation') }}"><div class="card-number">06 / TRANSFORMATION</div><div class="card-art art-automation"><div class="auto-node n1">01</div><div class="auto-node n2">02</div><div class="auto-node n3">03</div><div class="auto-line"></div><span>WORKFLOWS, CONNECTED.</span></div><div class="card-body"><div><h3>Business Automation</h3><p>Make repeatable workflows and everyday business processes easier to manage.</p></div><span class="card-arrow">↗</span></div></a>
        </div>
    </div>
</section>

<section class="feature-band">
    <div class="wrap feature-layout"><div><p class="kicker kicker-light">A CLOSER LOOK AT MAYA</p><h2>Every school journey deserves <span>better visibility.</span></h2><p>Maya School Transport Management System is designed to help schools organise transport operations and improve the flow of information between the people involved.</p><a class="btn btn-white" href="{{ url('/school-transport-management-system') }}">Explore Maya <span>↗</span></a></div><div class="feature-graphic"><div class="feature-circle circle-a"></div><div class="feature-circle circle-b"></div><div class="feature-bus">MAYA <span>● ●</span></div><div class="feature-chip chip-top">SCHOOL TRANSPORT</div><div class="feature-chip chip-bottom">JOURNEY VISIBILITY <b>↗</b></div></div></div>
</section>

<section class="platforms-section section-pad">
    <div class="wrap"><div class="section-heading"><div><p class="kicker">PURPOSEFUL PLATFORMS</p><h2>Meet the platforms <span>behind the promise.</span></h2></div><p class="heading-aside">Focused digital experiences for the people responsible for movement, access and day-to-day operations.</p></div>
    <div class="platform-row"><div class="platform-symbol maya-symbol">M</div><div class="platform-name"><small>EDUCATION & TRANSPORT</small><h3>Maya</h3></div><p>School transport management designed to support better coordination and visibility for school communities.</p><a href="{{ url('/school-transport-management-system') }}" aria-label="Explore Maya">↗</a></div>
    <div class="platform-row"><div class="platform-symbol pass-symbol">▦</div><div class="platform-name"><small>VISITOR & ACCESS MANAGEMENT</small><h3>SequaPass</h3></div><p>Digital visitor workflows for more organised registration, verification and facility entry.</p><a href="{{ url('/visitor-management-system') }}" aria-label="Explore SequaPass">↗</a></div>
    </div>
</section>

<section class="cta-section"><div class="wrap cta-inner"><div><p class="kicker kicker-light">LET'S SOLVE THE RIGHT PROBLEM</p><h2>What would you like to <em>manage better?</em></h2><p>Tell us about your school, fleet, facility or business. We’ll help you explore a practical next step.</p></div><a class="btn btn-white" href="{{ route('contact') }}">Start a conversation <span>↗</span></a></div></section>
</main>
@endsection
