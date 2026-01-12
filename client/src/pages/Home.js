// src/pages/Home.js
import React from 'react';
import { Link } from 'react-router-dom';
import WhyDonate from './WhyDonate';
import Vision from './Vision';
import Services from './Services';
import Contact from './Contact';
import Footer from './Footer';

const Home = () => {
  return (
    <div className="home-container">

      <div className="hero">
        <p className="dash">-</p>
        <p className="subheading">Become a</p>
        <h1>Waste no Food</h1>
        <h2 className="hero-title">HERO</h2>
        <p className="dash">-</p>

        <div className="hero-buttons">
          <Link to="/donate">
          <button>DONATE</button>
          </Link>

          <Link to="/volunteer">
          <button>VOLUNTEER</button>
          </Link>
        </div>
      </div>

      {/* ✅ Reusable Section Components */}
      <WhyDonate />
      <Vision />
      <Services />
      <Contact />
      <Footer />
    </div>
  );
};

export default Home;
