import React from "react";

const GreatGraceMinistries: React.FC = () => {
  return (
    <section style={{ padding: "4rem 2rem", fontFamily: "Merriweather, serif", lineHeight: "1.8", textAlign: "justify", textJustify: "inter-word" }}>
      
      {/* Page Title */}
      <div style={{ marginBottom: "3rem" }}>
        <h1 style={{ fontSize: "2.5rem", margin: 0, color: "rgb(200, 209, 217)", marginBottom: "0.5rem" }}>Great Grace Ministries</h1>
        <p style={{ color: "#555", fontSize: "1.1rem", maxWidth: "760px" }}>
          Discover our ministries, outreach programs, and the ways we serve the community through grace and compassion.
        </p>
      </div>

      {/* Trust & Social Activities Section */}
      <div style={{ marginBottom: "4rem" }}>
        <h2 style={{ color: "rgb(200, 209, 217)" }}>Our Mission & Trust</h2>
        <div style={{ background: "linear-gradient(135deg, #f4f7fb 0%, #eef3f8 100%)", padding: "2rem", borderRadius: "12px", border: "1px solid rgba(44, 62, 80, 0.1)", marginTop: "1rem" }}>
          <p style={{ marginTop: 0, color: "#2c3e50", lineHeight: "1.8" }}>
            Since 2018, we established a dedicated Trust to serve our community through social and church activities. 
            By God's will and grace, under the leadership of Pastor A. Ravi, we have grown into a vibrant ministry that touches lives and transforms communities.
          </p>
          <p style={{ color: "#2c3e50", lineHeight: "1.8" }}>
            Through this Trust, we provide essential services and spiritual guidance to those in need, ensuring that every person 
            experiences God's love and compassion regardless of their circumstances.
          </p>
        </div>
      </div>

      {/* Activities & Programs */}
      <div style={{ marginBottom: "4rem" }}>
        <h2 style={{ color: "rgb(200, 209, 217)" }}>Our Programs & Activities</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "2rem", marginTop: "1.5rem" }}>
          <div style={{ background: "#fff", padding: "1.5rem", borderRadius: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.08)", border: "1px solid rgba(44, 62, 80, 0.1)" }}>
            <h3 style={{ color: "#2c3e50", marginTop: 0 }}>📚 Free Tuition Program</h3>
            <p style={{ color: "#555", lineHeight: "1.7" }}>
              We provide free educational support to underprivileged children, ensuring they receive quality education and have 
              equal opportunities for a better future.
            </p>
          </div>

          <div style={{ background: "#fff", padding: "1.5rem", borderRadius: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.08)", border: "1px solid rgba(44, 62, 80, 0.1)" }}>
            <h3 style={{ color: "#2c3e50", marginTop: 0 }}>✂️ Free Tailoring Class</h3>
            <p style={{ color: "#555", lineHeight: "1.7" }}>
              Our tailoring classes empower women with valuable skills, enabling them to become self-sufficient and support their families 
              with dignity and independence.
            </p>
          </div>

          <div style={{ background: "#fff", padding: "1.5rem", borderRadius: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.08)", border: "1px solid rgba(44, 62, 80, 0.1)" }}>
            <h3 style={{ color: "#2c3e50", marginTop: 0 }}>🙏 Special Spiritual Meetings</h3>
            <p style={{ color: "#555", lineHeight: "1.7" }}>
              We organize special prayer meetings, revival services, and spiritual gatherings that draw believers closer to God 
              and strengthen their faith.
            </p>
          </div>

          <div style={{ background: "#fff", padding: "1.5rem", borderRadius: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.08)", border: "1px solid rgba(44, 62, 80, 0.1)" }}>
            <h3 style={{ color: "#2c3e50", marginTop: 0 }}>👶 Children's Programs</h3>
            <p style={{ color: "#555", lineHeight: "1.7" }}>
              Through our Vacation Bible School (VBS) and children's meetings, we nurture the faith of young believers and create 
              a fun, safe environment for spiritual growth.
            </p>
          </div>
        </div>
      </div>

      {/* Missionary Outreach Section */}
      <div style={{ marginBottom: "4rem" }}>
        <h2 style={{ color: "rgb(200, 209, 217)" }}>Missionary Outreach</h2>
        <p style={{ maxWidth: "760px", color: "#555", lineHeight: "1.8", marginBottom: "1.5rem" }}>
          Our missionary work began with a vision to reach remote areas with the Gospel message. Initially, we started ministries in 
          <strong> Sathiskar and Orissa</strong>, spreading God's love and establishing churches in communities where believers were few.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem", marginTop: "1.5rem" }}>
          <div style={{ background: "linear-gradient(135deg, #e8f4f8 0%, #d4e9f0 100%)", padding: "2rem", borderRadius: "12px", border: "2px solid #2c3e50" }}>
            <h3 style={{ color: "#2c3e50", marginTop: 0, fontSize: "1.5rem" }}>10+ Missionaries</h3>
            <p style={{ color: "#2c3e50", lineHeight: "1.8", marginBottom: 0 }}>
              Through the Trust, we now support and sustain over 10 dedicated missionaries who work tirelessly to share the Gospel, 
              help communities, and build God's kingdom in areas of great need.
            </p>
          </div>

          <div style={{ background: "linear-gradient(135deg, #fef9e7 0%, #fef0d4 100%)", padding: "2rem", borderRadius: "12px", border: "2px solid #e67e22" }}>
            <h3 style={{ color: "#e67e22", marginTop: 0, fontSize: "1.5rem" }}>Growing Impact</h3>
            <p style={{ color: "#2c3e50", lineHeight: "1.8", marginBottom: 0 }}>
              By God's grace, our missionary ministries continue to flourish. We witness daily miracles as communities are transformed, 
              souls are saved, and God's kingdom expands through faithful service and prayer.
            </p>
          </div>
        </div>
      </div>

      {/* Prayer Request Section */}
      <div style={{ background: "linear-gradient(135deg, #f0e6ff 0%, #e6d9ff 100%)", padding: "2.5rem", borderRadius: "16px", border: "2px solid #9b59b6", marginBottom: "4rem" }}>
        <h2 style={{ color: "#9b59b6", marginTop: 0 }}>🙏 Prayer Request</h2>
        <p style={{ color: "#2c3e50", lineHeight: "1.9", fontSize: "1.05rem", marginBottom: "1rem" }}>
          We humbly request your prayers for all our missionaries and ministries. Please join us in interceding for:
        </p>
        <ul style={{ color: "#2c3e50", lineHeight: "1.9", listStyle: "none", padding: 0, margin: 0 }}>
          <li style={{ display: "flex", alignItems: "flex-start", gap: "1rem", marginBottom: "0.75rem" }}>
            <span style={{ color: "#9b59b6", fontWeight: "bold", minWidth: "20px" }}>✦</span>
            <span>Safe travels and divine protection for all our missionaries as they serve in remote areas</span>
          </li>
          <li style={{ display: "flex", alignItems: "flex-start", gap: "1rem", marginBottom: "0.75rem" }}>
            <span style={{ color: "#9b59b6", fontWeight: "bold", minWidth: "20px" }}>✦</span>
            <span>Wisdom, strength, and spiritual guidance for our church leadership and ministry teams</span>
          </li>
          <li style={{ display: "flex", alignItems: "flex-start", gap: "1rem", marginBottom: "0.75rem" }}>
            <span style={{ color: "#9b59b6", fontWeight: "bold", minWidth: "20px" }}>✦</span>
            <span>Fruitful harvest of souls and effective witness in all communities we serve</span>
          </li>
          <li style={{ display: "flex", alignItems: "flex-start", gap: "1rem", marginBottom: "0.75rem" }}>
            <span style={{ color: "#9b59b6", fontWeight: "bold", minWidth: "20px" }}>✦</span>
            <span>Financial resources and sustainability for our Trust and all missionary work</span>
          </li>
          <li style={{ display: "flex", alignItems: "flex-start", gap: "1rem" }}>
            <span style={{ color: "#9b59b6", fontWeight: "bold", minWidth: "20px" }}>✦</span>
            <span>God's continued blessing and grace upon all our social activities and community outreach programs</span>
          </li>
        </ul>
      </div>

      {/* Closing Message */}
      <div style={{ background: "#f8fafc", padding: "2rem", borderRadius: "12px", textAlign: "center", borderLeft: "4px solid rgb(200, 209, 217)" }}>
        <p style={{ color: "#2c3e50", lineHeight: "1.9", fontSize: "1.05rem", margin: 0 }}>
          <em>"By the grace of God, we serve and minister with humble hearts. Every act of kindness, every prayer, and every 
          missionary effort is an expression of our deep love for Christ and our commitment to serve humanity."</em>
        </p>
      </div>
    </section>
  );
};

export default GreatGraceMinistries;
