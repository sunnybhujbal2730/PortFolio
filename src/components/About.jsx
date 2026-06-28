import React from "react";

export default function About() {
  const infoItems = [
    { icon: "📧", label: "Email", value: "sunnybhujbal27@gmail.com" },
    { icon: "📱", label: "Phone", value: "+91-9762142550" },
    { icon: "📍", label: "Location", value: "Pune, India" },
    { icon: "🎓", label: "Education", value: "B.E. in IT — SKN Sinhgad Institute of Technology ,Lonavala" },
    { icon: "💼", label: "Status", value: "Open to Opportunities" },
  ];

  return (
    <section id="about" className="section">
      <div className="section-header">
        <span className="section-label">Get to know me</span>
        <h2 className="section-title">
          About <span>Me</span>
        </h2>
        <div className="section-divider" />
      </div>

      <div className="about-grid">
        {/* Photo side */}
        <div className="about-image-side">
          <div className="about-card-image">
            <img
              src="/profile.png"
              alt="Sunny Bhujbal"
              className="about-photo"
              onError={(e) => {
                e.target.style.display = "none";
                e.target.nextSibling.style.display = "flex";
              }}
            />
            <div
              style={{
                display: "none",
                width: 280,
                height: 320,
                borderRadius: 24,
                background: "linear-gradient(135deg, #6c63ff22, #f7258522)",
                border: "2px solid rgba(108, 99, 255, 0.3)",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "6rem",
              }}
            >
              👨‍💻
            </div>
          </div>
        </div>

        {/* Text side */}
        <div className="about-text-side">
          <p className="about-text">
            I'm <strong style={{ color: "var(--text-primary)" }}>Sunny Bhujbal</strong>,
            a motivated IT graduate skilled in Full-Stack Development. I am currently pursuing my
            Bachelor of Engineering (B.E) in Information Technology at SKN Sinhgad Institute of Technology and Science,Lonavala (2022–2026).
          </p>
          <p className="about-text">
            I have hands-on experience building web applications and dynamic platforms using HTML, CSS, JavaScript, ReactJS, Spring Boot, Java, SQL. I am seeking a challenging role to apply my technical expertise and deliver innovative solutions.
          </p>

          <div className="about-info-list">
            {infoItems.map((item, i) => (
              <div className="about-info-item" key={i}>
                <div className="about-info-icon">{item.icon}</div>
                <div>
                  <div className="about-info-label">{item.label}</div>
                  <div className="about-info-value">{item.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
