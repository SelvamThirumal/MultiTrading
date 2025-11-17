import React, { useState, useEffect } from 'react'
import Button from '../../components/common/Button/Button'
import Card, { CardBody } from '../../components/common/Card/Card'
import { getContactInfo } from '../../utils/data.js'  // Changed from helpers.js to data.js
import { initRevealAnimations } from '../../utils/helpers.js'
import './ContactPage.css'

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: '',
    interest: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const contactInfo = getContactInfo()

  const interests = [
    'Partnership Opportunity',
    'Investment Inquiry',
    'Career Opportunity',
    'General Inquiry',
    'Customer Support',
    'Vendor Registration',
    'Media Inquiry',
    'Other'
  ]

  useEffect(() => {
    initRevealAnimations()
    window.scrollTo(0, 0)
  }, [])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    setTimeout(() => {
      console.log('Form submitted:', formData)
      alert('Thank you for your message! We will get back to you within 24 hours.')
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        subject: '',
        message: '',
        interest: ''
      })
      setIsSubmitting(false)
    }, 2000)
  }

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="container">
          <div className="contact-hero-content">
            <h1 className="contact-hero-title fade-in-up">Contact Us</h1>
            <p className="contact-hero-subtitle fade-in-up">
              Ready to collaborate or have questions? We'd love to hear from you.
            </p>
            <div className="contact-hero-actions fade-in-up">
              <Button 
                variant="primary" 
                size="large" 
                onClick={() => document.getElementById('contact-form').scrollIntoView({ behavior: 'smooth' })}
              >
                Send Message
              </Button>
              <Button 
                variant="secondary" 
                size="large" 
                onClick={() => document.getElementById('contact-info').scrollIntoView({ behavior: 'smooth' })}
              >
                View Contact Info
              </Button>
            </div>
          </div>
        </div>
        <div className="contact-hero-overlay"></div>
      </section>

      {/* Contact Info */}
      <section id="contact-info" className="contact-info-section section">
        <div className="container">
          <div className="section-header text-center mb-4">
            <h2>Get In Touch</h2>
            <p>Multiple ways to reach us</p>
          </div>

          <div className="contact-methods-grid">
            <Card hover className="contact-method reveal">
              <CardBody className="text-center">
                <div className="method-icon">📞</div>
                <h3>Phone</h3>
                <div className="method-details">
                  {contactInfo.phones.map((phone, index) => (
                    <a key={index} href={`tel:${phone}`} className="method-link">
                      {phone}
                    </a>
                  ))}
                </div>
                <p className="method-description">
                  Available Monday to Friday, 9:00 AM - 6:00 PM
                </p>
              </CardBody>
            </Card>

            <Card hover className="contact-method reveal">
              <CardBody className="text-center">
                <div className="method-icon">📧</div>
                <h3>Email</h3>
                <div className="method-details">
                  <a href={`mailto:${contactInfo.email}`} className="method-link">
                    {contactInfo.email}
                  </a>
                </div>
                <p className="method-description">
                  We typically respond within 24 hours
                </p>
              </CardBody>
            </Card>

            <Card hover className="contact-method reveal">
              <CardBody className="text-center">
                <div className="method-icon">📍</div>
                <h3>Office</h3>
                <div className="method-details">
                  <p>{contactInfo.address.line1}</p>
                  <p>{contactInfo.address.line2}</p>
                  <p>{contactInfo.address.line3}</p>
                </div>
                <p className="method-description">
                  Visit our headquarters for meetings
                </p>
              </CardBody>
            </Card>

            <Card hover className="contact-method reveal">
              <CardBody className="text-center">
                <div className="method-icon">🌐</div>
                <h3>Website</h3>
                <div className="method-details">
                  <a href={contactInfo.social.website} className="method-link" target="_blank" rel="noopener noreferrer">
                    {contactInfo.social.website}
                  </a>
                </div>
                <p className="method-description">
                  Visit our website for more information
                </p>
              </CardBody>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact-form" className="contact-form-section section">
        <div className="container">
          <div className="contact-form-content grid">
            <div className="form-intro">
              <h2>Send Us a Message</h2>
              <p>
                Have a question about our services? Interested in partnership opportunities? 
                Or just want to learn more about what we do? Fill out the form below and 
                our team will get back to you as soon as possible.
              </p>
              
              <div className="form-features">
                <div className="feature-item">
                  <span className="feature-icon">⚡</span>
                  <div>
                    <strong>Quick Response</strong>
                    <p>We reply within 24 hours</p>
                  </div>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">🔒</span>
                  <div>
                    <strong>Secure & Private</strong>
                    <p>Your information is safe with us</p>
                  </div>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">💼</span>
                  <div>
                    <strong>Expert Assistance</strong>
                    <p>Get help from our specialists</p>
                  </div>
                </div>
              </div>
            </div>

            <Card className="contact-form-card reveal">
              <CardBody>
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Full Name *</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Enter your full name"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Email Address *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="Enter your email address"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="phone">Phone Number</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Enter your phone number"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="company">Company</label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Enter your company name"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="interest">Area of Interest</label>
                    <select
                      id="interest"
                      name="interest"
                      value={formData.interest}
                      onChange={handleChange}
                    >
                      <option value="">Select an option</option>
                      {interests.map((interest, index) => (
                        <option key={index} value={interest}>
                          {interest}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="subject">Subject *</label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      placeholder="Enter message subject"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Message *</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="6"
                      placeholder="Tell us about your inquiry..."
                    ></textarea>
                  </div>

                  <Button 
                    type="submit" 
                    variant="primary" 
                    size="large"
                    className="submit-btn"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="loading-spinner"></div>
                        Sending...
                      </>
                    ) : (
                      'Send Message'
                    )}
                  </Button>
                </form>
              </CardBody>
            </Card>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <div className="container">
          <div className="map-placeholder">
            <div className="map-content">
              <h3>Visit Our Office</h3>
              <p>World Trade Centre, Brigade Gateway campus, Rajajinagar Extn, Bangalore 560055</p>
              <Button 
                variant="primary" 
                as="a" 
                href="https://maps.google.com" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                Get Directions
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ContactPage