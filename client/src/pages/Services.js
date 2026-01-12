// src/pages/Services.js
import React from 'react';
import { FaBookOpen, FaChalkboardTeacher, FaRegNewspaper, FaChartLine } from 'react-icons/fa';

const Services = () => {
  return (
    <section className="services-section">
      <div className="services-container">
        <h5 className="services-subtitle">SERVICES</h5>
        <h2 className="services-title">Our Latest Services</h2>

        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon"><FaBookOpen /></div>
            <h4>What we do</h4>
            <p>We help empower underprivileged children with quality education.</p>
          </div>

          <div className="service-card">
            <div className="service-icon"><FaChalkboardTeacher /></div>
            <h4>How we do it</h4>
            <p>We help these children continue their education through digital initiatives.</p>
          </div>

          <div className="service-card">
            <div className="service-icon"><FaRegNewspaper /></div>
            <h4>Make a difference</h4>
            <p>₹ 3,000 can help a child build a life and add wings to their dreams.</p>
          </div>

          <div className="service-card">
            <div className="service-icon"><FaChartLine /></div>
            <h4>Lives benefitted so far</h4>
            <p>Over 50k+ children have benefitted so far with thousands more to go.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
