import React from 'react';
import './Hero.css';

const Hero = () => {
    const brands = [
        { name: 'Amazon', logo: 'amazon' },
        { name: 'Dribbble', logo: 'dribbble' },
        { name: 'HubSpot', logo: 'hubspot' },
        { name: 'Notion', logo: 'notion' },
        { name: 'Netflix', logo: 'netflix' },
        { name: 'Zoom', logo: 'zoom' }
    ];

    return (
        <section className="hero section">
            <div className="container">
                <div className="hero-content">
                    {/* Left Content */}
                    <div className="hero-text fade-in">
                        <h1 className="hero-title">
                            Navigating the digital landscape for success
                        </h1>
                        <p className="hero-description">
                            Our digital marketing agency helps businesses grow and succeed online through a range of services including SEO, PPC, social media marketing, and content creation.
                        </p>
                        <a href="#consultation" className="btn btn-primary">
                            Book a consultation
                        </a>
                    </div>

                    {/* Right Illustration */}
                    <div className="hero-illustration slide-in-right">
                        <div className="illustration-wrapper">
                            <svg viewBox="0 0 400 400" className="hero-svg">
                                {/* Megaphone */}
                                <g className="megaphone">
                                    <ellipse cx="200" cy="200" rx="80" ry="80" fill="#B9FF66" opacity="0.3" />
                                    <path d="M 150 200 L 180 180 L 180 220 Z" fill="#191A23" />
                                    <rect x="180" y="185" width="60" height="30" fill="#B9FF66" />
                                    <circle cx="245" cy="200" r="15" fill="#191A23" />
                                </g>

                                {/* Floating Icons */}
                                <circle cx="320" cy="80" r="20" fill="#191A23" className="float-icon" />
                                <circle cx="80" cy="100" r="15" fill="#B9FF66" className="float-icon" style={{ animationDelay: '0.5s' }} />
                                <path d="M 350 180 L 365 195 L 350 210 L 335 195 Z" fill="#191A23" className="float-icon" style={{ animationDelay: '1s' }} />
                                <rect x="60" y="280" width="25" height="25" fill="#B9FF66" className="float-icon" style={{ animationDelay: '1.5s' }} />

                                {/* Connection Lines */}
                                <line x1="200" y1="200" x2="320" y2="80" stroke="#B9FF66" strokeWidth="2" opacity="0.5" />
                                <line x1="200" y1="200" x2="80" y2="100" stroke="#B9FF66" strokeWidth="2" opacity="0.5" />
                                <line x1="200" y1="200" x2="350" y2="195" stroke="#B9FF66" strokeWidth="2" opacity="0.5" />
                            </svg>
                        </div>
                    </div>
                </div>

                {/* Brand Logos */}
                <div className="hero-brands">
                    {brands.map((brand, index) => (
                        <div key={index} className="brand-item" style={{ animationDelay: `${index * 0.1}s` }}>
                            <span className="brand-name">{brand.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Hero;
