import React from "react";

const skillCategories = [
  {
    label: "Frontend Technologies & Frameworks",
    skills: [
      { name: "React.js", icon: "⚛️", level: 85 },
      { name: "HTML / CSS", icon: "🌐", level: 90 },
      { name: "JavaScript", icon: "🟨", level: 80 },
      { name: "Tailwind CSS", icon: "🎨", level: 75 },
      { name: "Bootstrap", icon: "🅱️", level: 78 },
    ],
  },
  {
    label: "Backend & Databases",
    skills: [
      { name: "Java", icon: "☕", level: 82 },
      { name: "Spring Boot", icon: "🍃", level: 80 },
      { name: "MySQL", icon: "🗄️", level: 78 },
    ],
  },
  {
    label: "Tools & Soft Skills",
    skills: [
      { name: "VS Code", icon: "💻", level: 85 },
      { name: "MySQL Workbench", icon: "🔧", level: 75 },
      { name: "Eclipse / IntelliJ", icon: "💿", level: 70 },
      { name: "Technical Communication", icon: "🗣️", level: 80 },
      { name: "Project Coordination", icon: "🤝", level: 78 },
    ],
  },
];

export default function Skills() {
  return (
    <div className="skills-bg" id="skills">
      <section className="section">
        <div className="section-header">
          <span className="section-label">What I work with</span>
          <h2 className="section-title">
            My <span>Skills</span>
          </h2>
          <div className="section-divider" />
        </div>

        <div className="skills-categories">
          {skillCategories.map((cat, ci) => (
            <div key={ci}>
              <div className="skill-category-title">{cat.label}</div>

              {/* Pill Tags */}
              <div className="skills-grid" style={{ marginBottom: 20 }}>
                {cat.skills.map((sk, si) => (
                  <div className="skill-pill" key={si}>
                    <span className="skill-pill-icon">{sk.icon}</span>
                    {sk.name}
                  </div>
                ))}
              </div>

              {/* Progress Bars */}
              <div className="skills-progress-grid">
                {cat.skills.map((sk, si) => (
                  <div className="skill-progress-card" key={si}>
                    <div className="skill-progress-header">
                      <span className="skill-progress-name">
                        {sk.icon} {sk.name}
                      </span>
                      <span className="skill-progress-percent">{sk.level}%</span>
                    </div>
                    <div className="skill-progress-bar">
                      <div
                        className="skill-progress-fill"
                        style={{ width: `${sk.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
