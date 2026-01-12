// src/components/VisionMission.js
import React from 'react';
import visionImage from '../assets/vision.jpeg';
import missionImage from '../assets/mission.jpeg';

const Vision = () => {
  return (
    <div className="vision-mission-wrapper">
      {/* Vision Section */}
      <section className="vision-section">
        <div className="vision-content">
          <div className="vision-image">
            <img src={visionImage} alt="Vision" />
          </div>
          <div className="vision-text">
            <h2>VISION</h2>
            <p><strong>Empowering a hunger-free world by:</strong></p>
            <ul>
              <li>Rescuing surplus food with dignity.</li>
              <li>Nourishing vulnerable communities with love.</li>
              <li>Inspiring a culture of sharing and caring.</li>
              <li>Innovating sustainable food solutions.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission-section">
        <div className="mission-content">
          <div className="mission-image">
            <img src={missionImage} alt="Mission" />
          </div>
          <div className="mission-text">
            <h2>MISSION</h2>
            <p><strong>Our Mission is to:</strong></p>
            <ul>
              <li>Collect and distribute surplus food to those in need.</li>
              <li>Provide nutritious meals to vulnerable communities.</li>
              <li>Reduce food waste and promote sustainable practices.</li>
              <li>Foster a culture of sharing, caring, and community engagement.</li>
              <li>Empower individuals and organizations to join us in the fight against hunger.</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
    
  );
};

export default Vision;
