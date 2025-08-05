import React, { useState } from 'react';
import axios from 'axios';

const Signup = () => {
  const [formData, setFormData] = useState({ username: '', password: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { username, password } = formData;  // ✅ FIXED
    console.log("Submitting:", {username, password});
    try {
      const res = await axios.post('http://localhost:5000/api/auth/signup', {
        username,
        password,
      });
      alert('Signup successful!');
      window.location.href = '/login';
    } 
    catch (err) {
      console.error("Signup Error Details:", err);
      if (err.response) {
        // Server responded but with error status
        console.error("Backend Error:", err.response.data);
        alert(err.response.data.message || err.response.data.error || 'Signup failed');
      } else if (err.request) {
        // Request made but no response
        console.error("No response from server:", err.request);
        alert('No response from server');
      } else {
        console.error("Error in setting up request:", err.message);
        alert('Signup failed due to unknown error');
        }
    }
  };

  return (
    <div>
      <h2>Signup</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="username"
          placeholder="Username"
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          required
        />
        <button type="submit">Signup</button>
      </form>
    </div>
  );
};


export default Signup;