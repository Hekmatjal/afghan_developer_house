import React from 'react'
import Header from '../common/Header'
import Footer from '../common/Footer'
import PersonONe from '../../assets/images/hekmat2.jpeg'
import PersonTwo from '../../assets/images/customer7.jpg'
import PersonThree from '../../assets/images/noman.jpeg'
import PersonFour from '../../assets/images/avatar-04.jpg'
const Team = () => {
    return (
        <>
            <Header />

            <section class="team-section py-5">
                <div class="container">


                    <div class="row text-center mb-5">
                        <div class="col">
                            <span class="team-tag">Our Team</span>
                            <h2 class="team-title mt-2">Meet the Experts Behind Our Success</h2>
                            <p class="team-subtitle">
                                A passionate team of developers, designers, and innovators working together.
                            </p>
                        </div>
                    </div>


                    <div class="row g-4">


                        <div class="col-md-3 col-sm-6">
                            <div class="team-card">
                                <img src={PersonONe} alt="Team Member" />
                                <div class="team-content">
                                    <h5>Hekmatullah Jalili</h5>
                                    <span>Founder & Lead Developer</span>
                                    <p>
                                        Expert in Laravel, React, and scalable system architecture.
                                    </p>
                                    <div class="team-social">
                                        <a href="#"><i class="fab fa-linkedin-in"></i></a>
                                        <a href="#"><i class="fab fa-github"></i></a>
                                        <a href="#"><i class="fab fa-twitter"></i></a>
                                    </div>
                                </div>
                            </div>
                        </div>


                        <div class="col-md-3 col-sm-6">
                            <div class="team-card">
                                <img src={PersonTwo} alt="Team Member" />
                                <div class="team-content">
                                    <h5>Fatima Rahimi</h5>
                                    <span>UI/UX Designer</span>
                                    <p>
                                        Creates clean, user-friendly, and modern interface designs.
                                    </p>
                                    <div class="team-social">
                                        <a href="#"><i class="fab fa-dribbble"></i></a>
                                        <a href="#"><i class="fab fa-behance"></i></a>
                                        <a href="#"><i class="fab fa-linkedin-in"></i></a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="col-md-3 col-sm-6">
                            <div class="team-card">
                                <img src={PersonThree} alt="Team Member" />
                                <div class="team-content">
                                    <h5>Mohammad Noman Karimi</h5>
                                    <span>Mobile App Developer</span>
                                    <p>
                                        Specializes in Android, iOS, and cross-platform solutions.
                                    </p>
                                    <div class="team-social">
                                        <a href="#"><i class="fab fa-github"></i></a>
                                        <a href="#"><i class="fab fa-linkedin-in"></i></a>
                                        <a href="#"><i class="fab fa-stack-overflow"></i></a>
                                    </div>
                                </div>
                            </div>
                        </div>


                        <div class="col-md-3 col-sm-6">
                            <div class="team-card">
                                <img src={PersonFour} alt="Team Member" />
                                <div class="team-content">
                                    <h5>Sarah Noor</h5>
                                    <span>Digital Marketing Specialist</span>
                                    <p>
                                        Helps brands grow through smart digital strategies.
                                    </p>
                                    <div class="team-social">
                                        <a href="#"><i class="fab fa-facebook-f"></i></a>
                                        <a href="#"><i class="fab fa-linkedin-in"></i></a>
                                        <a href="#"><i class="fab fa-twitter"></i></a>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>

                </div>
            </section>
            <Footer />
        </>
    )
}

export default Team