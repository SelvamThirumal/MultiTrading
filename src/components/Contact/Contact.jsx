import React, { useState } from 'react'
import Button from '../common/Button/Button'
import Card, { CardBody } from '../common/Card/Card'
import './Contact.css'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
    alert('Thank you for your message! We will get back to you soon.')
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    })
  }

  const contactInfo = [
    {
      icon: '📞',
      title: 'Phone',
      details: ['+91 96631 07119', '+91 73377 68950'],
      link: 'tel:+919663107119'
    },
    {
      icon: '📧',
      title: 'Email',
      details: ['multiuniversalinc@gmail.com'],
      link: 'mailto:multiuniversalinc@gmail.com'
    },
    {
      icon: '📍',
      title: 'Address',
      details: [
        'World Trade Centre',
        'Brigade Gateway campus,',
        'Rajajinagar Extn, Bangalore 560055'
      ],
      link: 'https://maps.google.com'
    }
  ]

  return (
    <section id="contact" className="contact section">
      <div className="container">
        <div className="contact-header text-center mb-4">
          <h2 className="contact-title">Get In Touch</h2>
          <p className="contact-subtitle">
            Ready to collaborate or have questions? We'd love to hear from you.
          </p>
        </div>

        <div className="contact-content grid">
          <div className="contact-info">
            <h3>Contact Information</h3>
            <p className="contact-description">
              Reach out to us through any of the following channels. Our team is 
              always ready to assist you with your queries and requirements.
            </p>

            <div className="contact-methods">
              {contactInfo.map((info, index) => (
                <Card key={index} className="contact-method reveal">
                  <CardBody>
                    <div className="method-header">
                      <div className="method-icon">{info.icon}</div>
                      <h4 className="method-title">{info.title}</h4>
                    </div>
                    <div className="method-details">
                      {info.details.map((detail, idx) => (
                        <p key={idx}>{detail}</p>
                      ))}
                    </div>
                    <a href={info.link} className="method-link">
                      Contact via {info.title}
                    </a>
                  </CardBody>
                </Card>
              ))}
            </div>
          </div>

          <div className="contact-form-container">
            <Card className="contact-form-card">
              <CardBody>
                <h3>Send us a Message</h3>
                <form onSubmit={handleSubmit} className="contact-form">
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

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="email">Email Address *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="Enter your email"
                      />
                    </div>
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
                      rows="5"
                      placeholder="Enter your message..."
                    ></textarea>
                  </div>

                  <Button 
                    type="submit" 
                    variant="primary" 
                    size="large"
                    className="submit-btn"
                  >
                    Send Message
                  </Button>
                </form>
              </CardBody>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact