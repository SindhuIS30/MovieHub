import React from 'react';
import "./index.css";

const About = () => {
  return (
    <div className="about-container">
      <h1 className="about-heading">About Our Movie Website</h1>
      <p className="about-text">
        Welcome to <span className="accent">MovieZone</span>, your ultimate destination for discovering and exploring the latest and greatest movies. Our platform provides a vast collection of films from different genres, helping movie lovers stay updated with trending, popular, and top-rated movies.
      </p>

      <h2 className="about-subheading">🎬 Our Mission</h2>
      <p className="about-text">
        Our goal is to provide movie enthusiasts with an easy and engaging way to find details about their favorite films, actors, and upcoming releases. With a user-friendly interface and real-time updates, we ensure you never miss out on the best cinematic experiences.
      </p>

      <h2 className="about-subheading">🔧 Technologies Used</h2>
      <ul className="about-list">
        <li>⚛️ React.js - Frontend UI</li>
        <li>🎞️ TMDB API - Movie Database</li>
        <li>🎨 CSS - Styling & Layout</li>
        <li>🚀 React Router - Navigation</li>
      </ul>

      <h2 className="about-subheading">👨‍💻 Meet the Creator</h2>
      <p className="about-text">
        This project was developed by an enthusiastic web developer passionate about movies and technology. If you have any suggestions or feedback, feel free to reach out!
      </p>
    </div>
  );
};

export default About;
