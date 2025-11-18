import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { FloatingWhatsApp } from 'react-floating-whatsapp';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import './Contacts.css';

// Fix for default markers in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const Contacts = () => {
  // Map coordinates for Chennai location (Anna Nagar West Extension)
  const mapCenter = [13.0850, 80.2100];
  const officeLocation = [13.0850, 80.2100];

  // WhatsApp configuration
  const whatsappConfig = {
    phoneNumber: "9187646590530", // Your WhatsApp number without +
    accountName: "Integrated Mining Team",
    avatar: "https://via.placeholder.com/200x200/2c5530/ffffff?text=IMT", // Optional: Add your company logo
    statusMessage: "Typically replies within 1 hour",
    chatMessage: "Hello! 👋 How can we help you today?",
    placeholder: "Type your message here...",
  };

  // WhatsApp message handlers
  const handleWhatsAppClick = (messageType) => {
    let message = '';
    
    switch(messageType) {
      case 'general':
        message = 'Hello! I would like to know more about your mining services.';
        break;
      case 'technical':
        message = 'Hello! I need technical support regarding mining equipment.';
        break;
      case 'partnership':
        message = 'Hello! I\'m interested in partnership opportunities.';
        break;
      default:
        message = 'Hello! I would like to get in touch with your team.';
    }
    
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${whatsappConfig.phoneNumber}?text=${encodedMessage}`, '_blank');
  };

  const handleFormWhatsApp = () => {
    const name = document.getElementById('name')?.value || 'Visitor';
    const subject = document.getElementById('subject')?.value || 'No Subject';
    const message = document.getElementById('message')?.value || 'No Message';
    
    const whatsappMessage = `*New Website Inquiry*\n\n*Name:* ${name}\n*Subject:* ${subject}\n*Message:* ${message}`;
    const encodedMessage = encodeURIComponent(whatsappMessage);
    window.open(`https://wa.me/${whatsappConfig.phoneNumber}?text=${encodedMessage}`, '_blank');
  };

  return (
    <div className="contacts-container">
      {/* Floating WhatsApp Widget */}
      <FloatingWhatsApp
        phoneNumber={whatsappConfig.phoneNumber}
        accountName={whatsappConfig.accountName}
        avatar={whatsappConfig.avatar}
        statusMessage={whatsappConfig.statusMessage}
        chatMessage={whatsappConfig.chatMessage}
        placeholder={whatsappConfig.placeholder}
        allowClickAway={true}
        allowEsc={true}
        notification={true}
        notificationDelay={60} // seconds
        notificationSound={true}
        className="contacts-whatsapp-widget"
        styles={{
          button: {
            backgroundColor: '#25D366',
          },
          chatBox: {
            backgroundColor: '#f0f0f0',
          },
          header: {
            backgroundColor: '#2196f3',
          }
        }}
      />

      <section className="contacts-hero">
        <h1>Contact Us</h1>
        <div className='contacts-hero-image'>
          <img src="https://www.ausimm.com/globalassets/_stock-images-and-photography/adobestock_207262345_1570x740.jpg" alt="Mining operation" />
        </div>
        <p>Please get in touch with the IMT</p>
      </section>

      <section className="contacts-content">
        <div className="contacts-info">
          <h2>Get In Touch</h2>
          <div className="contacts-item">
            <div className="contacts-icon">
              <i className="fas fa-map-marker-alt"></i>
            </div>
            <div className="contacts-details">
              <h3>Address</h3>
              <p>W-760 3rd Floor Annanagar West Extension,</p> 
              <p>Chennai, Tamilnadu - 600010</p>
            </div>
          </div>
          <div className="contacts-item">
            <div className="contacts-icon">
              <i className="fas fa-phone"></i>
            </div>
            <div className="contacts-details">
              <h3>Phone</h3>
              <p>+91 87646590530</p>
            </div>
          </div>
          <div className="contacts-item">
            <div className="contacts-icon">
              <i className="fas fa-envelope"></i>
            </div>
            <div className="contacts-details">
              <h3>Email</h3>
              <p>info@mining.com</p>
            </div>
          </div>
          <div className="contacts-item">
            <div className="contacts-icon">
              <i className="fas fa-clock"></i>
            </div>
            <div className="contacts-details">
              <h3>Business Hours</h3>
              <p>Monday - Friday: 10AM - 5PM</p>
              <p>Saturday: 10AM - 5PM</p>
            </div>
          </div>
          
          {/* WhatsApp Quick Contact Section */}
          
        </div>

        {/* Contact Form Section */}
        <div className="contacts-form">
          <h2>Send Us a Message</h2>
          <div className="contacts-form-note">
            <p><i className="fas fa-info-circle"></i> Prefer WhatsApp? Use the floating button or quick contact buttons below!</p>
          </div>
          <form>
            <div className="contacts-form-group">
              <div className="contacts-form-group">
                <label htmlFor="name">Your Name</label>
                <input type="text" id="name" placeholder="Enter your name" />
              </div>
              
            </div>
            <div className="contacts-form-group">
              <label htmlFor="subject">Subject</label>
              <input type="text" id="subject" placeholder="Enter subject" />
            </div>
            <div className="contacts-form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" rows="5" placeholder="Enter your message"></textarea>
            </div>
            <button 
              type="button" 
              className="contacts-btn contacts-btn-whatsapp"
              onClick={handleFormWhatsApp}
            >
              <i className="fab fa-whatsapp"></i>
              Send via WhatsApp
            </button>
          </form>
        </div>
      </section>

      <section className="contacts-map-section">
        <h2>Our Location</h2>
        <div className="contacts-map-container">
          <MapContainer 
            center={mapCenter} 
            zoom={15} 
            style={{ height: '400px', width: '100%' }}
            className="contacts-interactive-map"
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />
            <Marker position={officeLocation}>
              <Popup>
                <div className="contacts-map-popup">
                  <h4>Integrated Mining Team</h4>
                  <p>W-760 3rd Floor Annanagar West Extension</p>
                  <p>Chennai, Tamilnadu - 600010</p>
                  <p>Phone: +91 87646590530</p>
                  <div className="contacts-whatsapp-popup-link">
                    <a 
                      href={`https://wa.me/${whatsappConfig.phoneNumber}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      <i className="fab fa-whatsapp"></i> Contact via WhatsApp
                    </a>
                  </div>
                </div>
              </Popup>
            </Marker>
          </MapContainer>
        </div>
        <div className="contacts-location-info">
          <div className="contacts-location-card">
            <i className="fas fa-map-pin"></i>
            <h4>Chennai Office</h4>
            <p>W-760 3rd Floor Annanagar West Extension</p>
            <p>Chennai, Tamilnadu - 600010</p>
          </div>
          <div className="contacts-location-card">
            <i className="fas fa-subway"></i>
            <h4>Nearest Metro</h4>
            <p>Anna Nagar Tower Metro Station</p>
            <p>5 minutes walking distance</p>
          </div>
          <div className="contacts-location-card">
            <i className="fab fa-whatsapp"></i>
            <h4>WhatsApp Support</h4>
            <p>Quick responses</p>
            <p>24/7 available</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contacts;