import React, { useState, useEffect } from 'react';
import './Home.css';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // Array of mining-related images
  const heroImages = [
    "https://imgix-prod.sgs.com/-/media/sgscorp/images/temporary/open-pit-mine.cdn.en.1.jpg?fit=crop&crop=edges&auto=format&w=1200&h=630",
    "https://static.vecteezy.com/system/resources/previews/050/681/681/non_2x/heavy-dump-truck-transporting-coal-in-a-large-open-pit-mining-site-surrounded-by-rocky-terrain-and-dust-clouds-during-the-day-photo.jpg",
    "https://m-mtoday.com/wp-content/uploads/sites/12/2023/10/benefits-of-gold-mining-image-800x445.jpeg"
  ];

  // Auto slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % heroImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [heroImages.length]);

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="home-hero">
        <div className="hero-slider">
          {heroImages.map((image, index) => (
            <div 
              key={index}
              className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
              style={{ backgroundImage: `url(${image})` }}
            >
              <div className="hero-overlay-light"></div>
              <div className="hero-content">
                <h1>INTEGRATED MINING TEAM</h1>
                <p>Revolutionizing both physical and cryptocurrency mining with cutting-edge technology</p>
                <div className="hero-actions">
                  <button className="btn btn-primary"><a href="/services">Explore Services</a></button>
                </div>
              </div>
            </div>
          ))}
          <div className="slider-indicators">
            {heroImages.map((_, index) => (
              <button
                key={index}
                className={`slider-dot ${index === currentSlide ? 'active' : ''}`}
                onClick={() => setCurrentSlide(index)}
              ></button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <div className="section-container">
          <h2>Our Mining Services</h2>
          <p className="section-description">Comprehensive solutions for modern mining operations</p>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-digging"></i>
              </div>
              <h3><a href="/PhysicalMining">Physical Mining</a></h3>
              <p>Expertise in gold, silver, and precious metals extraction with environmentally responsible methods.</p>
              <a href="/PhysicalMining" className="service-link">Learn more →</a>
            </div>
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-server"></i>
              </div>
              <h3><a href="/CryptoMining">Crypto Mining</a></h3>
              <p>State-of-the-art Bitcoin, Ethereum and altcoin mining with high efficiency and low energy consumption.</p>
              <a href="/CryptoMining" className="service-link">Learn more →</a>
            </div>
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-hard-hat"></i>
              </div>
              <h3>Mining Equipment</h3>
              <p>Top-quality mining equipment and machinery for both physical and cryptocurrency operations.</p>
              <a href="/equipment" className="service-link">Learn more →</a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section">
        <div className="section-container">
          <h2>Introducing <span className="accent-text">Integrated Mining Team</span></h2>
          <p className="section-description">Your partner in mineral processing excellence</p>
          
          <div className="about-content">
            <div className="about-text">
              <div className="text-content">
                <p>At INTEGRATED MINING Team, we are pioneering a new era in mineral processing by delivering comprehensive solutions that not only meet but exceed the capabilities of traditional equipment while providing superior performance and exceptional value.</p>
              </div>
              
              <div className="text-content">
                <p>In the rapidly evolving mining industry, operational downtime translates directly to lost revenue and compromised productivity. Our team identified the crucial need for a truly reliable partner in this sector.</p>
              </div>
            </div>
            
            <div className="about-image primary-image">
              <img src="https://media.istockphoto.com/id/1311254231/photo/back-view-of-inspector-at-open-pit-mine.jpg?s=612x612&w=0&k=20&c=8sdLuTmdd5REPuTxsipbH-hv3g_d_kswNEBs6hoxz-M=" alt="Mining professional inspection" />
            </div>
          </div>
          
          <div className="about-content reversed">
            <div className="about-image secondary-image">
              <img src="https://media.istockphoto.com/id/531036439/photo/two-men-two-drills.jpg?s=612x612&w=0&k=20&c=XmWQakFhkG479TSxXlRjc9F9T4_A6zomS2wPPWBl2fY=" alt="Mining operation" />
            </div>
            
            <div className="about-text">
              <div className="text-content">
                <p>What distinguishes INTEGRATED MINING Team is our unwavering dedication to providing purpose-engineered solutions tailored to your specific operational requirements.</p>
              </div>
              
              <div className="text-content">
                <p>Our expert team is driven by a culture of innovation and an uncompromising commitment to client success. We meticulously select and engineer our products against rigorous quality standards.</p>
              </div>
            </div>
          </div>
          
          <div className="value-section">
            <h3>Our Value Proposition</h3>
            <p>Our value proposition extends beyond superior products. At INTEGRATED MINING Team, we pride ourselves on delivering outstanding return on investment through solutions that optimize both operational performance and budgetary requirements.</p>
            <p>As you advance your mining operations, trust INTEGRATED MINING Team to be your dedicated partner in enhancing the efficiency, reliability, and profitability of your processing activities.</p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="section-container">
          <h2>Our Mining Impact</h2>
          <p className="section-description">Numbers that speak for our expertise and reach</p>
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-icon">🏭</div>
              <h3>15+</h3>
              <p>Physical Mining Sites</p>
            </div>
            <div className="stat-item">
              <div className="stat-icon">⚡</div>
              <h3>25,000+</h3>
              <p>Active Mining Rigs</p>
            </div>
            <div className="stat-item">
              <div className="stat-icon">💰</div>
              <h3>$250M+</h3>
              <p>Annual Revenue</p>
            </div>
            <div className="stat-item">
              <div className="stat-icon">🌎</div>
              <h3>12</h3>
              <p>Countries of Operation</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="section-container">
          <h2>Ready to Transform Your Mining Operations?</h2>
          <p>Partner with us for innovative solutions that drive efficiency and profitability</p>
          <div className="cta-actions">
            <button className="btn btn-primary">Get Started</button>
            <button className="btn btn-secondary">Contact Us</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;