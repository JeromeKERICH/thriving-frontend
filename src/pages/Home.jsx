import React, { useEffect } from 'react'
import HeroSection from '../home/Hero'
import OurStorySection from '../home/Story'
import WhySection from '../home/Why'
import CTASection from '../home/CTA'
import TestimonialSection from '../home/Testimonials'

const Home = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }
    , []);
  return (
    <div>
      <HeroSection/>
      <OurStorySection/>
      <WhySection/>
      <CTASection/>
      <TestimonialSection/>
    </div>
  )
}

export default Home
