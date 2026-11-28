@include('partials.header')
@include('partials.breadcrumb', [
'headerName'=>'Contact us'
])

<!-- Start Contact Us 
    ============================================= -->
<div class="contact-area contact-page overflow-hidden bg-gray default-padding">
    <div class="container">
        <div class="row align-center">

            <div class="col-tact-stye-one col-xl-7 col-lg-7">
                <div class="contact-form-style-one mb-md-50">
                    <img src="images/10.png" alt="Image Not Found">
                    <h5 class="sub-title">Need Assistance?</h5>
                    <h2 class="heading">Send us a message</h2>

                    <form action="assets/mail/contact.php" method="POST" class="contact-form contact-form">
                        <div class="row">
                            <div class="col-lg-12">
                                <div class="form-group">
                                    <input class="form-control" id="name" name="name" placeholder="Name" type="text">
                                    <span class="alert-error"></span>
                                </div>
                            </div>
                        </div>

                        <div class="row">
                            <div class="col-lg-6">
                                <div class="form-group">
                                    <input class="form-control" id="email" name="email" placeholder="Email*" type="email">
                                    <span class="alert-error"></span>
                                </div>
                            </div>
                            <div class="col-lg-6">
                                <div class="form-group">
                                    <input class="form-control" id="phone" name="phone" placeholder="Phone" type="text">
                                    <span class="alert-error"></span>
                                </div>
                            </div>
                        </div>

                        <div class="row">
                            <div class="col-lg-12">
                                <div class="form-group comments">
                                    <textarea class="form-control" id="comments" name="comments" placeholder="Tell us about your security needs *"></textarea>
                                </div>
                            </div>
                        </div>

                        <div class="row">
                            <div class="col-lg-12">
                                <button type="submit" name="submit" id="submit">
                                    <i class="fa fa-paper-plane"></i> Send Message
                                </button>
                            </div>
                        </div>

                        <!-- Alert Message -->
                        <div class="col-lg-12 alert-notification">
                            <div id="message" class="alert-msg"></div>
                        </div>
                    </form>
                </div>
            </div>

            <div class="col-tact-stye-one col-xl-5 col-lg-5 pl-80 pl-md-15 pl-xs-15">
                <div class="contact-style-one-info">
                    <h2>
                        Contact
                        <span>
                            Information
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 150" preserveAspectRatio="none">
                                <path d="M14.4,111.6c0,0,202.9-33.7,471.2,0c0,0-194-8.9-397.3,24.7c0,0,141.9-5.9,309.2,0" style="animation-play-state: running;"></path>
                            </svg>
                        </span>
                    </h2>

                    <p>
                        We’re here to help you secure and streamline your operations. Reach out to SequaFlow for product inquiries, deployments, or partnership opportunities.
                    </p>

                    <ul>
                        <li>
                            <div class="content">
                                <h5 class="title">Call us on</h5>
                                <a href="tel:+254748144434">+254 748 144 434</a>
                            </div>
                        </li>

                        <li>
                            <div class="info">
                                <h5 class="title">Our Location</h5>
                                <p>
                                    Nairobi, Kenya <br> Sequa Ltd Headquarters
                                </p>
                            </div>
                        </li>

                        <li>
                            <div class="info">
                                <h5 class="title">Official Email</h5>
                                <a href="mailto:info@sequaflow.com">info@sequaflow.com</a>
                            </div>
                        </li>
                    </ul>

                </div>
            </div>

        </div>
    </div>
</div>
<!-- End Contact -->
@include('partials.footer')