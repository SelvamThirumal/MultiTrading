import React, { useState, useEffect } from 'react'
import Button from '../../components/common/Button/Button'
import Modal from '../../components/common/Modal/Modal'
import { initRevealAnimations } from '../../utils/helpers'
import './Gallery.css'

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedImage, setSelectedImage] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const categories = [
    { id: 'all', name: 'All Projects' },
    { id: 'construction', name: 'Construction' },
    { id: 'interior', name: 'Interior Design' },
    { id: 'projects', name: 'Projects' },
    { id: 'events', name: 'Events' }
  ]

  const galleryItems = [
    {
      id: 1,
      category: 'construction',
      image: 'public/images/projects/construction1.jpeg',
      title: 'Residential Complex',
      description: 'Modern apartment complex with sustainable design'
    },
    {
      id: 2,
      category: 'construction',
      image: 'public/images/projects/construction2.jpeg',
      title: 'Commercial Building',
      description: 'State-of-the-art commercial space development'
    },
    {
      id: 3,
      category: 'interior',
      image: 'public/images/projects/interior1.jpeg',
      title: 'Luxury Villa Interior',
      description: 'Premium interior design for residential villa'
    },
    {
      id: 4,
      category: 'interior',
      image: 'public/images/projects/interior2.jpeg',
      title: 'Office Space Design',
      description: 'Modern workspace interior design'
    },
    {
      id: 5,
      category: 'projects',
      image: 'public/images/projects/project1.jpeg',
      title: 'Project Alpha',
      description: 'Large-scale infrastructure development'
    },
    {
      id: 6,
      category: 'projects',
      image: 'public/images/projects/project2.jpeg',
      title: 'Project Beta',
      description: 'Innovative construction technology implementation'
    },
    {
      id: 7,
      category: 'projects',
      image: 'public/images/projects/project3.jpeg',
      title: 'Project Gamma',
      description: 'Sustainable building practices showcase'
    },
    {
      id: 8,
      category: 'events',
      image: 'public/images/projects/project4.jpeg',
      title: 'Corporate Event',
      description: 'Premium transportation for corporate gathering'
    },
    {
      id: 9,
      category: 'events',
      image: 'public/images/projects/project5.jpeg',
      title: 'VIP Movement',
      description: 'Luxury travel solutions for VIP clients'
    }
  ]

  const filteredItems = selectedCategory === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory)

  useEffect(() => {
    initRevealAnimations()
    window.scrollTo(0, 0)
  }, [])

  const openModal = (image) => {
    setSelectedImage(image)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setSelectedImage(null)
  }

  const navigateImage = (direction) => {
    const currentIndex = galleryItems.findIndex(item => item.id === selectedImage.id)
    let newIndex
    
    if (direction === 'next') {
      newIndex = (currentIndex + 1) % galleryItems.length
    } else {
      newIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length
    }
    
    setSelectedImage(galleryItems[newIndex])
  }

  return (
    <div className="gallery-page">
      {/* Hero Section */}
      <section className="gallery-hero">
        <div className="container">
          <div className="gallery-hero-content">
            <h1 className="gallery-hero-title fade-in-up">Project Gallery</h1>
            <p className="gallery-hero-subtitle fade-in-up">
              Explore our portfolio of successful projects and innovative solutions
            </p>
            <div className="gallery-hero-actions fade-in-up">
              <Button 
                variant="primary" 
                size="large" 
                onClick={() => document.getElementById('gallery-grid').scrollIntoView({ behavior: 'smooth' })}
              >
                View Projects
              </Button>
              <Button 
                variant="secondary" 
                size="large" 
                as="a" 
                href="/contact"
              >
                Start Your Project
              </Button>
            </div>
          </div>
        </div>
        <div className="gallery-hero-overlay"></div>
      </section>

      {/* Gallery Filter */}
      <section className="gallery-filter-section section">
        <div className="container">
          <div className="section-header text-center mb-4">
            <h2>Our Work Showcase</h2>
            <p>Browse through our diverse portfolio of completed projects</p>
          </div>

          <div className="filter-controls">
            {categories.map(category => (
              <button
                key={category.id}
                className={`filter-btn ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.name}
              </button>
            ))}
          </div>

          <div id="gallery-grid" className="gallery-grid">
            {filteredItems.map((item, index) => (
              <div 
                key={item.id} 
                className={`gallery-item reveal ${item.category}`}
                onClick={() => openModal(item)}
              >
                <div className="gallery-image">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    onError={(e) => {
                      e.target.src = '/images/hero-bg.jpg'
                    }}
                  />
                  <div className="gallery-overlay">
                    <div className="gallery-content">
                      <h3 className="gallery-title">{item.title}</h3>
                      <p className="gallery-description">{item.description}</p>
                      <span className="view-btn">View Details</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="no-results text-center">
              <h3>No projects found in this category</h3>
              <p>Please select a different category to view our projects.</p>
              <Button 
                variant="primary" 
                onClick={() => setSelectedCategory('all')}
              >
                View All Projects
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="gallery-stats section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item reveal">
              <div className="stat-number">50+</div>
              <div className="stat-label">Projects Completed</div>
            </div>
            <div className="stat-item reveal">
              <div className="stat-number">25+</div>
              <div className="stat-label">Happy Clients</div>
            </div>
            <div className="stat-item reveal">
              <div className="stat-number">5+</div>
              <div className="stat-label">Years Experience</div>
            </div>
            <div className="stat-item reveal">
              <div className="stat-number">100%</div>
              <div className="stat-label">Quality Assurance</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="gallery-cta section">
        <div className="container">
          <div className="cta-content text-center">
            <h2>Ready to Start Your Project?</h2>
            <p>Let's work together to bring your vision to life with our expertise and innovation</p>
            <div className="cta-actions">
              <Button 
                variant="primary" 
                size="large" 
                as="a" 
                href="/contact"
              >
                Get Free Consultation
              </Button>
              <Button 
                variant="secondary" 
                size="large" 
                as="a" 
                href="/ventures"
              >
                Explore Our Services
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Image Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={selectedImage?.title}
        size="large"
      >
        {selectedImage && (
          <div className="image-modal-content">
            <div className="modal-image-container">
              <img 
                src={selectedImage.image} 
                alt={selectedImage.title}
                onError={(e) => {
                  e.target.src = '/images/hero-bg.jpg'
                }}
              />
              <button className="modal-nav modal-prev" onClick={() => navigateImage('prev')}>
                ‹
              </button>
              <button className="modal-nav modal-next" onClick={() => navigateImage('next')}>
                ›
              </button>
            </div>
            <div className="modal-details">
              <h3>{selectedImage.title}</h3>
              <p>{selectedImage.description}</p>
              <div className="modal-tags">
                <span className="modal-tag">{selectedImage.category}</span>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

export default Gallery