import React from 'react'
import Header from '../common/Header'
import Footer from '../common/Footer';
import blogone from '../../assets/images/laravel.webp';
import blogsecond from '../../assets/images/mobile.jpg';
import blogthree from '../../assets/images/pexels-pixabay-220453.jpg';

const Blog = () => {
  return (
    <>
      <Header></Header>




      <section class="blog-section py-5">
        <div class="container">


          <div class="row text-center mb-5">
            <div class="col">
              <span class="blog-tag">Our Blog</span>
              <h2 class="blog-title mt-2">Latest Insights & Articles</h2>
              <p class="blog-subtitle">
                Read our latest articles on technology, development, and digital innovation.
              </p>
            </div>
          </div>

          {/* <!-- Blog Grid --> */}
          <div class="row g-4">
            {/*  */}
            {/* <!-- Blog Card --> */}
            <div class="col-md-4">
              <div class="blog-card">
                <img src={blogone} alt="Blog" />
                <div class="blog-content">
                  <span class="blog-category">Web Development</span>
                  <h5>Modern Laravel & React Best Practices</h5>
                  <p>
                    Learn how to build scalable and maintainable applications using
                    Laravel and React.
                  </p>
                  <div class="blog-meta">
                    <span><i class="far fa-calendar"></i> Mar 30, 2025</span>
                    <a href="#" class="blog-link">Read More</a>
                  </div>
                </div>
              </div>
            </div>

            <div class="col-md-4">
              <div class="blog-card">
                <img src={blogsecond} alt="Blog" />
                <div class="blog-content">
                  <span class="blog-category">Mobile Development</span>
                  <h5>Building High-Performance Mobile Apps</h5>
                  <p>
                    Discover strategies for creating fast, secure, and user-friendly
                    mobile applications.
                  </p>
                  <div class="blog-meta">
                    <span><i class="far fa-calendar"></i> Feb 18, 2025</span>
                    <a href="#" class="blog-link">Read More</a>
                  </div>
                </div>
              </div>
            </div>


            <div class="col-md-4">
              <div class="blog-card">
                <img src={blogthree} alt="Blog" />
                <div class="blog-content">
                  <span class="blog-category">Tech Insights</span>
                  <h5>Why Every Business Needs Digital Transformation</h5>
                  <p>
                    Explore how digital transformation helps businesses stay competitive
                    in today’s market.
                  </p>
                  <div class="blog-meta">
                    <span><i class="far fa-calendar"></i> Jan 05, 2025</span>
                    <a href="#" class="blog-link">Read More</a>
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

export default Blog