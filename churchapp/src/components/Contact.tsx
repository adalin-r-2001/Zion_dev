import React from "react";

const Contact: React.FC = () => {
  return (
    <section style={{ color: "#111", maxWidth: "900px", margin: "0 auto", padding: "1rem" }}>
      <h1 style={{ color: "#2c3e50", marginBottom: "1rem" }}>Contact Us</h1>
      <p style={{ lineHeight: "1.75", color: "#333", marginBottom: "1.5rem" }}>
        We would love to hear from you. Reach out with prayer requests, questions, or to learn more about our services and ministries.
      </p>
      <div style={{ display: "grid", gap: "1rem" }}>
        <div>
          <strong>Phone</strong>
          <p style={{ margin: "0.25rem 0 0 0" }}><a href="tel:+919578345285" style={{ color: "#2c3e50", textDecoration: "none" }}>+91 9578345285, +91 8344014529</a></p>
        </div>
        <div>
          <strong>Email</strong>
          <p style={{ margin: "0.25rem 0 0 0" }}><a href="mailto:daisyravi66@gmail.com" style={{ color: "#2c3e50", textDecoration: "none" }}>daisyravi66@gmail.com</a></p>
        </div>
        <div>
          <strong>Web Portal Support</strong>
          <p style={{ margin: "0.25rem 0 0 0" }}><a href="mailto:adalinravi@icloud.com" style={{ color: "#2c3e50", textDecoration: "none" }}>adalinravi@icloud.com</a></p>
        </div>
        <div style={{ padding: "1rem", background: "#f8f9fb", borderRadius: "10px" }}>
          <strong>Service Timings</strong>
          <ul style={{ margin: "0.5rem 0 0 1rem", padding: 0, listStyleType: "disc", color: "#333", lineHeight: "1.75" }}>
            <li>Sunday morning worship: 8:30 AM (main church)</li>
            <li>Sunday afternoon worship: 12:00 PM (Kaliyankulam branch)</li>
            <li>Friday fasting prayer: 10:00 AM</li>
            <li>All-night prayer: 10:00 PM on last day of the month</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Contact;
