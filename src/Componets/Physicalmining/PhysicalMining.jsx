import React from 'react';
import './Physialmining.css';

const PhysicalMining = () => {
  return (
    <div className="physical-mining-container">
      {/* Hero Section with Background Image */}
      <section className="physical-mining-hero">
        <div className="physical-mining-hero-background">
          <img 
            src="https://www.scylla.ai/static/0f327dff622b03afa0f9dac41b72eb45/5d3d2/south-africa-overview-for-the-mining-industry.png" 
            alt="Physical Mining Operation" 
            className="physical-mining-hero-image"
          />
          <div className="physical-mining-hero-overlay"></div>
        </div>
        <div className="physical-mining-hero-content">
          <h1>Physical Mining Operations</h1>
          <p>Extracting Earth's precious resources with precision and care through sustainable mining practices</p>
          <div className="physical-mining-hero-stats">
           
           
          </div>
        </div>
      </section>

      <section className="physical-mining-content">
        <div className="physical-mining-intro">
          <div className="physical-mining-section-badge">OUR EXPERTISE</div>
          <h2>Advanced Physical Mining Solutions</h2>
          <p>
            With strategic mining sites across key global locations, we specialize in the sustainable extraction 
            of precious metals including gold, silver, copper, and diamonds. Our operations integrate cutting-edge 
            technology with environmental stewardship to deliver maximum yield while maintaining ecological balance.
          </p>
        </div>

        <div className="physical-mining-types">
          <div className="physical-mining-section-header">
            <div className="physical-mining-section-badge">METHODOLOGY</div>
            <h2>Advanced Mining Techniques</h2>
            <p>Employing state-of-the-art methods for optimal resource extraction</p>
          </div>
          <div className="physical-mining-methods-grid">
            <div className="physical-mining-method-card">
              <div className="physical-mining-card-icon">
                <i className="fas fa-mountain"></i>
              </div>
              <h3>Open-Pit Mining</h3>
              <p>Advanced surface extraction techniques for large-scale mineral deposits with maximum efficiency and safety protocols.</p>
              <div className="physical-mining-card-features">
                <span>Large-scale operations</span>
                <span>Cost-effective</span>
                <span>High yield</span>
              </div>
            </div>
            <div className="physical-mining-method-card">
              <div className="physical-mining-card-icon">
                <i className="fas fa-tunnel"></i>
              </div>
              <h3>Underground Mining</h3>
              <p>Specialized deep-earth access systems for valuable mineral seams with enhanced safety measures.</p>
              <div className="physical-mining-card-features">
                <span>Deep extraction</span>
                <span>Minimal surface impact</span>
                <span>High-grade ores</span>
              </div>
            </div>
            <div className="physical-mining-method-card">
              <div className="physical-mining-card-icon">
                <i className="fas fa-water"></i>
              </div>
              <h3>Placer Mining</h3>
              <p>Precision extraction from alluvial deposits using advanced separation and recovery technologies.</p>
              <div className="physical-mining-card-features">
                <span>Low environmental impact</span>
                <span>Water-based processing</span>
                <span>Natural deposits</span>
              </div>
            </div>
          </div>
        </div>

        <div className="physical-mining-materials-section">
          <div className="physical-mining-section-header">
            <div className="physical-mining-section-badge"></div>
            <h2>Precious Materials Portfolio</h2>
            <p>Comprehensive extraction of Earth's most valuable resources</p>
          </div>
          <div className="physical-mining-materials-grid">
            <div className="physical-mining-material">
              <div className="physical-mining-material-icon">
                <i className="fas fa-gem"></i>
                <div className="physical-mining-icon-badge">Premium</div>
              </div>
              <h4>Gravel</h4>
              <p>High-purity extraction with 99.9% refinement standards</p>
            </div>
            <div className="physical-mining-material">
              <div className="physical-mining-material-icon">
                <i className="fas fa-ring"></i>
                <div className="physical-mining-icon-badge">Industrial</div>
              </div>
              <h4>Sand</h4>
              <p>Multi-purpose metal for industrial and investment applications</p>
            </div>
            <div className="physical-mining-material">
              <div className="physical-mining-material-icon">
                <i className="fas fa-bolt"></i>
                <div className="physical-mining-icon-badge">Essential</div>
              </div>
              <h4>Rough Stone</h4>
              <p>Critical infrastructure metal with global demand</p>
            </div>
            <div className="physical-mining-material">
              <div className="physical-mining-material-icon">
                <i className="fas fa-diamond"></i>
                <div className="physical-mining-icon-badge">Luxury</div>
              </div>
              <h4>P-Sand</h4>
              <p>Premium gem-quality stones and industrial applications</p>
            </div>
          </div>
        </div>

        <div className="physical-mining-expertise-section">
          <div className="physical-mining-expertise-grid">
            <div className="physical-mining-expertise-card">
              <div className="physical-mining-expertise-icon">
                <i className="fas fa-shield-alt"></i>
              </div>
              <h3>Safety First</h3>
              <p>Zero-compromise safety protocols and continuous monitoring systems</p>
            </div>
            <div className="physical-mining-expertise-card">
              <div className="physical-mining-expertise-icon">
                <i className="fas fa-leaf"></i>
              </div>
              <h3>Sustainable Practices</h3>
              <p>Eco-friendly mining with comprehensive land rehabilitation</p>
            </div>
            <div className="physical-mining-expertise-card">
              <div className="physical-mining-expertise-icon">
                <i className="fas fa-chart-line"></i>
              </div>
              <h3>Maximum Efficiency</h3>
              <p>Advanced technology for optimal resource extraction and processing</p>
            </div>
            <div className="physical-mining-expertise-card">
              <div className="physical-mining-expertise-icon">
                <i className="fas fa-globe"></i>
              </div>
              <h3>Global Standards</h3>
              <p>Compliance with international mining regulations and best practices</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PhysicalMining;