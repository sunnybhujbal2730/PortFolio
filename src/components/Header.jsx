import React, { useState, useEffect } from "react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className="navbar"
      style={{
        background: scrolled
          ? "rgba(10, 10, 26, 0.95)"
          : "rgba(10, 10, 26, 0.7)",
        boxShadow: scrolled ? "0 4px 32px rgba(0,0,0,0.4)" : "none",
      }}
    >
      <a href="#home" className="navbar-logo">
        SB.
      </a>
      <ul className="navbar-links">
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#education">Education</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#certificates">Certificates</a></li>
        <li><a href="#contact">Contact</a></li>
        <li>
          <a
            href="/Sunny_Bhujbal_Resume.pdf"
            download="Sunny_Bhujbal_Resume.pdf"
            className="navbar-resume-btn"
            style={{
              background: "var(--gradient-primary)",
              color: "white",
              padding: "8px 16px",
              borderRadius: "50px",
              fontWeight: "600",
              boxShadow: "0 4px 12px rgba(108, 99, 255, 0.3)",
              transition: "var(--transition)",
            }}
          >
            📄 Resume
          </a>
        </li>
      </ul>
    </nav>
  );
}
