import React from 'react'
import image from '../../assets/images/image.jpeg'
import './About.css'

const About = () => {
  return (
    <div className="container">
      <div className="textSide">
        <p className="greeting">Hi, I'm</p>
        <h1 className="name">Safia Syed</h1>
        <h2 className="title">Frontend Developer</h2>
        <p className="bio">
          I build clean, fast, and responsive web experiences. I specialize 
          in React, transforming ideas into modern, intuitive interfaces that 
          are both visually appealing and high-performing. Whether it's a 
          portfolio, business website, or web application — I focus on clean, 
          maintainable code that delivers an exceptional user experience.
        </p>
        <a href="#projects">
          <button className="btn">View My Work</button>
        </a>
      </div>

      <div className="imageSide">
        <img src={image} alt="Profile" />
      </div>
    </div>
  )
}

export default About