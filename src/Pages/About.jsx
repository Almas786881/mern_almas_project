import React from 'react'

const About = () => {
  return (
    <div className="about-container">
      <h1>About AgroDirect</h1>
      <div className="about-content">
        <p>
          AgroDirect is your premier destination for fresh, high-quality agricultural products. 
          We connect farmers directly with consumers, ensuring the freshest produce reaches your table.
        </p>
        <div className="features">
          <h3>Our Features:</h3>
          <ul>
            <li>Direct from farm to table</li>
            <li>100% organic products</li>
            <li>Competitive pricing</li>
            <li>Fast delivery</li>
            <li>Quality guarantee</li>
          </ul>
        </div>
        <div className="mission">
          <h3>Our Mission</h3>
          <p>
            To revolutionize the agricultural marketplace by providing a platform that benefits 
            both farmers and consumers, promoting sustainable farming practices and ensuring 
            food security for all.
          </p>
        </div>
      </div>
    </div>
  )
}

export default About