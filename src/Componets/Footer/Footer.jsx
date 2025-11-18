import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <div className="brand-info">
            <div className="logo">
              <span className="logo-text">INTEGRATED </span>
              <span className="logo-text">MINING</span>
            </div>
            <p className="brand-description">
              With a commitment to excellence and a focus on delivering quality solutions, 
              we pride ourselves on being a reliable and innovative force in the industry.
            </p>
          </div>
        </div>
        
        <div className="footer-section">
          <h3 className="footer-heading">Quick Links</h3>
          <ul className="footer-links">
            <p>About Us</p>
            <p>Transport</p>
            <p>Mines & Minerals</p>
            <p>Contact Us</p>
          </ul>
        </div>
        
        <div className="footer-section">
          <h3 className="footer-heading">Contact Us</h3>
          <div className="contact-info">
            <p>W-760 3rd Floor</p>
            <p>Annanagar West Extension,Chennai,</p>
            <p>Tamilnadu - 600010.</p>
            <p className="email">integratedmining@gmail.com</p>
            <p className="phone">+91 99582222</p>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>Copyright IMT © 2025. All Rights Reserved</p>
      </div>
    </footer>
  );
}

export default Footer;