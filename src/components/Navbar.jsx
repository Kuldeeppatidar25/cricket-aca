import { useState } from 'react'
import './Navbar.css'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const scrollToSection = (id) => {
    setIsOpen(false)
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-brand" onClick={() => scrollToSection('hero')}>
          <img src="/logo.svg" alt="FUTURE Cricket Academy" className="brand-logo" />
        </div>

        <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <button onClick={() => scrollToSection('hero')} className="nav-link">Home</button>
          <button onClick={() => scrollToSection('facilities')} className="nav-link">Facilities</button>
          <button onClick={() => scrollToSection('coaches')} className="nav-link">Coaches</button>
          <button onClick={() => scrollToSection('admission-form')} className="nav-link">Admission</button>
          <button className="nav-link contact-btn">Contact Us</button>
        </div>

        <div className={`hamburger ${isOpen ? 'active' : ''}`} onClick={() => setIsOpen(!isOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  )
}
