import React from "react";

const certificates = [
  {
    title: "Certified React Developer",
    institution: "IT Vedant",
    date: "2025-09",
    emoji: "⚛️",
    link: "https://drive.google.com/file/d/1LiyQ8CpfkQgQL-EbSO8h9-gfWOw5Vx0t/view",
  },
  {
    title: "Certified MySQL Developer",
    institution: "IT Vedant",
    date: "2025-11",
    emoji: "🗄️",
    link: "https://drive.google.com/drive/u/2/home",
  },
  {
    title: "Certified Spring Boot Developer",
    institution: "IT Vedant",
    date: "2026-01",
    emoji: "🍃",
    link: "https://drive.google.com/file/d/1e-sDf7ES7IOGR0CUz70D66ZXWiLIaoLc/view",
  },
];

export default function Certificates() {
  return (
    <section id="certificates" className="section">
      <div className="section-header">
        <span className="section-label">Achievements</span>
        <h2 className="section-title">
          My <span>Certifications</span>
        </h2>
        <div className="section-divider" />
      </div>

      <div className="certificates-grid">
        {certificates.map((cert, i) => (
          <a
            href={cert.link}
            target="_blank"
            rel="noopener noreferrer"
            className="edu-card"
            key={i}
            style={{ minHeight: "auto", textDecoration: "none", display: "block" }}
          >
            <div className="edu-icon" style={{ background: "rgba(247, 37, 133, 0.15)" }}>
              {cert.emoji}
            </div>
            <div className="edu-degree">{cert.title}</div>
            <div className="edu-institution">{cert.institution}</div>
            <div className="edu-year">📅 {cert.date}</div>
          </a>
        ))}
      </div>
    </section>
  );
}
