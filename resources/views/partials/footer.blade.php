<footer class="site-footer">
    <div class="wrap footer-main">
        <div class="footer-brand">
            <a class="brand brand-light" href="{{ route('home') }}"><span>SEQUA<small>SMARTER CONNECTED SOLUTIONS</small></span></a>
            <p>Making homes and businesses safer and smarter through connected transport, fleet, visitor management and security solutions.</p>
            <a class="footer-email" href="mailto:info@sequaflow.com">info@sequaflow.com ↗</a>
        </div>
        <div><h3>Explore</h3><a href="{{ route('about') }}">About Sequa</a><a href="{{ route('solutions') }}">Our Solutions</a><a href="{{ route('platforms') }}">Our Platforms</a><a href="{{ route('partners') }}">Partnerships</a><a href="{{ route('contact') }}">Contact</a></div>
        <div><h3>Solutions</h3><a href="{{ url('/school-transport-management-system') }}">School Transport System</a><a href="{{ url('/transport-management-system') }}">Transport Management</a><a href="{{ url('/fleet-fuel-management-system') }}">Fleet Fuel Management</a><a href="{{ url('/visitor-management-system') }}">Visitor Management</a><a href="{{ url('/smart-security-systems') }}">Smart Security</a></div>
        <div><h3>Get in touch</h3><p>Nairobi, Kenya</p><a href="tel:+254748144434">+254 748 144 434</a><a href="mailto:info@sequaflow.com">info@sequaflow.com</a><a class="footer-contact" href="{{ route('contact') }}">Discuss your requirements <span>↗</span></a></div>
    </div>
    <div class="footer-bottom"><div class="wrap"><span>© {{ date('Y') }} Sequa Limited. All rights reserved.</span><span>Making homes and businesses safer and smarter.</span></div></div>
</footer>
<script src="{{ asset('js/sequa-site.js') }}" defer></script>
@stack('scripts')
</body>
</html>
