import React from 'react'
import { Link } from 'react-router-dom'
import './Footer.css'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About Us' },
    { path: '/ventures', label: 'Our Ventures' },
    { path: '/gallery', label: 'Gallery' },
    { path: '/contact', label: 'Contact' }
  ]

  const ventures = [
    'Fenix Builders & Developers',
    'Fenix Exports & Imports', 
    'Fenix Interior Solutions',
    'Fenix Multi Trading',
    'Fenix Travel Solutions',
    'Fenix Foundation',
    'Le Acqua',
    'Med-X Pharma',
    'Autofix Car Care'
  ]

  const socialLinks = [
    { name: 'Facebook', icon: 'fb', url: '#' },
    { name: 'Twitter', icon: 'tw', url: '#' },
    { name: 'LinkedIn', icon: 'in', url: '#' },
    { name: 'Instagram', icon: 'ig', url: '#' }
  ]

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <img src="public/images/multi.jpeg" alt="Universal MultiTrading Inc" />
              <div className="logo-text">
                <span className="logo-main">Universal MultiTrading</span>
                <span className="logo-sub">Fenix Group</span>
              </div>
            </div>
            <p className="footer-description">
              Innovating for a Better Tomorrow. Leading diverse industries with 
              excellence, innovation, and ethical business practices.
            </p>
            <div className="social-links">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  className={`social-link social-${social.icon}`}
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-section">
            <h4>Our Ventures</h4>
            <ul className="footer-links">
              {ventures.map((venture) => (
                <li key={venture}>
                  <a href="/ventures">{venture}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact Info</h4>
            <div className="contact-info">
              <div className="contact-item">
                <span className="contact-icon">📞</span>
                <div>
                  <div>+91 96631 07119</div>
                  <div>+91 73377 68950</div>
                </div>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📧</span>
                <div>multiuniversalinc@gmail.com</div>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📍</span>
                <div>
                  World Trade Centre, Brigade Gateway campus,
                  Rajajinagar Extn, Bangalore 560055
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p>&copy; {currentYear} Universal MultiTrading Inc. All rights reserved.</p>
            <div className="footer-legal">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer