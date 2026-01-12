import React, { useState } from 'react';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', form);
      console.log('Login response:', res.data);

      if (res.data.token) {
        const token = res.data.token;
        const user = res.data.user;

        if (!user || !user.name || !user.email) {
          alert('Invalid user data from server.');
          return;
        }

        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));
        const decoded = jwtDecode(token);

        login(user);
        login(decoded);

        alert('Login successful');
        navigate(decoded.role === 'admin' ? '/admin-dashboard' : '/');
      } else {
        alert('Login failed: No token returned');
      }
    } catch (error) {
      console.error("Login Error:", error);
      alert("Login failed: " + (error.response?.data?.error || error.message));
    }
  };

  return (
    <div className='container'>
      <h2>Login</h2>
      <input name="email" placeholder="Email" onChange={handleChange} />
      <input name="password" type="password" placeholder="Password" onChange={handleChange} />
      <button onClick={handleSubmit}>Login</button>

      <p>
        {" "}
        <Link to="/forgot-password">Forgot Password?</Link>
      </p>
      <p>
        Don’t have an account?{" "} <Link to="/register">Sign up</Link>
      </p>
    </div>
  );
}

export default Login;
