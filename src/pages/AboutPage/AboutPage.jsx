import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Button from '../../components/common/Button/Button'
import Card, { CardBody } from '../../components/common/Card/Card'
import { getCompanyInfo, getCoreValues, getFuturePlans, getLeadership } from '../../utils/data.js'
import { initRevealAnimations } from '../../utils/helpers.js'
import './AboutPage.css'

const AboutPage = () => {
  const companyInfo = getCompanyInfo()
  const coreValues = getCoreValues()
  const futurePlans = getFuturePlans()
  const leaders = getLeadership()

  useEffect(() => {
    initRevealAnimations()
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="about-hero-content">
            <h1 className="about-hero-title fade-in-up">About Universal MultiTrading Inc</h1>
            <p className="about-hero-subtitle fade-in-up">
              A subsidiary of Fenix Group - Innovating for a Better Tomorrow
            </p>
            <div className="about-hero-actions fade-in-up">
              <Button 
                variant="primary" 
                size="large" 
                as={Link} 
                to="/contact"
              >
                Get In Touch
              </Button>
              <Button 
                variant="secondary" 
                size="large" 
                as={Link} 
                to="/ventures"
              >
                Explore Our Ventures
              </Button>
            </div>
          </div>
        </div>
        <div className="about-hero-overlay"></div>
      </section>

      {/* Company Overview */}
      <section className="company-overview section">
        <div className="container">
          <div className="overview-content grid">
            <div className="overview-text">
              <h2>Our Journey</h2>
              <p>
                Founded in {companyInfo.founded}, Universal MultiTrading Inc (a subsidiary of Fenix Group) 
                is a rapidly growing conglomerate with a strong presence in multiple industries. 
                Our journey began with a vision to build businesses that not only generate 
                economic value but also contribute positively to society.
              </p>
              <p>
                Comprising of Partners namely, Manjunath S Chetty, Ahamed Basha and Col Chennakeshava Rao, 
                Universal MultiTrading Inc has become a trusted name in construction, exports, 
                interior solutions, trading, travel services, healthcare, automobile care, and more.
              </p>
              
              <div className="mission-vision">
                <Card className="mission-card reveal">
                  <CardBody>
                    <h3>Our Vision</h3>
                    <p>{companyInfo.vision}</p>
                  </CardBody>
                </Card>
                
                <Card className="mission-card reveal">
                  <CardBody>
                    <h3>Our Mission</h3>
                    <ul className="mission-list">
                      {companyInfo.mission.map((point, index) => (
                        <li key={index}>{point}</li>
                      ))}
                    </ul>
                  </CardBody>
                </Card>
              </div>
            </div>
            
            <div className="overview-image reveal">
              <div className="image-container">
                <img 
                  src="public/images/multi.jpeg" 
                  alt="Universal MultiTrading Inc Office"
                  onError={(e) => {
                    e.target.src = 'public/images/multi.jpeg'
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="core-values-section section">
        <div className="container">
          <div className="section-header text-center mb-4">
            <h2>Our Core Values</h2>
            <p>The principles that guide our business decisions and operations</p>
          </div>
          
          <div className="values-grid">
            {coreValues.map((value, index) => (
              <Card key={index} hover className="value-card reveal">
                <CardBody className="text-center">
                  <div className="value-icon">{value.icon}</div>
                  <h3 className="value-title">{value.title}</h3>
                  <p className="value-description">{value.description}</p>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="leadership-section section">
        <div className="container">
          <div className="section-header text-center mb-4">
            <h2>Our Leadership Team</h2>
            <p>Meet the visionary partners driving our success</p>
          </div>
          
          <div className="leaders-grid">
            {leaders.map((leader, index) => (
              <Card key={index} hover className="leader-card reveal">
                <div className="leader-image">
                  <img 
                    src={leader.image} 
                    alt={leader.name}
                    onError={(e) => {
                      e.target.src = 'public/images/multi.jpeg'
                    }}
                  />
                </div>
                <CardBody className="text-center">
                  <h3 className="leader-name">{leader.name}</h3>
                  <p className="leader-role">{leader.role}</p>
                  <p className="leader-description">{leader.description}</p>
                  <div className="leader-expertise">
                    <strong>Expertise:</strong>
                    <div className="expertise-tags">
                      {leader.expertise.map((skill, idx) => (
                        <span key={idx} className="expertise-tag">{skill}</span>
                      ))}
                    </div>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Future Plans */}
      <section className="future-plans-section section">
        <div className="container">
          <div className="section-header text-center mb-4">
            <h2>Future Expansion Plans</h2>
            <p>Our vision for growth and diversification</p>
          </div>
          
          <div className="plans-grid">
            {futurePlans.map((plan, index) => (
              <Card key={index} hover className="plan-card reveal">
                <CardBody>
                  <div className="plan-header">
                    <div className="plan-icon">🚀</div>
                    <h3 className="plan-category">{plan.category}</h3>
                  </div>
                  <p className="plan-description">{plan.description}</p>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about-cta section">
        <div className="container">
          <div className="cta-content text-center">
            <h2>Ready to Grow With Us?</h2>
            <p>Join our journey of innovation and excellence</p>
            <div className="cta-actions">
              <Button 
                variant="primary" 
                size="large" 
                as={Link} 
                to="/contact"
              >
                Partner With Us
              </Button>
              <Button 
                variant="secondary" 
                size="large" 
                as={Link} 
                to="/ventures"
              >
                Explore Ventures
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutPage