import React from "react";

const educations = [
  {
    icon: "🎓",
    degree: "Bachelor of Engineering (B.E) in Information Technology",
    institution: "SKN Sinhgad Institute of Technology and Science,Lonavala",
    year: "2026",
    desc: "Focusing on software development, web engineering, systems architecture, and core IT methodologies.",
  },
  {
    icon: "🏫",
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Purandar Highschool and Junior College",
    year: "2022",
    desc: "Completed secondary education with focus on science and mathematics and Bifocal Electronics.",
  },
  {
    icon: "🏫",
    degree: "Central Board Of Secondary Education",
    institution: "Vidya Pratishthan's Someshwar English Medium School Someshwar",
    year: "2020",
    desc: "Completed primary education with focus on science and mathematics.",
  },
];

export default function Education() {
  return (
    <div
      style={{
        background:
          "linear-gradient(135deg, rgba(108, 99, 255, 0.03) 0%, rgba(0, 212, 255, 0.03) 100%)",
        borderTop: "1px solid rgba(108, 99, 255, 0.2)",
        borderBottom: "1px solid rgba(108, 99, 255, 0.2)",
      }}
      id="education"
    >
      <section className="section">
        <div className="section-header">
          <span className="section-label">Academic background</span>
          <h2 className="section-title">
            My <span>Education</span>
          </h2>
          <div className="section-divider" />
        </div>

        <div className="education-grid">
          {educations.map((edu, i) => (
            <div className="edu-card" key={i}>
              <div className="edu-icon">{edu.icon}</div>
              <div className="edu-degree">{edu.degree}</div>
              <div className="edu-institution">{edu.institution}</div>
              <div className="edu-year">📅 {edu.year}</div>
              <p
                style={{
                  color: "var(--text-muted)",
                  fontSize: "0.875rem",
                  lineHeight: 1.7,
                  marginTop: 16,
                }}
              >
                {edu.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
