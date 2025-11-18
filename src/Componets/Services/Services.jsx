import React from 'react';
import './Services.css';

const Services = () => {
  const services = [
    {
      title: "Mining Consultation",
      description: "Expert advice for setting up and optimizing mining operations",
      icon: "fas fa-clipboard-list"
    },
    {
      title: "Equipment Sales",
      description: "Top-quality mining equipment for both physical and crypto mining",
      icon: "fas fa-tools"
    },
    {
      title: "Maintenance Services",
      description: "Regular maintenance and repair services for mining equipment",
      icon: "fas fa-wrench"
    },
    {
      title: "Mining Farm Setup",
      description: "End-to-end solutions for setting up cryptocurrency mining farms",
      icon: "fas fa-server"
    },
    {
      title: "Resource Analysis",
      description: "Comprehensive analysis of mining resources and potential yields",
      icon: "fas fa-chart-line"
    },
   
  ];

  return (
    <div className="page-container">
      <section className="page-hero">
        <h2 style={{color:'yellow'}}>Our Services</h2>
        <p>Comprehensive mining solutions for individuals and enterprises</p>
      </section>

      <section className="services-content">
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">
                <i className={service.icon}></i>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a href="#" className="service-link">Learn More →</a>
            </div>
          ))}
        </div>

        <div className="process-section">
          <h2>Our Process</h2>
          <div className="process-steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Consultation</h3>
              <p>We begin by understanding your needs and goals</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>Planning</h3>
              <p>Our experts develop a customized mining strategy</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>Implementation</h3>
              <p>We set up and configure your mining operation</p>
            </div>
            <div className="step">
              <div className="step-number">4</div>
              <h3>Support</h3>
              <p>Ongoing maintenance and optimization services</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;