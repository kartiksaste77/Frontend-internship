import React, { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <nav className="navbar">
            <div className="container">
                <div className="navbar-content">
                    {/* Logo */}
                    <a href="#" className="navbar-logo">
                        <span className="logo-icon">⬛</span>
                        <span className="logo-text">Positivus</span>
                    </a>

                    {/* Desktop Navigation */}
                    <ul className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
                        <li><a href="#about" className="navbar-link">About us</a></li>
                        <li><a href="#services" className="navbar-link">Services</a></li>
                        <li><a href="#use-cases" className="navbar-link">Use Cases</a></li>
                        <li><a href="#pricing" className="navbar-link">Pricing</a></li>
                        <li><a href="#blog" className="navbar-link">Blog</a></li>
                        <li className="navbar-cta-mobile">
                            <a href="#quote" className="btn btn-outline">Request a quote</a>
                        </li>
                    </ul>

                    {/* CTA Button - Desktop */}
                    <div className="navbar-cta">
                        <a href="#quote" className="btn btn-outline">Request a quote</a>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className={`navbar-toggle ${isMenuOpen ? 'active' : ''}`}
                        onClick={toggleMenu}
                        aria-label="Toggle menu"
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
