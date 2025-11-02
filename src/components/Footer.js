import React from 'react';
import { FaInstagram, FaLinkedin, FaChevronDown, FaChevronUp } from 'react-icons/fa'; 
import './Footer.css';

class Footer extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      email: '',
      currency: 'USD',
      accordionOpen: {
        mettaMuse: false,
        quickLinks: false,
        followUs: false
      }
    };
  }

  handleEmailChange = (event) => {
    this.setState({ email: event.target.value });
  };

  handleSubscribe = (event) => {
    event.preventDefault();
    if (this.state.email) {
      if (this.validateEmail(this.state.email)) {
        alert(`Thank you for subscribing with: ${this.state.email}`);
        this.setState({ email: "" });
      } else {
        alert("Please enter a valid email address");
      }
    } else {
      alert("Please enter your email address");
    }
  };

  handleKeyPress = (event) => {
    if (event.key === "Enter") {
      this.handleSubscribe(event);
    }
  };

  validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  handleCurrencyChange = () => {
    const currencies = ['USD', 'EUR', 'GBP'];
    const currentIndex = currencies.indexOf(this.state.currency);
    const nextIndex = (currentIndex + 1) % currencies.length;
    this.setState({ currency: currencies[nextIndex] });
  };
  
  // Only toggle accordion on mobile
  toggleAccordion = (section) => {
    if (window.innerWidth <= 768) {
      this.setState(prevState => ({
        accordionOpen: {
          ...prevState.accordionOpen,
          [section]: !prevState.accordionOpen[section]
        }
      }));
    }
  };

  // Only render chevron on mobile
  renderAccordionIcon = (isOpen) => {
    if (window.innerWidth <= 768) {
      const IconComponent = isOpen ? FaChevronUp : FaChevronDown;
      return <IconComponent className="accordion-icon" size={12} />;
    }
    return null;
  };

  // Helper function for rendering link content
  renderLinks = (links) => (
    <div className="accordion-content-links">
      {links.map((link, index) => (
        <button key={index} className="footer-link" onClick={() => alert(`Navigating to ${link}`)}>{link}</button>
      ))}
    </div>
  );
    
  // Follow Us content block (Social Icons)
  followUsContent = (
      <div className="social-icons">
          <button 
              className="social-icon-wrapper"
              onClick={() => alert('Navigating to Instagram')}
              aria-label="Instagram"
          >
              <FaInstagram className="social-icon" size={20}/>
          </button>
          <button 
              className="social-icon-wrapper"
              onClick={() => alert('Navigating to LinkedIn')}
              aria-label="LinkedIn"
          >
              <FaLinkedin className="social-icon" size={20} />
          </button>
      </div>
  );

  render() {
    const { accordionOpen } = this.state;
    
    return (
      <footer className="footer">
        {/* Top Section */}
        <div className="footer-content-top">
          
          {/* 1. BE THE FIRST TO KNOW (Newsletter) */}
          <div className="footer-column newsletter-column">
            <h4 className="footer-heading">BE THE FIRST TO KNOW</h4>
            <p className="newsletter-signup-text">
              Sign up for updates from mettā muse.
            </p>
            <form className="newsletter-form" onSubmit={this.handleSubscribe}>
              <input 
                type="email" 
                placeholder="Enter your e-mail..." 
                className="newsletter-input" 
                value={this.state.email}
                onChange={this.handleEmailChange}
                onKeyPress={this.handleKeyPress}
              />
              <button type="submit" className="newsletter-button">
                SUBSCRIBE
              </button>
            </form>
          </div>

          {/* 2. CONTACT US & CURRENCY */}
          <div className="footer-column contact-currency-column">
            <div className="contact-us-section">
              <h4 className="footer-heading">CONTACT US</h4>
              <div className="contact-info">
                <p className="contact-phone">+44 221 133 5360</p>
                <img 
                  src="/assets/images/star.png" 
                  alt="star" 
                  className="star1"
                />
                <p className="contact-email">customercare@mettamuse.com</p>
              </div>
            </div>
            
            <div className="currency-section">
              <h4 className="footer-heading">CURRENCY</h4>
              <div 
                className="currency-display"
                onClick={this.handleCurrencyChange}
                title="Click to change currency"
              >
                <img 
                  src="/assets/images/us-flag.png" 
                  alt="US Flag" 
                  className="flag-image"
                />
                <img 
                  src="/assets/images/star.png" 
                  alt="star" 
                  className="star2"
                />
                <span className="currency-code">{this.state.currency}</span>
              </div>
              <p className="currency-note">
                Transactions will be completed in Euros and a currency reference is available on hover.
              </p>
            </div>
          </div>
        </div>

        {/* Horizontal Divider Line */}
        <hr className="footer-divider" />

        {/* Bottom Section */}
        <div className="footer-content-bottom">
          
          {/* Column 1: Mettā Muse */}
          <div className="footer-column links-group">
            {/* Desktop Heading */}
            <h4 className="footer-heading desktop-heading">mettā muse</h4>
            
            {/* Mobile Accordion Header */}
            <div className="mobile-accordion-header" onClick={() => this.toggleAccordion('mettaMuse')}>
              <h4 className="footer-heading mobile-heading">mettā muse</h4>
              {this.renderAccordionIcon(accordionOpen.mettaMuse)}
            </div>
            
            {/* Desktop Content */}
            <div className="desktop-links">
              {this.renderLinks(["About Us", "Stories", "Artisans", "Boutiques", "Contact Us", "EU Compliances Docs"])}
            </div>
            
            {/* Mobile Accordion Content */}
            <div className={`mobile-accordion-content ${accordionOpen.mettaMuse ? 'open' : ''}`}>
              {this.renderLinks(["About Us", "Stories", "Artisans", "Boutiques", "Contact Us", "EU Compliances Docs"])}
            </div>
          </div>
          
          {/* Column 2: Quick Links */}
          <div className="footer-column links-group">
            {/* Desktop Heading */}
            <h4 className="footer-heading desktop-heading">QUICK LINKS</h4>
            
            {/* Mobile Accordion Header */}
            <div className="mobile-accordion-header" onClick={() => this.toggleAccordion('quickLinks')}>
              <h4 className="footer-heading mobile-heading">QUICK LINKS</h4>
              {this.renderAccordionIcon(accordionOpen.quickLinks)}
            </div>
            
            {/* Desktop Content */}
            <div className="desktop-links">
              {this.renderLinks(["Orders & Shipping", "Join/Login as a Seller", "Payment & Pricing", "Return & Refunds", "FAQs", "Privacy Policy", "Terms & Conditions"])}
            </div>
            
            {/* Mobile Accordion Content */}
            <div className={`mobile-accordion-content ${accordionOpen.quickLinks ? 'open' : ''}`}>
              {this.renderLinks(["Orders & Shipping", "Join/Login as a Seller", "Payment & Pricing", "Return & Refunds", "FAQs", "Privacy Policy", "Terms & Conditions"])}
            </div>
          </div>

          {/* Column 3: FOLLOW US and ACCEPTS */}
          <div className="footer-column links-group">
            {/* Desktop Heading */}
            <h4 className="footer-heading desktop-heading">FOLLOW US</h4>
            
            {/* Mobile Accordion Header */}
            <div className="mobile-accordion-header" onClick={() => this.toggleAccordion('followUs')}>
              <h4 className="footer-heading mobile-heading">FOLLOW US</h4>
              {this.renderAccordionIcon(accordionOpen.followUs)}
            </div>
            
            {/* Desktop Content */}
            <div className="desktop-links desktop-social-icons">
              {this.followUsContent}
            </div>
            
            {/* Mobile Accordion Content */}
            <div className={`mobile-accordion-content ${accordionOpen.followUs ? 'open' : ''}`}>
              {this.followUsContent}
            </div>
            
            {/* mettā muse ACCEPTS */}
            <h4 className="footer-heading accepts-heading">mettā muse ACCEPTS</h4>
            <div className="payment-icons">
              <img src="/assets/images/payment/google-pay.png" alt="Google Pay" className="payment-icon"/>
              <img src="/assets/images/payment/apple-pay.png" alt="Apple Pay" className="payment-icon"/>
              <img src="/assets/images/payment/mastercard.png" alt="Mastercard" className="payment-icon"/>
              <img src="/assets/images/payment/paypal.png" alt="PayPal" className="payment-icon"/>
              <img src="/assets/images/payment/amex.png" alt="American Express" className="payment-icon"/>
              <img src="/assets/images/payment/visa.png" alt="Visa" className="payment-icon"/>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="copyright">
          Copyright © 2023 mettamuse. All rights reserved.
        </div>
      </footer>
    );
  }
}

export default Footer;