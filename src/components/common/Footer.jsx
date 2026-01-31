import React from 'react'

const Footer = () => {
    return (

        <footer>
            <div className="container">
                <div className="row">
                    <div className="col-md-3">
                        <h2 className='footer-heading py-4'>Afghan Developer House</h2>
                        <p className='footer-paragraph'>Afghan Developer house is used to build new system for new generation
                            new strategy for businesses
                        </p>
                    </div>
                    <div className="col-md-3">
                        <h2 className='footer-heading py-4'>
                            Our Services
                        </h2>
                        <ul>
                            <li><a href="">Web Development</a></li>
                            <li><a href="">Web Hosting</a></li>
                            <li><a href="">Database Development</a></li>
                            <li><a href="">Mobile Application Development</a></li>
                            <li><a href="">Afilliate Marketing</a></li>
                            <li><a href="">Email Hosting</a></li>
                        </ul>

                    </div>

                    <div className="col-md-3">
                        <h2 className='footer-heading py-4'>Quick Links</h2>
                        <ol>
                            <li><a href="">Home</a></li>
                            <li><a href="">About US</a></li>
                            <li><a href="">Services</a></li>
                            <li><a href="">Projects</a></li>
                            <li><a href="">Blogs</a></li>
                            <li><a href="">Contact US</a></li>
                        </ol>

                    </div>

                    <div className="col-md-3">
                        <h2 className='footer-heading py-4'>
                            Social Media
                        </h2>
                        <div class="social-icons">
                            <a href="https://facebook.com" target="_blank"><i class="fab fa-facebook-f"></i></a>
                            <a href="https://twitter.com" target="_blank"><i class="fab fa-twitter"></i></a>
                            <a href="https://instagram.com" target="_blank"><i class="fab fa-instagram"></i></a>
                            <a href="https://linkedin.com" target="_blank"><i class="fab fa-linkedin-in"></i></a>
                            <a href="https://youtube.com" target="_blank"><i class="fab fa-youtube"></i></a>
                        </div>
                        <form action="">
                            <div className="form-group">
                                <label htmlFor="" className='form-label'>Email Address</label>
                                <input type="email" className='form=control' htmlFor='' placeholder='x.y.z@gmail.com' />
                            </div>
                            <div className="form-group">
                                <input type="submit" className='btn btn-primary mt-3 form-control btn-block btn-sm' />
                            </div>
                        </form>

                    </div>
                </div>
                <hr />
                <p className='text-white text-center font-weight-bold'>&copy;Designed And Developed By: Hekmatullah Jalili(Fulll Stack Developer  )</p>
            </div>
            <br />

        </footer>
    )
}

export default Footer