import React from 'react'
import Card, { CardBody } from '../common/Card/Card'
import './Leadership.css'

const Leadership = () => {
  const leaders = [
    {
      name: 'Manjunath S Chetty',
      role: 'Partner',
      image: '/images/leadership/manjunath-chetty.jpg',
      description: 'Visionary leader with extensive experience in business development and strategic planning.'
    },
    {
      name: 'Ahamed Basha',
      role: 'Partner', 
      image: '/images/leadership/ahamed-basha.jpg',
      description: 'Expert in operations management and driving growth across diverse business verticals.'
    },
    {
      name: 'Col Chennakeshava Rao',
      role: 'Partner',
      image: '/images/leadership/chennakeshava-rao.jpg',
      description: 'Seasoned professional with strong leadership skills and expertise in project management.'
    }
  ]

  return (
    <section id="leadership" className="leadership section">
      <div className="container">
        <div className="leadership-header text-center mb-4">
          <h2 className="leadership-title">Our Leadership</h2>
          <p className="leadership-subtitle">
            Meet the visionary partners driving Universal MultiTrading Inc towards excellence
          </p>
        </div>

        <div className="leaders-grid">
          {leaders.map((leader, index) => (
            <Card key={index} hover className="leader-card reveal">
              <div className="leader-image">
                <img 
                  src={leader.image} 
                  alt={leader.name}
                  onError={(e) => {
                    e.target.src = '/images/hero-bg.jpg'
                  }}
                />
                <div className="leader-overlay">
                  <div className="social-links">
                    <a href="#" aria-label="LinkedIn">in</a>
                    <a href="#" aria-label="Twitter">tw</a>
                    <a href="#" aria-label="Email">@</a>
                  </div>
                </div>
              </div>
              <CardBody className="text-center">
                <h3 className="leader-name">{leader.name}</h3>
                <p className="leader-role">{leader.role}</p>
                <p className="leader-description">{leader.description}</p>
              </CardBody>
            </Card>
          ))}
        </div>

        <div className="leadership-stats">
          <div className="stat-item reveal">
            <div className="stat-icon">🎯</div>
            <h4>Vision Driven</h4>
            <p>Clear vision for sustainable growth and social impact</p>
          </div>
          <div className="stat-item reveal">
            <div className="stat-icon">🚀</div>
            <h4>Experience</h4>
            <p>Combined decades of industry expertise</p>
          </div>
          <div className="stat-item reveal">
            <div className="stat-icon">🌟</div>
            <h4>Innovation</h4>
            <p>Pioneering new approaches in multiple industries</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Leadership