import React from 'react'
import './Certs.css'

const certsData = [
  {
    certs: "Web Development Course",
    year: "2024–2025",
    company: "Saylani SMIT",
  },
  {
    certs: "Front-End Internship",
    year: "2025",
    company: "Code Alpha",
  },
];

const Certs = () => {
  return (
    <section className="certs">
      <h1>Credentials</h1>

      <div className="certificates">
        {certsData.map((cert, index) => (
          <div className="certs-item" key={index}>
            <div className="top-row">
              <h3>{cert.certs}</h3>
              <span className="duration">{cert.year}</span>
            </div>

            <p>{cert.company}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certs