import React from "react";
import { Link } from "react-router-dom";
import churchLogo from "../assets/logo.jpg";

const Navbar: React.FC = () => {
  return (
    <nav className="navbar">
      <Link to="/about" className="brand">
        <img src={churchLogo} alt="Zion Church logo" />
        <span style={{ fontWeight: 700, fontSize: "1.05rem", letterSpacing: "0.02em" }}>ZION CHURCH</span>
      </Link>
      <div className="nav-links">
        <Link to="/about">About</Link>
        <Link to="/grace">Great Grace Ministries</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </nav>
  );
};

export default Navbar;
