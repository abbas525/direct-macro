class AppHeader extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
             <header class="header-with-topbar">
        <div
            class="top-bar bg-light-gray border-bottom border-color-black-transparent d-none d-md-inline-block padding-35px-lr md-no-padding-lr">
            <div class="container nav-header-container">
                <div class="d-flex flex-wrap align-items-center">
                    <div class="col-12 text-center text-sm-start col-sm-auto me-auto ps-lg-0">
                        <ul class="social-icon padding-5px-tb">
                            <li><a class="text-black-hover" href="https://www.facebook.com/DirectMacro/"
                                    target="_blank"><i class="fa-brands fa-facebook-f"></i></a></li>
                            <li><a class="text-black-hover" href="https://www.linkedin.com/company/direct-macro-inc/"
                                    target="_blank"><i class="fa-brands fa-linkedin"></i></a></li>
                            <li><a class="text-black-hover" href="https://www.instagram.com/directmacro/"
                                    target="_blank"><i class="fa-brands fa-instagram"></i></a></li>
                            <li><a class="text-black-hover" href="https://www.pinterest.com/directmacroinc/"
                                    target="_blank"><i class="fa-brands fa-pinterest"></i></a></li>
                        </ul>
                    </div>
                    <div class="col-auto d-none d-sm-block text-end px-lg-0 font-size-0">
                        <div class="top-bar-contact">
                            <span class="top-bar-contact-list">
                                <i class="feather icon-feather-phone-call icon-extra-small text-extra-dark-gray"></i>
                                <a href="tel:(855) 483-7810ss"> (855) 483-7810 </a>
                            </span>
                            <span class="top-bar-contact-list d-none d-md-inline-block no-border-right pe-0">
                                <i class="feather icon-feather-map-pin icon-extra-small text-extra-dark-gray"></i>
                                Florida, Texas US,
                                Stockport, UK
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <nav
            class="navbar navbar-expand-lg top-space  bg-white header-light fixed-top navbar-boxed header-reverse-scroll">
            <div class="container nav-header-container">
                <div class="col-6 col-lg-2 me-auto ps-lg-0">
                    <a class="navbar-brand" href="index.html">
                        <img src="images/dm-logo.png" data-at2x="images/dm-logo.png" class="default-logo" alt="">
                        <img src="images/dm-logo.png" data-at2x="images/dm-logo.png" class="alt-logo black" alt="">
                        <img src="images/dm-logo.png" data-at2x="images/dm-logo.png" class="mobile-logo" alt="">
                    </a>
                </div>
                <div class="col-auto menu-order px-lg-0">
                    <button class="navbar-toggler float-end" type="button" data-bs-toggle="collapse"
                        data-bs-target="#navbarNav" aria-controls="navbarNav" aria-label="Toggle navigation">
                        <span class="navbar-toggler-line"></span>
                        <span class="navbar-toggler-line"></span>
                        <span class="navbar-toggler-line"></span>
                        <span class="navbar-toggler-line"></span>
                    </button>
                    <div class=" collapse navbar-collapse justify-content-center" id="navbarNav">
                        <ul class="navbar-nav alt-font">
                            <li class="nav-item dropdown megamenu">
                                <a href="about-us.html" class="nav-link">About</a>
                            </li>
                            <li class="nav-item dropdown megamenu">
                                <a href="services.html" class="nav-link">Services</a>
                            </li>
                            <li class="nav-item dropdown megamenu">
                                <a href="contact.html" class="nav-link">Contact</a>
                            </li>
                            <li class="nav-item dropdown megamenu">
                                <a href="faq.html" class="nav-link">Faq</a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </nav>
    </header>
        `
    }
}
window.customElements.define('site-header', AppHeader)