import React from 'react'
import './App.css'

import Nav from './Components/Navbar/Nav'
import Skills from './Components/skills/Skills'
import Projects from './Components/projects/Projects'
import Certs from './Components/Certs/Certs'
import Experience from './Components/Experiece/Experience'
import Contact from './Components/Contact/Contact'
import About from './Components/About/About'
function App() {
  return (
   
    <>
     <Nav />
    <div id="about"><About /></div>
    <div id="skills"><Skills /></div>
    <div id="projects"><Projects /></div>
    <div id= "certs"> <Certs/> </div>
    <div id="experience"><Experience /></div>
    <div id="contact"><Contact /></div>
    </>

    
    

  )
  
}

export default App