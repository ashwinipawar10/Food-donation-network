// src/pages/Footer.js
import React from 'react';

const Footer = () => {
  return (
    <>
      <section className="stats-section">
        <div className="stats-left">
          <h1>27</h1>
          <p>Year<br />Experienced</p>
        </div>
        <div className="stats-right">
          <div className="stat-box">
            <h2>46,023</h2>
            <p>children<br />enrolled</p>
          </div>
          <div className="stat-box">
            <h2>189</h2>
            <p>Mission<br />Education Centres</p>
          </div>
          <div className="stat-box">
            <h2>21</h2>
            <p>States<br />Across India</p>
          </div>
        </div>
      </section>

      <footer className="main-footer">
        <p>Email : mealangel@gmail.com</p>
        <p>© 2024 Meal Angel <a href="#">Terms of Use</a></p>
      </footer>
      </>
  );
};

export default Footer;
