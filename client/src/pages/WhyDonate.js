// src/components/WhyDonate.js
import React from 'react';
import { Link } from 'react-router-dom';

const WhyDonate = () => {
  return (
    <div className="why-donate-section">
      <div className="why-donate-card">
        <p className="dash">-</p>
        <h2>Why Donate food ?</h2>
        <p className="donate-text">
          Food donation is a crucial part of helping vulnerable communities and needy people in a world where hunger and food insecurity still exist.
          Giving people their basic needs extends beyond just satisfying their bellies; it sustains lives, encourages optimism, and has a positive effect on society.
          The "Meal Angel" recognizes the crucial role that food contributions play in resolving the urgent problem of hunger and seeks to significantly improve the lives of people who are experiencing food scarcity.
        </p>
        <Link to="/donate"><button className="donate-button">DONATE</button> </Link>
        <p className="dash">-</p>
      </div>
    </div>
  );
};

export default WhyDonate;
