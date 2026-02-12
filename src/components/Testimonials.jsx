import React, { useState } from 'react';
import './Testimonials.css';

const Testimonials = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const testimonials = [
        {
            id: 1,
            text: "We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence.",
            author: 'John Smith',
            position: 'Marketing Director at XYZ Corp'
        },
        {
            id: 2,
            text: "Positivus transformed our digital marketing strategy. Their data-driven approach and creative solutions helped us achieve a 300% increase in conversions. The team's expertise in SEO and PPC is unmatched.",
            author: 'Sarah Johnson',
            position: 'CEO at Tech Innovations'
        },
        {
            id: 3,
            text: "Working with Positivus has been a game-changer for our business. Their comprehensive approach to digital marketing, from content creation to analytics, has delivered exceptional results. Highly professional team!",
            author: 'Michael Chen',
            position: 'Founder at Digital Solutions'
        }
    ];

    const nextTestimonial = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
        );
    };

    const prevTestimonial = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
        );
    };

    const goToTestimonial = (index) => {
        setCurrentIndex(index);
    };

    return (
        <section className="testimonials section">
            <div className="container">
                {/* Section Header */}
                <div className="section-header">
                    <h2 className="section-title">
                        <span className="badge">Testimonials</span>
                    </h2>
                    <p className="section-description">
                        Hear from Our Satisfied Clients: Read Our Testimonials to Learn More about Our Digital Marketing Services
                    </p>
                </div>

                {/* Testimonials Carousel */}
                <div className="testimonials-carousel">
                    <div className="carousel-container">
                        <div
                            className="carousel-track"
                            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                        >
                            {testimonials.map((testimonial) => (
                                <div key={testimonial.id} className="testimonial-card">
                                    <div className="testimonial-content">
                                        <div className="testimonial-bubble">
                                            <p className="testimonial-text">"{testimonial.text}"</p>
                                        </div>
                                        <div className="testimonial-author">
                                            <h4 className="author-name">{testimonial.author}</h4>
                                            <p className="author-position">{testimonial.position}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Carousel Controls */}
                    <div className="carousel-controls">
                        <button
                            className="carousel-btn prev"
                            onClick={prevTestimonial}
                            aria-label="Previous testimonial"
                        >
                            ←
                        </button>

                        <div className="carousel-dots">
                            {testimonials.map((_, index) => (
                                <button
                                    key={index}
                                    className={`dot ${currentIndex === index ? 'active' : ''}`}
                                    onClick={() => goToTestimonial(index)}
                                    aria-label={`Go to testimonial ${index + 1}`}
                                />
                            ))}
                        </div>

                        <button
                            className="carousel-btn next"
                            onClick={nextTestimonial}
                            aria-label="Next testimonial"
                        >
                            →
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
