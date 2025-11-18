import React, { useState, useEffect } from 'react';
import './Header.css';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        <div className="logo">
          <span><img src=""alt=""/></span>
          <span className="logo-text">INTEGRATED MINING</span>
        </div>
        
        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
          <ul className="nav-list">
            <li><a href="/" className="nav-link">Home</a></li>
            <li><a href="/about" className="nav-link">About</a></li>
            <li className="dropdown">
              <a href="/physicalmining" className="nav-link">Physical Mining</a>
              <div className="dropdown-content">
                <a href="/gold">Gravel</a>
                <a href="/silver">Sand</a>
                <a href="/copper">Rough Stone</a>
                  <a href="/copper">P-Sand</a>
              </div>
            </li>
            <li className="dropdown">
              <a href="/cryptomining" className="nav-link">Crypto Mining</a>
              <div className="dropdown-content">
                <a href="/bitcoin">Bitcoin</a>
                <a href="/ethereum">Ethereum</a>
                <a href="/altcoins">Altcoins</a>
              </div>
            </li>
            <li><a href="/contact" className="nav-link">Contact</a></li>
          </ul>
        </nav>
        
        
        
        <button 
          className="menu-toggle"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}

export default Header;