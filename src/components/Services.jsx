import React from 'react';
import './Services.css';

const Services = () => {
    const services = [
        {
            id: 1,
            title: 'Search engine optimization',
            icon: '🔍',
            bgClass: 'card-light',
            link: '#'
        },
        {
            id: 2,
            title: 'Pay-per-click advertising',
            icon: '💰',
            bgClass: 'card-primary',
            link: '#'
        },
        {
            id: 3,
            title: 'Social Media Marketing',
            icon: '📱',
            bgClass: 'card-dark',
            link: '#'
        },
        {
            id: 4,
            title: 'Email Marketing',
            icon: '✉️',
            bgClass: 'card-light',
            link: '#'
        },
        {
            id: 5,
            title: 'Content Creation',
            icon: '✍️',
            bgClass: 'card-primary',
            link: '#'
        },
        {
            id: 6,
            title: 'Analytics and Tracking',
            icon: '📊',
            bgClass: 'card-dark',
            link: '#'
        }
    ];

    return (
        <section id="services" className="services section">
            <div className="container">
                {/* Section Header */}
                <div className="section-header">
                    <h2 className="section-title">
                        <span className="badge">Services</span>
                    </h2>
                    <p className="section-description">
                        At our digital marketing agency, we offer a range of services to help businesses grow and succeed online. These services include:
                    </p>
                </div>

                {/* Services Grid */}
                <div className="services-grid">
                    {services.map((service, index) => (
                        <div
                            key={service.id}
                            className={`service-card card ${service.bgClass}`}
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div className="service-content">
                                <div className="service-header">
                                    <h3 className="service-title">{service.title}</h3>
                                    <div className="service-icon">{service.icon}</div>
                                </div>
                                <a href={service.link} className="service-link">
                                    <span className="link-icon">→</span>
                                    <span className="link-text">Learn more</span>
                                </a>
                            </div>
                            <div className="service-illustration">
                                <div className="illustration-placeholder"></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
