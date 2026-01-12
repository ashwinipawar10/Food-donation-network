import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Donate = () => {
  const navigate = useNavigate();
  const { user } = useAuth(); // ✅ Get user from AuthContext

  const [form, setForm] = useState({
    foodType: '',
    quantity: '',
    location: '',
    contact: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 🔒 Check if user is logged in before submitting
    if (!user) {
      alert('Please login to donate.');
      navigate('/login');
      return;
    }

    try {
      const donationData = {
        ...form,
        name: user.name || 'Anonymous', // Optional fallback
      };

      await axios.post('http://localhost:5000/api/donations', donationData);
      alert('Donation submitted successfully!');

      // Reset form after submission
      setForm({ foodType: '', quantity: '', location: '', contact: '' });
    } catch (err) {
      console.error("Error submitting donation:", err);
      alert('Failed to submit donation.');
    }
  };

  return (
    <div className="donate-container">
      <form onSubmit={handleSubmit}>
        <h2>Food Donation Form</h2>
        <input
          type="text"
          name="foodType"
          placeholder="Food Type"
          value={form.foodType}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="quantity"
          placeholder="Quantity"
          value={form.quantity}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="location"
          placeholder="Location"
          value={form.location}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="contact"
          placeholder="Contact Number"
          value={form.contact}
          onChange={handleChange}
          required
        />
        <button type="submit">Donate</button>
      </form>
    </div>
  );
};

export default Donate;
