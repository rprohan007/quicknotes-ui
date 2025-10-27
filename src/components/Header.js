import React from 'react';
import { Link } from 'react-router-dom';

const Header = ({ isLoggedIn, onLogout }) => {
  const authLinks = (
    <ul>
      <li><Link to="/dashboard">Dashboard</Link></li>
      <li><Link to="/login" onClick={onLogout}>Logout</Link></li>
    </ul>
  );

  const guestLinks = (
    <ul>
      <li><Link to="/register">Sign Up</Link></li>
      <li><Link to="/login">Login</Link></li>
    </ul>
  );

  return (
    <nav className="navbar">
      <h1><Link to="/">Task Manager</Link></h1>
      {isLoggedIn ? authLinks : guestLinks}
    </nav>
  );
};

export default Header;