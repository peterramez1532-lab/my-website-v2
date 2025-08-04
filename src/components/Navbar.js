import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css'; // هننشئه بعد شويه

const Navbar = () => {
  return (
    <nav className="navbar">
      <h2 className="logo">موقعي</h2>
      <ul className="nav-links">
        <li><Link to="/">الرئيسية</Link></li>
        <li><Link to="/skills">المهارات</Link></li>
        <li><Link to="/about">عنّي</Link></li>
        <li><Link to="/contact">تواصل</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;

