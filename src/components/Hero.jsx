import React from "react";

export default function Hero() {
  return (
    <section id="home" className="hero">
      {/* Floating particles */}
      <div
        className="particle"
        style={{
          width: 6,
          height: 6,
          background: "#6c63ff",
          top: "20%",
          left: "10%",
          animationDelay: "0s",
        }}
      />
      <div
        className="particle"
        style={{
          width: 4,
          height: 4,
          background: "#f72585",
          top: "70%",
          left: "85%",
          animationDelay: "1.5s",
        }}
      />
      <div
        className="particle"
        style={{
          width: 8,
          height: 8,
          background: "#00d4ff",
          top: "40%",
          left: "92%",
          animationDelay: "3s",
        }}
      />

      <div className="hero-container">
        {/* Left — Text */}
        <div className="hero-content">
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            Available for Work
          </div>

          <h1 className="hero-name">
            Hi, I'm{" "}
            <span className="hero-name-gradient">
              Sunny Bhujbal
            </span>
          </h1>

          <p className="hero-title">
            Full Stack <span>Java Developer</span>
          </p>

          <p className="hero-description">
            Motivated IT graduate skilled in Full-Stack Development (HTML, CSS, JavaScript, ReactJS, Spring Boot, Java, SQL, MongoDB). Experienced in building web applications and dynamic platforms. Seeking a challenging role to apply technical expertise and deliver innovative solutions.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn-primary">
              <span>🚀</span> View My Work
            </a>
            <a
              href="/Sunny_Bhujbal_Resume.pdf"
              download="Sunny_Bhujbal_Resume.pdf"
              className="btn-secondary"
            >
              <span>📄</span> Download Resume
            </a>
            <a href="#contact" className="btn-secondary">
              <span>✉️</span> Get In Touch
            </a>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-number">3</div>
              <div className="stat-label">Certificates</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">3</div>
              <div className="stat-label">Projects</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">8+</div>
              <div className="stat-label">Technologies</div>
            </div>
          </div>
        </div>

        {/* Right — Photo */}
        <div className="hero-image-section">
          <div className="hero-image-wrapper">
            <div className="hero-image-ring">
              <div className="hero-image-ring-inner" />
            </div>
            <img
              src="/profile.png"
              alt="Sunny Sandip Bhujbal — Full Stack Developer"
              className="hero-photo"
              onError={(e) => {
                e.target.style.display = "none";
                e.target.nextSibling.style.display = "flex";
              }}
            />
            <div
              style={{
                display: "none",
                width: 340,
                height: 340,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #6c63ff, #f72585)",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "8rem",
                position: "relative",
                zIndex: 2,
                border: "4px solid var(--bg-dark)",
              }}
            >
              👤
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
