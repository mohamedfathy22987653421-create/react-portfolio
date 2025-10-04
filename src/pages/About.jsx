import profileImg from '../assets/profile.jpg';
import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-page">

      <h1>About Me</h1>
      <div className="about-content">
        <div className="about-text">
          <p>
            Hello! I'm <strong>Mohamed Fathy</strong>, a passionate Front-End web developer
            with experience in building modern web applications using React, JavaScript, and other technologies.
          </p>
          <h3>Skills:</h3>
          <ul className="skills">
            <li>HTML</li>
            <li>CSS</li>
            <li>JavaScript</li>
            <li>React.js</li>
            <li>Redux</li>
            <li>Node.js</li>
          </ul>

          <h3>Education:</h3>
          <p> I Study Systems And Information – CIS</p>
        </div>

        <div className="about-image">
            <img src={profileImg} alt="profile" />
        </div>
      </div>
    </div>
  );
};

export default About;