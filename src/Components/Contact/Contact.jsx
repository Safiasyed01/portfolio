import React from 'react'
import './Contact.css'
const Contact = () => {
  return (
    <div className='contact'>
      <h1>Let's Work Together</h1>
      <p> Open to freelance web projects and internships. 
        Based in Peshawar — fully  available remotely. </p>
      
      <div className='contact-card'>
      <a href='mailto:safiaasyed09@gmail.com' className='email'>safiaasyed09@gmail.com</a>
      </div>

     <div className='contact-links'>
        <a href='https://www.linkedin.com/in/safia-syed-7932b8326/' target='_blank' rel='safia'> <button className='lin'>LinkedIn</button> </a>

        <a href='https://github.com/safiasyed01' target='_blank' rel='safia'> <button className='git'>GitHub</button> </a>
     </div>
    </div>
    

  )
}

export default Contact