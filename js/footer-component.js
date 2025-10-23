class AppFooter extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
             <footer class="footer-light border-top-section ">
        <div class="footer-top padding-five-tb lg-padding-eight-tb md-padding-50px-tb">
            <div class="container">
                <div class="row">
                    <!-- start footer column -->
                    <div class="col-lg-3 col-sm-6 order-sm-1 order-lg-0 md-margin-40px-bottom xs-margin-25px-bottom">
                        <a href="index.html" class="footer-logo margin-25px-bottom d-inline-block"><img
                                src="images/dm-logo.png" alt=""></a>
                        <p class="margin-30px-bottom">We provide sustainable recycling solutions for businesses and
                            individuals through innovative technology.</p>
                        <div class="social-icon-style-12">
                            <ul class="extra-small-icon">
                                <li><a class="facebook" href="https://www.facebook.com/DirectMacro/" target="_blank"><i
                                            class="fa-brands fa-facebook-f"></i></a></li>
                                <li><a class="dribbble" href="https://www.linkedin.com/company/direct-macro-inc/"
                                        target="_blank"><i class="fa-brands fa-linkedin"></i></a></li>
                                <li><a class="twitter" href="https://www.instagram.com/directmacro/" target="_blank"><i
                                            class="fa-brands fa-instagram"></i></a></li>
                                <li><a class="instagram" href="https://www.pinterest.com/directmacroinc/"
                                        target="_blank"><i class="fa-brands fa-pinterest"></i></a></li>
                            </ul>
                        </div>
                    </div>
                    <!-- end footer column -->
                    <!-- start footer column -->
                    <div
                        class="col-lg-2 offset-sm-1 col-sm-5 order-sm-2 order-lg-0 md-margin-40px-bottom xs-margin-25px-bottom">
                        <span
                            class="alt-font font-weight-500 d-block text-extra-dark-gray margin-20px-bottom xs-margin-10px-bottom">Company</span>
                        <ul>
                            <li><a href="about-us.html">About Us</a></li>
                            <li><a href="services.html">Services</a></li>
                            <li><a href="contact.html">Contact Us</a></li>
                            <li><a href="faq.html">Faqs</a></li>
                            <li><a href="blog.html">Blog</a></li>
                        </ul>
                    </div>
                    <!-- end footer column -->
                    <!-- start footer column -->
                    <div class="col xs-margin-25px-bottom">
                        <span
                            class="alt-font font-weight-500 d-block text-extra-dark-gray margin-20px-bottom xs-margin-10px-bottom">Get
                            in touch</span>
                        <p class="w-85 margin-15px-bottom">Florida, US<br>Texas, US<br>Stockport, UK</p>
                        <div><i class="feather icon-feather-phone-call icon-very-small margin-10px-right "></i><a
                                href="tel:(855) 483-7810ss"> (855) 483-7810 </a></div>
                        <div><i class="feather icon-feather-mail icon-very-small margin-10px-right "></i><a
                                href="mailto:support@directmacro.com">support@directmacro.com</a></div>
                    </div>
                    <!-- end footer column -->
                    <!-- start footer column -->
                    <div class="col-xl-3  col-lg-4 col-sm-6 order-sm-3 order-lg-0 last-paragraph-no-margin">
                        <span
                            class="alt-font font-weight-500 d-block text-extra-dark-gray margin-20px-bottom xs-margin-10px-bottom">Subscribe
                            to newsletter</span>
                        <p>Enter your email address for receiving valuable newsletters.</p>
                        <form action="#" id="newsletter-form" class="margin-15px-top">
                            <div class="newsletter-style-03 position-relative margin-25px-bottom">
                                <input class="small-input border-color-medium-gray rounded m-0" name="email"
                                    placeholder="Enter your email address" id="email" type="email">
                                <input type="hidden" name="redirect" value="">
                                <button class="btn bg-theme-primary text-white rounded-end submit" type="submit"
                                    id="submit-btn_news"><i class="feather icon-feather-mail icon-extra-small m-0"
                                        id="submit-icon"></i></button>
                                <div class="form-results rounded position-absolute alert-success" style="display: none;"
                                    id="form-results"></div>
                            </div>
                        </form>
                    </div>
                    <!-- end footer column -->
                </div>
            </div>
        </div>
        <div class="footer-bottom  border-top border-color-white-transparent">
            <div class="container">
                <div class="row align-items-center">
                    <div class="col-12 border-top border-color-black-transparent  md-margin-40px-top"></div>
                </div>
                <div class="row row-cols-1 row-cols-md-2 padding-35px-tb justify-content-center">
                    <!-- <div class="col sm-margin-10px-bottom xs-margin-15px-bottom">
                            <ul class="footer-horizontal-link d-flex flex-column flex-sm-row justify-content-sm-center justify-content-md-start">
                                <li><a href="/privacy-policy">Privacy policy</a></li>
                                <li><a href="/return-policy">Return Policy</a></li>
                                <li><a href="/terms">Terms and Conditions</a></li>
                            </ul>
                        </div> -->
                    <div class="col text-center last-paragraph-no-margin">
                        <p> DirectMacro.com &copy; 2024 All Rights Reserved.</p>
                    </div>
                </div>
            </div>
        </div>
    </footer>
        `
    }
}
window.customElements.define('site-footer', AppFooter)