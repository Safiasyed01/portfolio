
import React from 'react'
import './Skills.css'

const Skills = () => {
  return (
    <div className='skills' id='skills'>
      <h1>What I work with</h1>
      <div className="skills-container">

        <div className="skill-card">
          <h3>WEB DEVELOPMENT</h3>
          <div className="skills-list">
            <ul>
              <li>HTML5</li>
              <li>CSS3</li>
              <li>Bootstrap</li>
              <li>Tailwind</li>
              <li>JavaScript</li>
              <li>React</li>
              <li>Express.js</li>
              <li>Node.js</li>
            </ul>
          </div>
        </div>

        <div className="skill-card">
          <h3>CS FUNDAMENTALS</h3>
          <div className="skills-list">
            <ul>
              <li>Data Structures</li>
              <li>Algorithms</li>
              <li>Database Management</li>
              <li>Operating Systems</li>
              <li>Python</li>
              <li>SQL</li>
            </ul>
          </div>
        </div>

        <div className="skill-card">
          <h3>CYBERSECURITY</h3>
          <div className="skills-list">
            <ul>
              <li>Network Security</li>
              <li>Penetration Testing</li>
              <li>Kali Linux</li>
              
            </ul>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Skills