import React from 'react'
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
const Header = () => {
    return (
        <>
            <header>
                <div className="container py-3">
                    <Navbar expand="lg" >

                        <Navbar.Brand href="#home" className='logo'><span>AFGHAN </span><span className='web-title'>DEVELOPER HOUSE</span></Navbar.Brand>
                        <Navbar.Toggle aria-controls="basic-navbar-nav" />
                        <Navbar.Collapse id="basic-navbar-nav">
                            <Nav className="ms-auto">
                                <Nav.Link href="home" className='nav-link'>Home</Nav.Link>
                                <Nav.Link href="aboutus" className='nav-link'>About US</Nav.Link>
                                <Nav.Link href="project" className='nav-link'>Projects</Nav.Link>
                                <Nav.Link href="blog" className='nav-link'>Blogs</Nav.Link>
                                <Nav.Link href="ourteam" className='nav-link'>Our Team</Nav.Link>
                                <Nav.Link href="community" className='nav-link'>Community</Nav.Link>
                                <Nav.Link href="contactus" className='nav-link'>Contact US</Nav.Link>

                            </Nav>
                        </Navbar.Collapse>

                    </Navbar>
                </div>
            </header>
        </>
    );
}

export default Header