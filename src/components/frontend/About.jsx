import React from 'react'
import Header from '../common/Header'
import Footer from '../common/Footer';
import AboutPageImg from '../../assets/images/computer.jpg';

const About = () => {
  return (
    <>
      <Header></Header>
      <main>

        <section class="about-section py-5">
          <div class="container">
            <div class="row align-items-center">


              <div class="col-md-6 mb-4 mb-md-0">
                <span class="about-tag">About Us</span>
                <h2 class="about-title mt-2">Afghan Developer House</h2>
                <p class="about-text">
                  Afghan Developer House is a modern technology company dedicated to building
                  innovative digital solutions for businesses, organizations, and startups.
                </p>
                <p class="about-text">
                  We specialize in web development, mobile applications, system design, and
                  digital strategies that help businesses grow and succeed in the digital world.
                </p>
                <p class="about-text">
                  Our mission is to transform ideas into powerful, scalable, and secure solutions
                  that create real impact.
                </p>

                <a href="contact" class="btn btn-primary mt-3">Get in Touch</a>
              </div>

              <div class="col-md-6 text-center">
                <img src={AboutPageImg} alt="Afghan Developer House" class="img-fluid about-img" />
              </div>

            </div>
          </div>
        </section>


      </main>

      <Footer />
    </>
  )
}

export default About