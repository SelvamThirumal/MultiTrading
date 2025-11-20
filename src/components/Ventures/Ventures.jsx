import React from 'react'
import { Link } from 'react-router-dom'
import Button from '../common/Button/Button'
import Card, { CardBody } from '../common/Card/Card'
import './Ventures.css'

const Ventures = () => {
  const ventures = [
    {
      id: 1,
      name: 'Universel Builders & Developers',
      description:
        'Specializing in residential and commercial construction, focusing on high-quality apartments, villas, and plotted site developments.',
      image: '/images/fenix-builders.jpeg',
      link: '/ventures#builders'
    },
    {
      id: 2,
      name: 'Universel Exports & Imports',
      description:
        'Currently exporting premium quality rice to Saudi Arabia, expanding to other international markets and exploring new product categories.',
      image: '/images/fenix-exports.jpeg',
      link: '/ventures#exports'
    },
    {
      id: 3,
      name: 'Universel Interior Solutions',
      description:
        'Complete end-to-end interior design and execution service provider for residential and commercial spaces.',
      image: '/images/fenix-interior.jpeg',
      link: '/ventures#interior'
    },
    {
      id: 4,
      name: 'Universel Multi Trading',
      description:
        'Engaged in TMT Steel Trading, with vision to diversify into various commodities and trading opportunities.',
      image: '/images/fenix-multitrading.jpeg',
      link: '/ventures#trading'
    },
    {
      id: 5,
      name: 'Universel Travel Solutions',
      description:
        'Premium transportation service for large events, weddings, and VIP movements with tailored concierge services.',
      image: '/images/fenix-travel.jpeg',
      link: '/ventures#travel'
    },
    {
      id: 6,
      name: 'Universel Foundation',
      description:
        'Non-profit initiative committed to social welfare, providing free medicines, scholarships, and fulfilling fundamental human needs.',
      image: '/images/fenix-foundation.jpeg',
      link: '/ventures#foundation'
    },
    {
      id: 7,
      name: 'Le Acqua',
      description:
        'Trusted packaged drinking water brand ensuring safe and clean drinking water for individuals and businesses.',
      image: '/images/le-aqua.jpeg',
      link: '/ventures#acqua'
    },
    {
      id: 8,
      name: 'Med-X Pharma',
      description:
        'Wholesale and retail pharmacy chain making quality medicines and healthcare products accessible and affordable.',
      image: '/images/med-x-pharma.jpeg',
      link: '/ventures#pharma'
    },
    {
      id: 9,
      name: 'Autofix Car Care & Services',
      description:
        'One-stop destination for car repairs, detailing, and painting, delivering high-quality automobile maintenance service.',
      image: '/images/autofix-car-care.jpeg',
      link: '/ventures#car-care'
    }
  ]

  return (
    <section id="ventures" className="ventures section">
      <div className="container">

        {/* ⭐ One-time animation applied */}
        <div className="ventures-header text-center mb-4">
          <h2 className="ventures-title no-scroll-animate">Our Business Ventures</h2>
          <p className="ventures-subtitle no-scroll-animate">
            Diverse industries, unified excellence - Building a better tomorrow through innovation and quality
          </p>
        </div>

        <div className="ventures-grid">
          {ventures.map((venture) => (
            <Card key={venture.id} hover className="venture-card reveal">
              
              <div className="venture-image">
                <img
                  src={venture.image}
                  alt={venture.name}
                  onError={(e) => (e.target.src = '/images/multi.jpeg')}
                />

                <div className="venture-overlay">
                  <div className="venture-number">0{venture.id}</div>
                </div>
              </div>

              <CardBody>
                <h3 className="venture-name">{venture.name}</h3>
                <p className="venture-description">{venture.description}</p>

                <Button
                  variant="secondary"
                  size="small"
                  as={Link}
                  to={venture.link}
                >
                  Learn More
                </Button>
              </CardBody>
            </Card>
          ))}
        </div>

        <div className="ventures-cta text-center mt-4 no-scroll-animate">
          <h1>Ready to Colabrate?</h1>
          <p>Join us in our journey of growth and innovation</p>

          <div className="cta-actions">
            <Button variant="primary" size="large" as={Link} to="/contact">
              Partner With Us
            </Button>

            <Button variant="primary" size="large" as={Link} to="/ventures">
              View All Ventures
            </Button>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Ventures
