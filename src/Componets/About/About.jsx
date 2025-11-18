import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-container">
      {/* Hero Section with Background Image */}
      <section className="about-hero-section">
        <div className="about-hero-background">
          <img 
            src="https://www.azooptics.com/images/Article_Images/ImageForArticle_1590_45588202458032411560.jpg" 
            alt="About Our Mining Company" 
            className="about-hero-image"
          />
          <div className="about-hero-overlay"></div>
        </div>
        <div className="about-hero-content">
          <h1>About Us</h1>
          <p>Pioneering Excellence in Mining Since 2005</p>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="about-mission-section">
        <div className="about-mission-content">
          <div className="about-mission-text">
            <div className="about-section-badge">OUR MISSION</div>
            <h2>Driving Sustainable Resource Development</h2>
            <p>
              At Integrated Mining Team, we are committed to revolutionizing the mining industry through 
              innovative technologies, sustainable practices, and unwavering dedication to excellence. 
              Our mission is to extract Earth's precious resources responsibly while creating lasting 
              value for our stakeholders and communities.
            </p>
          </div>
          <div className="about-mission-stats">
            <div className="about-stat-item">
              <div className="about-stat-number">5+</div>
              <div className="about-stat-label">Years of Excellence</div>
            </div>
            <div className="about-stat-item">
              <div className="about-stat-number">15</div>
              <div className="about-stat-label">Global Operations</div>
            </div>
            <div className="about-stat-item">
              <div className="about-stat-number">500+</div>
              <div className="about-stat-label">Expert Team Members</div>
            </div>
            <div className="about-stat-item">
              <div className="about-stat-number">12</div>
              <div className="about-stat-label">Countries Served</div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="about-story-section">
        <div className="about-story-content">
          <div className="about-story-text">
            <div className="about-section-badge">OUR JOURNEY</div>
            <h2>From Humble Beginnings to Global Leadership</h2>
            <p>
              Founded in 2005 with a single gold mining operation, Integrated Mining Team has grown 
              into a global powerhouse in both physical and cryptocurrency mining. Our journey began 
              with a vision to combine traditional mining expertise with cutting-edge technology.
            </p>
            <p>
              In 2015, we strategically expanded into cryptocurrency mining, establishing one of the 
              world's largest and most efficient mining farms. Today, we operate across multiple 
              continents, maintaining our commitment to sustainability, innovation, and community 
              development.
            </p>
            <div className="about-achievements">
              <div className="about-achievement">
                <i className="fas fa-award"></i>
                <span>Industry Innovation Award 2023</span>
              </div>
              <div className="about-achievement">
                <i className="fas fa-leaf"></i>
                <span>Sustainable Mining Certification</span>
              </div>
              <div className="about-achievement">
                <i className="fas fa-shield-alt"></i>
                <span>Safety Excellence Recognition</span>
              </div>
            </div>
          </div>
          <div className="about-story-image">
            <div className="about-company-icon">
              <i className="fas fa-mountain"></i>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="about-leadership-section">
        <div className="about-section-header">
          <div className="about-section-badge">LEADERSHIP</div>
          <h2>Meet Our Leadership Team</h2>
          <p>Guiding our company with vision and expertise</p>
        </div>
        <div className="about-leadership-grid">
          <div className="about-leader-card">
            <div className="about-leader-avatar">
              <i className="fas fa-user-tie"></i>
            </div>
            <h3>John Smith</h3>
            <p className="about-leader-role">Director</p>
            <p className="about-leader-desc">20+ years in mining industry leadership</p>
          </div>
          <div className="about-leader-card">
            <div className="about-leader-avatar">
              <i className="fas fa-cogs"></i>
            </div>
            <h3>Sarah Johnson</h3>
            <p className="about-leader-role">Director</p>
            <p className="about-leader-desc">Operations and efficiency expert</p>
          </div>
          <div className="about-leader-card">
            <div className="about-leader-avatar">
              <i className="fas fa-bolt"></i>
            </div>
            <h3>Mike Chen</h3>
            <p className="about-leader-role">Director</p>
            <p className="about-leader-desc">Blockchain and mining technology pioneer</p>
          </div>
          <div className="about-leader-card">
            <div className="about-leader-avatar">
              <i className="fas fa-leaf"></i>
            </div>
            <h3>Emma Davis</h3>
            <p className="about-leader-role">Director</p>
            <p className="about-leader-desc">Environmental stewardship advocate</p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="about-values-section">
        <div className="about-section-header">
          <div className="about-section-badge">OUR VALUES</div>
          <h2>Core Principles That Guide Us</h2>
          <p>The foundation of everything we do</p>
        </div>
        <div className="about-values-grid">
          <div className="about-value-card">
            <div className="about-value-icon">
              <i className="fas fa-shield-alt"></i>
            </div>
            <h3>Safety First</h3>
            <p>Zero-compromise safety protocols and continuous monitoring systems ensure the wellbeing of our team and communities.</p>
          </div>
          <div className="about-value-card">
            <div className="about-value-icon">
              <i className="fas fa-leaf"></i>
            </div>
            <h3>Sustainability</h3>
            <p>We prioritize environmentally responsible mining practices and comprehensive land rehabilitation programs.</p>
          </div>
          <div className="about-value-card">
            <div className="about-value-icon">
              <i className="fas fa-chart-line"></i>
            </div>
            <h3>Innovation</h3>
            <p>Continuous R&D and technology adoption drive our efficiency and industry leadership.</p>
          </div>
          <div className="about-value-card">
            <div className="about-value-icon">
              <i className="fas fa-handshake"></i>
            </div>
            <h3>Integrity</h3>
            <p>Transparent operations and ethical practices build trust with stakeholders and communities.</p>
          </div>
          <div className="about-value-card">
            <div className="about-value-icon">
              <i className="fas fa-users"></i>
            </div>
            <h3>Community</h3>
            <p>We invest in local communities and create sustainable development opportunities.</p>
          </div>
          <div className="about-value-card">
            <div className="about-value-icon">
              <i className="fas fa-gem"></i>
            </div>
            <h3>Excellence</h3>
            <p>Uncompromising quality standards and continuous improvement in all operations.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;