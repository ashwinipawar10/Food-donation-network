import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // ✅ useAuth hook

const Volunteer = () => {
  const navigate = useNavigate();
  const { user } = useAuth(); // ✅ Get user from context

  const [form, setForm] = useState({
    phone: '',
    city: ''
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      alert('Please login to volunteer.');
      navigate('/login');
      return;
    }

    const formData = {
      ...form,
      name: user.name,
      email: user.email
    };

    try {
      await axios.post('http://localhost:5000/api/donations/volunteer', formData);
      alert('Volunteer form submitted successfully!');
      setForm({ phone: '', city: '' });
    } catch (err) {
      console.error('Error submitting volunteer form:', err);
      alert('Failed to submit form.');
    }
  };

  return (
    <div className="volunteer-container">
      <form onSubmit={handleSubmit}>
        <h2>Join as a Volunteer</h2>

        <input
          type="text"
          name="name"
          value={user?.name || ''}
          placeholder="Name"
          disabled
        />

        <input
          type="email"
          name="email"
          value={user?.email || ''}
          placeholder="Email"
          disabled
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="city"
          placeholder="City"
          value={form.city}
          onChange={handleChange}
          required
        />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Volunteer;
