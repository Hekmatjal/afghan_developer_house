import React from 'react'
import Header from '../common/Header'
import Footer from '../common/Footer'

const Contact = () => {
    return (
        <>
            <Header />

            <section class="contact-section py-5">
                <div class="container">


                    <div class="row text-center mb-5">
                        <div class="col">
                            <span class="contact-tag">Contact Us</span>
                            <h2 class="contact-title mt-2">Get in Touch with Afghan Developer House</h2>
                            <p class="contact-subtitle">
                                Have a project in mind? Let’s talk and build something great together.
                            </p>
                        </div>
                    </div>

                    <div class="row g-4 align-items-stretch">


                        <div class="col-md-5">
                            <div class="contact-info-box h-100">
                                <h4>Contact Information</h4>
                                <p>Reach out to us through any of the following channels.</p>

                                <ul class="contact-info list-unstyled mt-4">
                                    <li>
                                        <i class="fas fa-location-dot"></i>
                                        <span>Afghanistan / Remote Worldwide</span>
                                    </li>
                                    <li>
                                        <i class="fas fa-envelope"></i>
                                        <span>hekmat.web.af@gmail.com</span>
                                    </li>
                                    <li>
                                        <i class="fas fa-phone"></i>
                                        <span>+93 781 845 006</span>
                                    </li>
                                </ul>

                                <div class="social-icons mt-4">
                                    <a href="#"><i class="fab fa-facebook-f"></i></a>
                                    <a href="#"><i class="fab fa-linkedin-in"></i></a>
                                    <a href="#"><i class="fab fa-github"></i></a>
                                    <a href="#"><i class="fab fa-twitter"></i></a>
                                </div>
                            </div>
                        </div>

                        <div class="col-md-7">
                            <div class="contact-form-box h-100">
                                <form>
                                    <div class="row g-3">
                                        <div class="col-md-6">
                                            <input type="text" class="form-control" placeholder="Your Name" required />
                                        </div>
                                        <div class="col-md-6">
                                            <input type="email" class="form-control" placeholder="Your Email" required />
                                        </div>
                                        <div class="col-12">
                                            <input type="text" class="form-control" placeholder="Subject" />
                                        </div>
                                        <div class="col-12">
                                            <textarea class="form-control" rows="5" placeholder="Your Message" required></textarea>
                                        </div>
                                        <div class="col-12">
                                            <button type="submit" class="btn btn-primary w-100">
                                                Send Message
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>

                    </div>
                </div>
            </section>



            <Footer />
        </>

    )
}

export default Contact