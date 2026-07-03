import React, { useState } from 'react'
import './Nav.css'

const Nav = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav>
      <div className="logo">
        <b>safia syed</b>
      </div>

      <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </button>

      <ul className={menuOpen ? 'nav-links open' : 'nav-links'}>
        <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
        <li><a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a></li>
        <li><a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a></li>
        <li><a href="#certs" onClick={() => setMenuOpen(false)}>Certificates</a></li>
        <li><a href="#experience" onClick={() => setMenuOpen(false)}>Experience</a></li>
        <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
      </ul>
    </nav>
  )
}

export default Nav