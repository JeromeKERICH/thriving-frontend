import React, { useEffect } from 'react'
import ProgramsHero from '../components/programs/ProgHero'
import ProgramsSection from '../components/programs/Program'

const Programs = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
      }, []);
  return (
    <div>
      <ProgramsHero/>
      <ProgramsSection/>
    </div>
  )
}

export default Programs
