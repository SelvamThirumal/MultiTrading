import React, { useEffect } from 'react'
import Hero from '../../components/Hero/Hero'
import About from '../../components/About/About'
import Ventures from '../../components/Ventures/Ventures'
import Leadership from '../../components/Leadership/Leadership'
import Contact from '../../components/Contact/Contact'
import { initRevealAnimations } from '../../utils/helpers'
import './Home.css'

const Home = () => {
  useEffect(() => {
    initRevealAnimations()
  }, [])

  return (
    <div className="home-page">
      <Hero />
      <About />
      <Ventures />
      <Leadership />
      <Contact />
    </div>
  )
}

export default Home