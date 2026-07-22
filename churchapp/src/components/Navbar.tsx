import React from "react";
import { Link } from "react-router-dom";
import churchLogo from "../assets/logo.jpg";

const Navbar: React.FC = () => {
  return (
    <nav style={{
      background: "#2c3e50",
      color: "#fff",
      padding: "1rem",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "1rem"
    }}>
      <Link to="/about" style={{ display: "flex", alignItems: "center", gap: "0.75rem", color: "#fff", textDecoration: "none" }}>
        <img src={churchLogo} alt="Zion Church logo" style={{ width: "34px", height: "34px", borderRadius: "6px" }} />
        <span style={{ fontWeight: 700, fontSize: "1.05rem", letterSpacing: "0.02em" }}>ZION CHURCH</span>
      </Link>
      <div style={{ display: "flex", gap: "1.5rem" }}>
        <Link to="/about" style={{ color: "#fff", textDecoration: "none" }}>About</Link>
        <Link to="/grace" style={{ color: "#fff", textDecoration: "none" }}>Great Grace Ministries</Link>
        <Link to="/contact" style={{ color: "#fff", textDecoration: "none" }}>Contact</Link>
      </div>
    </nav>
  );
};

export default Navbar;
