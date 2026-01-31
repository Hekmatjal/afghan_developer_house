import React from 'react'


import AboutImg from '../../assets/images/computer.jpg';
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
        <section className='section-1'>


          <div className='hero d-flex align-items-center'>
            <div className="container-fluid">
              <div className="text-center">
                <span>Welcome to Afghan Developer House</span>
                <h1>Building the Future of Your Business <br />(Afghan Developer House)</h1>
                <p>From strategy to execution, we elevate your brand and maximize impact. <br />Join us and succeed.</p>

                <div className="button-groups">
                  <button className='btn btn-primary'>Hire US</button>
                  <a href={CV} target='__blank' className='btn btn-secondary'>View CV</a>
                </div>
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
      </main>


      <Footer />

    </>

  );
}

export default Home