import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Button from '../common/Button/Button'
import './Hero.css'

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      image: '/images/FenixMultiTrading.jpeg',
      title: 'Innovating for a Better Tomorrow',
      subtitle: 'Leading diverse industries with excellence, innovation, and ethical business practices',
      buttonText: 'Explore Our Ventures',
      buttonLink: '/ventures'
    },
    {
      image: '/images/FenixBuilders.jpeg',
      title: 'Building Sustainable Futures',
      subtitle: 'Quality construction and modern infrastructure for residential and commercial spaces',
      buttonText: 'View Projects',
      buttonLink: '/gallery'
    },
    {
      image: '/images/Med_x.jpeg',
      title: 'Healthcare Excellence',
      subtitle: 'Making quality medicines and healthcare products accessible to everyone',
      buttonText: 'Learn More',
      buttonLink: '/ventures'
    }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [slides.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <section className="hero">
      <div className="hero-slides">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="hero-overlay"></div>
            <div className="container">
              <div className="hero-content">
                <h1 className="hero-title fade-in-up">{slide.title}</h1>
                <p className="hero-subtitle fade-in-up">{slide.subtitle}</p>

                <div className="hero-actions fade-in-up">
                  <Button 
                    variant="primary"
                    size="large"
                    as={Link}
                    to={slide.buttonLink}
                    className="hero-btn"
                  >
                    {slide.buttonText}
                  </Button>

                  <Button 
                    variant="secondary"
                    size="large"
                    as={Link}
                    to="/about"
                    className="hero-btn"
                  >
                    Learn About Us
                  </Button>
                </div>

              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="hero-control hero-prev" onClick={prevSlide}>‹</button>
      <button className="hero-control hero-next" onClick={nextSlide}>›</button>

      <div className="hero-indicators">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`hero-indicator ${index === currentSlide ? 'active' : ''}`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>

      <div className="scroll-indicator">
        <div className="scroll-arrow"></div>
      </div>
    </section>
  )
}

export default Hero
