import React, { useState, useEffect } from 'react';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';
import { useNavigate, useLocation } from 'react-router-dom';

const Contact = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState('');

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser);
        setFormData((prev) => ({
          ...prev,
          name: user.name || '',
          email: user.email || ''
        }));
      } catch (err) {
        console.error("Invalid user data in localStorage.");
      }
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const storedUser = localStorage.getItem('user');

    if (!storedUser) {
      if (location.pathname === '/contact') {
        alert('Please login to contact us.');
        navigate('/login');
      }
      return;
    }

    let user;
    try {
      user = JSON.parse(storedUser);
      if (!user.name || !user.email) {
        throw new Error('Incomplete user data.');
      }
    } catch (error) {
      alert('Invalid user session. Please log in again.');
      localStorage.removeItem('user');
      navigate('/login');
      return;
    }

    const dataToSend = {
      ...formData,
      name: user.name || '',
      email: user.email || '',
    };

    setStatus('Sending...');

    try {
      const response = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(dataToSend),
      });

      const contentType = response.headers.get("content-type");
      const result = contentType?.includes("application/json")
        ? await response.json()
        : { error: 'Invalid server response' };

      if (response.ok) {
        setStatus('Message sent successfully!');
        setFormData((prev) => ({
          ...prev,
          subject: '',
          message: ''
        }));
      } else {
        setStatus(result.error || 'Something went wrong!');
      }
    } catch (error) {
      console.error('Error sending contact message:', error);
      setStatus('Error sending message.');
    }
  };

  return (
    <section className="contact-section">
      <h2 className="contact-title">CONTACT US</h2>
      <div className="contact-container">
        <div className="contact-info">
          <div className="contact-box">
            <FaMapMarkerAlt className="icon" />
            <div>
              <h4>Address :</h4>
              <p>
                The Hangar, Nus Enterprise<br />
                21 Heng Mui Keng Terrace,<br />
                Singapore, 119613
              </p>
            </div>
          </div>

          <div className="contact-box">
            <FaPhoneAlt className="icon" />
            <div>
              <h4>Phone :</h4>
              <p>+65-8402-8590</p>
            </div>
          </div>

          <div className="contact-box">
            <FaEnvelope className="icon" />
            <div>
              <h4>Email :</h4>
              <p>mealangel2025@gmail.com</p>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="NAME"
            value={formData.name}
            disabled
          />
          <input
            type="email"
            name="email"
            placeholder="EMAIL"
            value={formData.email}
            disabled
          />
          <input
            type="text"
            name="subject"
            placeholder="SUBJECT"
            value={formData.subject}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            placeholder="MESSAGE"
            rows="6"
            value={formData.message}
            onChange={handleChange}
            required
          />
          <button type="submit">SEND MESSAGE</button>
          {status && <p className="form-status">{status}</p>}
        </form>
      </div>
    </section>
  );
};

export default Contact;
