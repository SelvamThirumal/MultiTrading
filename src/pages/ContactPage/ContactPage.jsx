import React, { useState, useEffect } from 'react'
import emailjs from "emailjs-com"
import './ContactPage.css' 

const ContactPage = () => {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      phone: formData.phone,
      subject: formData.subject,
      message: formData.message,
    }

    emailjs
      .send(
        service_iz40ben,      // ✔ Your Service ID
      template_fcb7s4u,     // ✔ Your Template ID
        templateParams,
        FEjlc8RmRbqWu-95     // ✔ Your Public Key
      )
      .then(() => {
        alert("Message sent successfully ✔️")
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        })
        setIsSubmitting(false)
      })
      .catch((error) => {
        console.error("Email Error:", error)
        alert("Failed to send message ❌ Try again.")
        setIsSubmitting(false)
      })
  }

  // Same custom button
  const Button = ({ type, className, disabled, children }) => (
    <button 
      type={type} 
      className={className} 
      disabled={disabled}
    >
      {children}
    </button>
  );

  return (
    <div className="contact-wrapper">

      <div className="contact-container">

        {/* LEFT SIDE */}
        <div className="left-box">

          <h2 className="left-title">UNIVERSAL VENTURES</h2>

          <div className="info-row">
            <span className="icon">📍</span>
            <div>
              <h4>OUR OFFICE</h4>
              <p>Prestige Trade Tower</p>
              <p>Level 11, The Executive Centre</p>
              <p>High Grounds, Palace Road</p>
              <p>Bangalore 560001</p>
            </div>
          </div>

          <div className="info-row">
            <span className="icon">📞</span>
            <div>
              <h4>CONTACT</h4>
              <p>9972437119</p>
            </div>
          </div>

          <div className="info-row">
            <span className="icon">📧</span>
            <div>
              <h4>EMAIL US</h4>
              <p>universalventuresglobal@gmail.com</p>
            </div>
          </div>

          <hr className="divider" /> 

          <h4 className="map-title">FIND US ON THE MAP</h4>

          <div className="map-box">
            <iframe
              title="office-map"
              width="100%"
              height="200"
              style={{ border: 0, borderRadius: "16px" }}
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.256242912509!2d77.58003617602823!3d12.9976582147737!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae163ef1eba8b1%3A0xd67660d29f4a9585!2sPrestige%20Trade%20Tower!5e0!3m2!1sen!2sin!4v1705617777000!5m2!1sen!2sin"
              loading="lazy"
              allowFullScreen
            ></iframe>
          </div>

        </div>

        {/* RIGHT SIDE FORM */}
        <div className="right-box">

          <h2 className="right-title">Send Your Inquiry</h2>

          <form className="right-form" onSubmit={handleSubmit}>

            <input 
              type="text"
              name="name"
              placeholder="Full Name"
              required
              value={formData.name}
              onChange={handleChange}
            />

            <input 
              type="email"
              name="email"
              placeholder="Email Address"
              required
              value={formData.email}
              onChange={handleChange}
            />

            <input 
              type="tel"
              name="phone"
              placeholder="Phone (Optional)"
              value={formData.phone}
              onChange={handleChange}
            />

            <select
              name="subject"
              required
              value={formData.subject}
              onChange={handleChange}
            >
              <option value="">-- Service Required --</option>
              <option value="business">Business Inquiry</option>
              <option value="support">Customer Support</option>
              <option value="partnership">Partnership</option>
            </select>

            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              required
              value={formData.message}
              onChange={handleChange}
            ></textarea>

            <Button 
              type="submit"
              className="submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending..." : "Send Inquiry"}
            </Button>

          </form>

        </div>

      </div>

    </div>
  )
}

export default ContactPage
