import React from 'react'
import './Experience.css'

const experiences = [
  {
    role: 'Frontend Developer Intern',
    company: 'Women Fortune Tech',
    duration: 'Nov 2025 - Dec 2025',
    description: 'Built and maintained React components, worked on UI fixes and styling improvements.'
  },
  {
    role: 'Frontend Developer Intern',
    company: 'Women Fortune Tech',
    duration: 'Nov 2025 - Dec 2025',
    description: 'Built and maintained React components, worked on UI fixes and styling improvements.'
  }

  
    
  
]

const Experience = () => {
  return (
    <div className='experience'>
      <h1>Experience</h1>
      <p>Here's what I've done so far:</p>

      <div className='experience-container'>
        {experiences.map((exp, index) => (
          <div className='experience-item' key={index}>
            <h3>{exp.role}</h3>
            <div className='duration'>
              <span>{exp.company}</span>
              <p>{exp.duration}</p>
            </div>
            <p>{exp.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Experience