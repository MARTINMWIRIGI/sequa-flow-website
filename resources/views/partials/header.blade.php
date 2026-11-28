<!DOCTYPE html>
<html lang="en">

<head>
    <!-- ========== Meta Tags ========== -->
    <meta charset="utf-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <!-- Meta details for the website -->
    <meta name="title" content="SequaFlow - Smart Security & Digital Monitoring Solutions in Kenya">
    <meta name="description" content="SequaFlow by Sequa Ltd offers advanced security systems including visitor management, biometric access, remote monitoring, and smart tracking solutions for homes, businesses, schools, hospitals, and events.">
    <meta name="keywords" content="SequaFlow, Sequa Ltd, smart security, visitor management, biometric systems, QR access, remote monitoring, business monitoring, school tracking, Kenya">
    <meta name="author" content="Sequa Ltd">

    <!-- Open Graph / Facebook -->
    <meta property="og:title" content="SequaFlow - Smart Security & Digital Monitoring Solutions in Kenya">
    <meta property="og:description" content="Experience next-generation security with SequaFlow. From homes to businesses, we provide smart monitoring, visitor management, biometric systems, and real-time control solutions.">

    <!-- Twitter -->
    <meta name="twitter:title" content="SequaFlow - Smart Security & Digital Monitoring Solutions in Kenya">
    <meta name="twitter:description" content="SequaFlow delivers innovative digital security solutions including visitor booking, biometric access, and real-time monitoring across multiple sectors.">

    <!-- Page Title -->
    <title>{{ ucfirst(request()->route()?->getName() ?? 'SequaFlow') }} | SequaFlow</title>

    <!-- ========== Favicon Icon ========== -->
    <link rel="shortcut icon" href="img/favicon.jpg" type="image/x-icon">

    <!-- ========== Start Stylesheet ========== -->
    <link href="css/bootstrap.min.css" rel="stylesheet">
    <link href="css/font-awesome.min.css" rel="stylesheet">
    <link href="css/magnific-popup.css" rel="stylesheet">
    <link href="css/flaticon-set.css" rel="stylesheet">
    <link href="css/swiper-bundle.min.css" rel="stylesheet">
    <link href="css/animate.min.css" rel="stylesheet">
    <link href="css/validnavs.css" rel="stylesheet">
    <link href="css/helper.css" rel="stylesheet">
    <link href="css/unit-test.css" rel="stylesheet">
    <link href="css/shop.css" rel="stylesheet">
    <link href="css/style_1.css" rel="stylesheet">
    <link href="css/style.css" rel="stylesheet">
    <!-- ========== End Stylesheet ========== -->

    <!--[if lte IE 9]>
        <p class="browserupgrade">You are using an <strong>outdated</strong> browser. Please <a href="https://browsehappy.com/">upgrade your browser</a> to improve your experience and security.</p>
    <![endif]-->
    <style>
        li .active {
            color: green;
            border-bottom: solid 2px;
        }
    </style>

</head>

<body>

    <!-- Start Preloader 
    ============================================= -->
    <div id="preloader">
        <div id="Inuka-preloader" class="Inuka-preloader">
            <div class="animation-preloader">
                <div class="spinner"></div>
            </div>
            <div class="loader">
                <div class="row">
                    <div class="col-3 loader-section section-left">
                        <div class="bg"></div>
                    </div>
                    <div class="col-3 loader-section section-left">
                        <div class="bg"></div>
                    </div>
                    <div class="col-3 loader-section section-right">
                        <div class="bg"></div>
                    </div>
                    <div class="col-3 loader-section section-right">
                        <div class="bg"></div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!-- End Preloader -->

    <!-- Start Header Top 
    ============================================= -->
    <div class="top-bar-area top-bar-style-one bg-dark text-light">
        <div class="container">
            <div class="row align-center">
                <div class="col-lg-8">
                    <ul class="item-flex">
                        <li>
                            <i class="fas fa-shield-alt"></i> SequaHome
                        </li>
                        <li>
                            <i class="fas fa-video"></i> SequaHouse
                        </li>
                        <li>
                            <i class="fas fa-qrcode"></i> SequaPass
                        </li>
                    </ul>
                </div>
                <div class="col-lg-4 text-end">
                    <div class="social">
                        <ul>
                            <li>
                                <a href="#">
                                    <i class="fab fa-facebook-f"></i>
                                </a>
                            </li>
                            <li>
                                <a href="#">
                                    <i class="fab fa-instagram"></i>
                                </a>
                            </li>
                            <li>
                                <a href="#">
                                    <i class="fab fa-youtube"></i>
                                </a>
                            </li>
                            <li>
                                <a href="#">
                                    <i class="fab fa-linkedin-in"></i>
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!-- End Header Top -->

    <!-- Header 
    ============================================= -->
    <header>
        <!-- Start Navigation -->
        <nav class="navbar mobile-sidenav inc-shape navbar-sticky navbar-default validnavs dark">

            <div class="container d-flex justify-content-between align-items-center">


                <div class="navbar-brand-left">
                    <!-- Start Header Navigation -->
                    <div class="navbar-header">
                        <button type="button" class="navbar-toggle" data-toggle="collapse" data-target="#navbar-menu">
                            <i class="fa fa-bars"></i>
                        </button>
                        <a class="navbar-brand" href="/">
                            <img src="img/logo.png" class="logo" alt="Logo">
                        </a>
                    </div>
                    <!-- End Header Navigation -->
                </div>

                <!-- Collect the nav links, forms, and other content for toggling -->
                <div class="collapse navbar-collapse" id="navbar-menu">

                    <img src="img/logo.png" alt="Logo">
                    <button type="button" class="navbar-toggle" data-toggle="collapse" data-target="#navbar-menu">
                        <i class="fa fa-times"></i>
                    </button>

                    <ul class="nav navbar-nav navbar-right" data-in="fadeInDown" data-out="fadeOutUp">
                        <li>
                            <a href="/" class="{{Route::is('home') ? 'active' : ''}}">Home</a>
                        </li>
                        <li>
                            <a href="/about" class="{{Route::is('about') ? 'active' : ''}}">About Sequa</a>
                        </li>
                        <li>
                            <a href="/products" class="{{Route::is('products') ? 'active' : ''}}">Solutions</a>
                        </li>
                        <li>
                            <a href="/services" class="{{Route::is('services') ? 'active' : ''}}">Platforms</a>
                        </li>
                        <li>
                            <a href="/partners" class="{{Route::is('partners') ? 'active' : ''}}">Partners</a>
                        </li>
                        <li>
                            <a href="/contact" class="{{Route::is('contact') ? 'active' : ''}}">Contact</a>
                        </li>
                    </ul>
                </div><!-- /.navbar-collapse -->

                <div class="attr-right">
                    <!-- Start Atribute Navigation -->
                    <div class="attr-nav">
                        <ul>
                            <li class="button"><a href="/login">Login</a></li>
                        </ul>
                    </div>
                    <!-- End Atribute Navigation -->

                </div>

                <!-- Main Nav -->
            </div>
            <!-- Overlay screen for menu -->
            <div class="overlay-screen"></div>
            <!-- End Overlay screen for menu -->

        </nav>
        <!-- End Navigation -->
    </header>
    <!-- End Header -->