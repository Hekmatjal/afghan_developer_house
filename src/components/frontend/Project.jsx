import React from 'react'
import Projectone from '../../assets/images/computer4.jpg';
import Projecttwo from '../../assets/images/projecttwo.jpg';
import ProjectThree from '../../assets/images/projectthree.jpg';
import Header from '../common/Header';
import Footer from '../common/Footer';
const Project = () => {
    return (

        <>

            <Header />

            <section class="projects-section py-5">
                <div class="container">


                    <div class="row text-center mb-5">
                        <div class="col">
                            <span class="projects-tag">Our Projects</span>
                            <h2 class="projects-title mt-2">Some of Our Recent Work</h2>
                            <p class="projects-subtitle">
                                We deliver high-quality digital products that help businesses grow and succeed.
                            </p>
                        </div>
                    </div>


                    <div class="row mb-4">
                        <div class="col text-center">
                            <div class="btn-group">
                                <button class="btn btn-outline-primary active">All</button>
                                <button class="btn btn-outline-primary">Web</button>
                                <button class="btn btn-outline-primary">Mobile</button>
                                <button class="btn btn-outline-primary">Systems</button>
                            </div>
                        </div>
                    </div>


                    <div class="row g-4">


                        <div class="col-md-4">
                            <div class="project-card">
                                <img src={Projectone} alt="Project" class="img-fluid" />
                                <div class="project-content">
                                    <span>Web Application</span>
                                    <h5>Business Management System</h5>
                                    <p>
                                        A scalable web-based system designed to streamline business operations.
                                    </p>
                                    <a href="#" class="project-link">
                                        View Details <i class="fas fa-arrow-right"></i>
                                    </a>
                                </div>
                            </div>
                        </div>


                        <div class="col-md-4">
                            <div class="project-card">
                                <img src={Projecttwo} alt="Project" class="img-fluid" />
                                <div class="project-content">
                                    <span>Mobile App</span>
                                    <h5>E-Commerce Mobile Application</h5>
                                    <p>
                                        A modern mobile app for online shopping with secure payment integration.
                                    </p>
                                    <a href="#" class="project-link">
                                        View Details <i class="fas fa-arrow-right"></i>
                                    </a>
                                </div>
                            </div>
                        </div>


                        <div class="col-md-4">
                            <div class="project-card">
                                <img src={Projectone} alt="Project" class="img-fluid" />
                                <div class="project-content">
                                    <span>System Development</span>
                                    <h5>Enterprise Resource Planning</h5>
                                    <p>
                                        A complete ERP solution tailored for enterprise-level businesses.
                                    </p>
                                    <a href="#" class="project-link">
                                        View Details <i class="fas fa-arrow-right"></i>
                                    </a>
                                </div>
                            </div>
                        </div>

                    </div>

                </div>
            </section>

            <Footer />
        </>
    );
}

export default Project