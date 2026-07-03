import React from 'react'
import './Projects.css'
const Projects = () => {
  return (
    <div className='projects' >
      <h1>Things I've Built</h1>
      <p>Here are some of the projects I've worked on:</p>

      <div className="projects-container">
      
      <div className="project-card">
        <h3>Project 1</h3>
        <p>Description of Project 1</p>

      </div>

      <div className="project-card">
        <h3>Project 2</h3>
        <p>Description of Project 2</p>
      </div>

      <div className="project-card">
        <h3>Project 3</h3>
        <p>Description of Project 3</p>
      </div>
    </div>
    </div>
  )
}

export default Projects