import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: '' });
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
  if (!form.name || !form.email || !form.password || !form.role) {
    alert("All fields are required!");
    return;
  }

  try {
    const response = await axios.post('http://localhost:5000/api/auth/register', form);
    
    const { token, user } = response.data;

    // Save token and user in localStorage
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));

    alert('Registered successfully!');
    setForm({ name: '', email: '', password: '', role: '' });

    navigate('/');

  } catch (error) {
    console.error("Registration Error:", error.response?.data || error.message);
    alert("Registration failed: " + (error.response?.data?.error || error.message));
  }
};


  return (
    <div className='container'>
      <h2>Register</h2>
      <input name="name" value={form.name} placeholder="Name" onChange={handleChange} />
      <input name="email" value={form.email} placeholder="Email" onChange={handleChange} />
      <input name="password" type="password" value={form.password} placeholder="Password" onChange={handleChange} />
      <select name="role" value={form.role} onChange={handleChange}>
        <option value="">Select Role</option>
        <option value="donor">Donor</option>
        <option value="volunteer">Volunteer</option>
      </select>
      <button onClick={handleSubmit}>Register</button>
    </div>
  );
}

export default Register;
