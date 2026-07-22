import React from "react";
import { Link } from "react-router-dom";
import churchLogo from "../assets/logo.jpg";

const Footer: React.FC = () => (
  <footer style={{ background: "#2c3e50", color: "#fff", padding: "2rem 1rem", marginTop: "2rem", borderTop: "1px solid #2c3e50" }}>
    <div style={{ maxWidth: 1126, margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "2rem", alignItems: "flex-start", justifyContent: "space-between" }}>
      <div style={{ minWidth: "120px", flex: "0 1 120px" }}>
        <img src={churchLogo} alt="Zion Church logo" style={{ width: "90px", display: "block", marginBottom: "1rem" }} />
      </div>

      <div style={{ minWidth: "220px", flex: "1 1 220px" }}>
        <strong style={{ display: "block", color: "#fff", marginBottom: "0.5rem" }}>ZION CHURCH</strong>
        <small style={{ color: "#e6e6e6" }}>Odaikarai Thulukkapatti, Tirunelveli, Tamil Nadu, India - 627602</small>
        <p style={{ color: "#e6e6e6", marginTop: "0.75rem", lineHeight: "1.4" }}>
          Founded in 2002 by Pastor A. Ravi and Daisy Rani, Zion Church began in a rented house and has grown into a strong fellowship, with a new church building dedicated in 2023 and a branch in Kaliyankulam.
        </p>
      </div>

      <div style={{ minWidth: "180px", flex: "0 1 180px" }}>
        <h4 style={{ margin: 0, color: "#fff" }}>Quick Links</h4>
        <ul style={{ listStyle: "none", padding: 0, margin: "0.5rem 0 0 0", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          <li><Link to="/about" style={{ color: "#fff", textDecoration: "none" }}>About</Link></li>
          <li><Link to="/grace" style={{ color: "#fff", textDecoration: "none" }}>Grace Grace Ministries</Link></li>
          <li><Link to="/contact" style={{ color: "#fff", textDecoration: "none" }}>Contact</Link></li>
        </ul>
      </div>

      <div style={{ minWidth: "220px", flex: "1 1 220px" }}>
        <h4 style={{ margin: 0, color: "#fff" }}>Contact</h4>
        <ul style={{ listStyle: "none", padding: 0, margin: "0.5rem 0 0 0", display: "flex", flexDirection: "column", gap: "0.25rem", color: "#e6e6e6" }}>
          <li>Tel: <a href="tel:+919578345285" style={{ color: "#e6e6e6", textDecoration: "none" }}>+91 9578345285</a></li>
          <li>Email: <a href="mailto:daisyravi66@gmail.com" style={{ color: "#e6e6e6", textDecoration: "none" }}>daisyravi66@gmail.com</a></li>
          <li>Web portal issues: <a href="mailto:adalinravi@icloud.com" style={{ color: "#e6e6e6", textDecoration: "none" }}>adalinravi@icloud.com</a></li>
          <li style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <span role="img" aria-label="location" style={{ fontSize: "1rem" }}>Location📍</span>
            <a
              href="https://maps.app.goo.gl/N89gyq8AA27EqGEy8"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "#ffd966",
                textDecoration: "underline",
                textDecorationColor: "rgba(255, 255, 255, 0.6)",
                fontWeight: 600
              }}
            >
              Odaikarai Thulukkapatti, Tirunelveli
            </a>
          </li>
        </ul>
      </div>
    </div>

    <div style={{ textAlign: "center", marginTop: "1rem", color: "#e0e0e0" }}>
      <small>Copyright © ZION CHURCH. All rights reserved</small>
    </div>
  </footer>
);

export default Footer;
