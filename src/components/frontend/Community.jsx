import React from 'react'
import Header from '../common/Header'
import Footer from '../common/Footer'
import CommunityImg from '../../assets/images/construction4.jpg';
const Community = () => {
    return (

        <>

            <Header />
            <section class="community-section py-5">
                <div class="container">


                    <div class="row text-center mb-5">
                        <div class="col">
                            <span class="community-tag">Our Community</span>
                            <h2 class="community-title mt-2">Afghan Developer House Community</h2>
                            <p class="community-subtitle">
                                A growing community of developers, designers, and tech enthusiasts
                                learning, sharing, and building together.
                            </p>
                        </div>
                    </div>


                    <div class="row text-center g-4 mb-5">
                        <div class="col-md-3 col-6">
                            <div class="community-card">
                                <i class="fas fa-users"></i>
                                <h3>5K+</h3>
                                <p>Community Members</p>
                            </div>
                        </div>
                        <div class="col-md-3 col-6">
                            <div class="community-card">
                                <i class="fas fa-code"></i>
                                <h3>120+</h3>
                                <p>Projects Built</p>
                            </div>
                        </div>
                        <div class="col-md-3 col-6">
                            <div class="community-card">
                                <i class="fas fa-chalkboard-teacher"></i>
                                <h3>50+</h3>
                                <p>Mentors</p>
                            </div>
                        </div>
                        <div class="col-md-3 col-6">
                            <div class="community-card">
                                <i class="fas fa-globe"></i>
                                <h3>20+</h3>
                                <p>Countries</p>
                            </div>
                        </div>
                    </div>


                    <div class="row align-items-center g-5">


                        <div class="col-md-6">
                            <h3 class="community-heading">Why Join Our Community?</h3>
                            <p class="community-text">
                                Afghan Developer House Community is a place where developers grow together.
                                Whether you are a beginner or a professional, you’ll find support, mentorship,
                                and real-world learning opportunities.
                            </p>
                            <ul class="community-list">
                                <li><i class="fas fa-check-circle"></i> Learn modern technologies</li>
                                <li><i class="fas fa-check-circle"></i> Get mentorship from experts</li>
                                <li><i class="fas fa-check-circle"></i> Collaborate on real projects</li>
                                <li><i class="fas fa-check-circle"></i> Build your professional network</li>
                            </ul>

                            <a href="#" class="btn btn-primary mt-3">Join the Community</a>
                        </div>


                        <div class="col-md-6 text-center">
                            <img src={CommunityImg} alt="Community" class="img-fluid community-img" />
                        </div>

                    </div>

                </div>
            </section>

            <Footer />
        </>
    )
}

export default Community