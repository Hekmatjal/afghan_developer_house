import React from 'react'


import AboutImg from '../../assets/images/computer.jpg';
import ServiceImage_one from '../../assets/images/projecttwo.jpg'
import ServiceImage_two from '../../assets/images/engineer-4925140_1280.jpg'
import ServiceImage_three from '../../assets/images/mobile.jpg'
import ServiceImage_four from '../../assets/images/computer-1.jpg'

import About from './About';
import CV from '../../assets/cv.pdf';
import Header from '../common/Header';
import Footer from '../common/Footer';

function Home() {
  return (

    <>
      <Header />
      <main>


        {/* The Hero Section Start*/}
        <section className="section-1">
          <div className="hero d-flex align-items-center justify-content-center">
            <div className="container text-center">
              <span className="hero-subtitle">Welcome to Afghan Developer House</span>
              <h1 className="hero-title">
                Building the Future of Your Business <br />
                <span className="highlight">(Afghan Developer House)</span>
              </h1>
              <p className="hero-text">
                From strategy to execution, we elevate your brand and maximize impact. <br />
                Join us and succeed.
              </p>

              <div className="button-groups mt-4">
                <button className="btn btn-primary btn-lg">Hire Us</button>
                <a href={CV} target="_blank" className="btn btn-outline-light btn-lg ms-3">
                  View CV
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* The Hero Section End  */}

        {/* The About Section Start */}
        {/* The About Section End */}
        <section className="section-2 py-5" id='about-section'>
          <div className="container py-5">
            <div className="row">
              <div className="col-md-6">
                <img src={AboutImg} className='w-100 border-radius-10' alt="" />
              </div>
              <div className="col-md-6 about-text">
                <span>About Us</span>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit Lorem ipsum dolor, sit amet consectetur adipisicing elit. Iste quae commodi eius cupiditate quisquam nobis quod culpa unde rem amet ducimus, veniam quo laboriosam cum sapiente quis est ipsam reprehenderit.</p>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit Lorem ipsum dolor, sit amet consectetur adipisicing elit. Velit doloremque quisquam, iusto quod eaque animi inventore maxime excepturi recusandae id ea unde quos quaerat. Quaerat cum dolor voluptatibus animi rerum....</p>

              </div>

            </div>
          </div>
        </section>

        {/* Service section code start  */}

        <section className="section-3 bg-light">
          <div className="container py-5">
            <div className="section-header text-center mb-5">
              <span>Our Services</span>
              <h2>What We Offer</h2>
              <p>
                We provide a wide range of development services, including web
                development, mobile applications, and networking solutions tailored to
                your business.
              </p>
            </div>

            <div className="row g-4">
              {[ServiceImage_one, ServiceImage_two, ServiceImage_three, ServiceImage_four].map((img, index) => (
                <div className="col-md-3 col-sm-6" key={index}>
                  <div className="service-card h-100 text-center">
                    <div className="service-image">
                      <img src={img} alt={`Service ${index + 1}`} />
                    </div>
                    <div className="service-body">
                      <h3>Web Development</h3>
                      <p>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Tenetur
                        dignissimos, omnis ducimus mollitia amet suscipit, maxime excepturi
                        ex voluptate.
                      </p>
                      <a href="#" className="btn btn-outline-primary btn-sm">
                        Read More
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-4 bg-light">
          <div className="container-fluid py-5">
            <div className="section-header text-center mb-5">
              <span>Why Choose Us</span>
              <h2>What Makes Us Different</h2>
              <p>
                We combine experience, innovation, and dedication to deliver reliable
                digital solutions that help your business grow.
              </p>
            </div>

            <div className="row">
              <div className="col-md-3 col-sm-6 mb-4">
                <div className="item h-100 shadow-sm text-center">
                  <div className="service-image">
                    <img src={ServiceImage_one} className="w-100" alt="Expert Team" />
                  </div>
                  <div className="service-body p-3">
                    <h3>Expert Team</h3>
                    <p>
                      Our skilled developers and engineers bring years of experience to
                      deliver high-quality and scalable solutions.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-md-3 col-sm-6 mb-4">
                <div className="item h-100 shadow-sm text-center">
                  <div className="service-image">
                    <img src={ServiceImage_two} className="w-100" alt="Modern Technology" />
                  </div>
                  <div className="service-body p-3">
                    <h3>Modern Technology</h3>
                    <p>
                      We use the latest tools and technologies to build fast, secure, and
                      future-ready applications.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-md-3 col-sm-6 mb-4">
                <div className="item h-100 shadow-sm text-center">
                  <div className="service-image">
                    <img src={ServiceImage_three} className="w-100" alt="Client Focused" />
                  </div>
                  <div className="service-body p-3">
                    <h3>Client-Focused Approach</h3>
                    <p>
                      We listen carefully to your needs and tailor our solutions to match
                      your business goals.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-md-3 col-sm-6 mb-4">
                <div className="item h-100 shadow-sm text-center">
                  <div className="service-image">
                    <img src={ServiceImage_four} className="w-100" alt="On-Time Delivery" />
                  </div>
                  <div className="service-body p-3">
                    <h3>On-Time Delivery</h3>
                    <p>
                      We value your time and ensure every project is delivered on
                      schedule without compromising quality.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-5 bg-light">
          <div className="container-fluid py-5">
            <div className="section-header text-center mb-5">
              <span></span>
              <h2>Our Trusted Clients</h2>
              <p>
                We are proud to collaborate with businesses and organizations that trust
                us to deliver quality digital solutions.
              </p>
            </div>

            <div className="row">
              <div className="col-md-3 col-sm-6 mb-4">
                <div className="item shadow-sm h-100">
                  <div className="service-image">
                    <img src={ServiceImage_one} className="w-100" alt="Client One" />
                  </div>
                  <div className="service-body text-center p-3">
                    <h3>Client Name One</h3>
                    <p>
                      A leading company we partnered with to build a modern and scalable
                      web platform.
                    </p>
                    <a href="#" className="btn btn-outline-primary btn-sm">
                      View Project
                    </a>
                  </div>
                </div>
              </div>

              <div className="col-md-3 col-sm-6 mb-4">
                <div className="item shadow-sm h-100">
                  <div className="service-image">
                    <img src={ServiceImage_two} className="w-100" alt="Client Two" />
                  </div>
                  <div className="service-body text-center p-3">
                    <h3>Client Name Two</h3>
                    <p>
                      We delivered a secure and high-performance solution tailored to
                      their business needs.
                    </p>
                    <a href="#" className="btn btn-outline-primary btn-sm">
                      View Project
                    </a>
                  </div>
                </div>
              </div>

              <div className="col-md-3 col-sm-6 mb-4">
                <div className="item shadow-sm h-100">
                  <div className="service-image">
                    <img src={ServiceImage_three} className="w-100" alt="Client Three" />
                  </div>
                  <div className="service-body text-center p-3">
                    <h3>Client Name Three</h3>
                    <p>
                      A successful collaboration focused on UI/UX and performance
                      optimization.
                    </p>
                    <a href="#" className="btn btn-outline-primary btn-sm">
                      View Project
                    </a>
                  </div>
                </div>
              </div>

              <div className="col-md-3 col-sm-6 mb-4">
                <div className="item shadow-sm h-100">
                  <div className="service-image">
                    <img src={ServiceImage_four} className="w-100" alt="Client Four" />
                  </div>
                  <div className="service-body text-center p-3">
                    <h3>Client Name Four</h3>
                    <p>
                      We helped this client grow their digital presence with reliable
                      technology.
                    </p>
                    <a href="#" className="btn btn-outline-primary btn-sm">
                      View Project
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>


        {/* Service section code end */}
      </main>


      <Footer />

    </>

  );
}

export default Home