import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaUserCircle } from 'react-icons/fa';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="logo">
        <span className="green">MEAL</span> <span className="white">ANGEL</span>
      </div>

      <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
        &#9776;
      </div>

      <div className={`nav-links ${isOpen ? 'open' : ''}`}>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/services">Services</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/donate">Donate</Link>
        <Link to="/volunteer">Volunteer</Link>

        {!user ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        ) : (
          <div className="profile-wrapper">
            <div className="profile-icon" onClick={() => setShowDropdown(!showDropdown)}>
            <FaUserCircle className="default-icon" />
          </div>


            {showDropdown && (
              <div className="profile-dropdown">
                <div
                  className="profile-close"
                  onClick={() => setShowDropdown(false)}
                >
                  ✕
                </div>

                <div className="profile-header">
                  <FaUserCircle className="profile-image" />
                </div>


                <div className="profile-info">
                  <div className="profile-item">
                    <strong>Name:</strong>
                    <span>{user.name}</span>
                  </div>
                  <div className="profile-item">
                    <strong>Email:</strong>
                    <span>{user.email}</span>
                  </div>
                  <div className="profile-item">
                    <strong>Role:</strong>
                    <span>{user.role}</span>
                  </div>
                </div>

                <button onClick={logout}>Logout</button>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
