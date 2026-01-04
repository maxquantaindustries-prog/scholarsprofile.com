import React, { useEffect } from 'react'
import Header from '../components/sample-profile/Header'
import Hero from '../components/sample-profile/Hero'
import About from '../components/sample-profile/About'
import ResearchSummary from '../components/sample-profile/ResearchSummary'
import Publications from '../components/sample-profile/Publications'
import EducationExperience from '../components/sample-profile/EducationExperience'
import Projects from '../components/sample-profile/Projects'
import Contact from '../components/sample-profile/Contact'
import Footer from '../components/sample-profile/Footer'

const SampleProfile: React.FC = () => {
  useEffect(() => {
    // Enable smooth scrolling
    document.documentElement.style.scrollBehavior = 'smooth'
    return () => {
      document.documentElement.style.scrollBehavior = 'auto'
    }
  }, [])

  return (
    <div className="bg-slate-900 min-h-screen text-slate-100 font-sans selection:bg-teal-500/30">
      <Header />
      <main>
        <Hero />
        <About />
        <ResearchSummary />
        <EducationExperience />
        <Publications />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default SampleProfile
