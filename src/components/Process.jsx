import React, { useState } from 'react';
import './Process.css';

const Process = () => {
    const [activeStep, setActiveStep] = useState(0);

    const steps = [
        {
            number: '01',
            title: 'Consultation',
            description: 'During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.'
        },
        {
            number: '02',
            title: 'Research and Strategy Development',
            description: 'We conduct thorough market research and competitor analysis to develop a comprehensive digital marketing strategy tailored to your business objectives and target audience.'
        },
        {
            number: '03',
            title: 'Implementation',
            description: 'Our team executes the strategy across all relevant channels, creating compelling content, optimizing campaigns, and ensuring seamless integration with your existing systems.'
        },
        {
            number: '04',
            title: 'Monitoring and Optimization',
            description: 'We continuously monitor campaign performance, analyze data, and make data-driven adjustments to maximize ROI and achieve your business goals.'
        },
        {
            number: '05',
            title: 'Reporting and Communication',
            description: 'Regular detailed reports keep you informed of progress, insights, and results. We maintain open communication to ensure alignment with your evolving business needs.'
        },
        {
            number: '06',
            title: 'Continual Improvement',
            description: 'We believe in ongoing optimization. Based on performance data and market trends, we refine strategies to ensure sustained growth and competitive advantage.'
        }
    ];

    const toggleStep = (index) => {
        setActiveStep(activeStep === index ? -1 : index);
    };

    return (
        <section className="process section">
            <div className="container">
                {/* Section Header */}
                <div className="section-header">
                    <h2 className="section-title">
                        <span className="badge">Our Working Process</span>
                    </h2>
                    <p className="section-description">
                        Step-by-Step Guide to Achieving Your Business Goals
                    </p>
                </div>

                {/* Process Steps */}
                <div className="process-steps">
                    {steps.map((step, index) => (
                        <div
                            key={index}
                            className={`process-step ${activeStep === index ? 'active' : ''}`}
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div
                                className="step-header"
                                onClick={() => toggleStep(index)}
                            >
                                <div className="step-title-wrapper">
                                    <span className="step-number">{step.number}</span>
                                    <h3 className="step-title">{step.title}</h3>
                                </div>
                                <button
                                    className="step-toggle"
                                    aria-label={activeStep === index ? 'Collapse' : 'Expand'}
                                >
                                    {activeStep === index ? '−' : '+'}
                                </button>
                            </div>
                            <div className={`step-content ${activeStep === index ? 'expanded' : ''}`}>
                                <div className="step-divider"></div>
                                <p className="step-description">{step.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Process;
