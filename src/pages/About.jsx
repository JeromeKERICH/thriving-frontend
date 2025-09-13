import React, { useEffect } from 'react'
import AboutHero from '../components/about/AboutHero'
import AboutSection from '../components/about/AboutUs'
import MissionSection from '../components/about/Mission'
import DifferenceSection from '../components/about/Why'

const About = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
      }
        , []);
  return (
    <div>
      <AboutHero/>
      <AboutSection/>
      <MissionSection/>
      <DifferenceSection/>
    </div>
  )
}

export default About
