import React from 'react';
import { Link } from 'react-router-dom';

const LoginPage = ({ onLogin }) => {

  // This function just simulates a login.
  // In the real app, it would make an API call.
  const handleLoginSubmit = (e) => {
    e.preventDefault(); 
    onLogin(); // This tells App.js we are "logged in"
  };

  return (
    <div className="form-container">
      <h2>Login</h2>
      <form onSubmit={handleLoginSubmit}>
        <input
          type="email"
          placeholder="Email Address"
          required
          defaultValue="user@example.com"
        />
        <input
          type="password"
          placeholder="Password"
          required
          defaultValue="password123"
        />
        <button type="submit">Login</button>
      </form>
      <p>
        Don't have an account? <Link to="/register">Sign Up</Link>
      </p>
    </div>
  );
};

export default LoginPage;