import React, { useState } from "react";

const projects = [
  {
    number: "01",
    emoji: "🍔",
    bannerClass: "project-card-banner-1",
    title: "Restaurant Management System",
    desc: "Developed a full-stack Restaurant Management System using Spring Boot, ReactJS, MySQL, and REST APIs to automate restaurant operations. Implemented JWT authentication, online table reservation, QR code dine-in, Razorpay payment, kitchen dashboard, and admin analytics.",
    tags: ["Spring Boot", "ReactJS", "MySQL", "REST APIs", "JWT", "Razorpay"],
    demoUrl: "https://restaurant-management-le1y.vercel.app/",
  },
  {
    number: "02",
    emoji: "🏥",
    bannerClass: "project-card-banner-2",
    title: "Hospital Management System",
    desc: "Developed a full-stack Hospital Management System using Spring Boot, ReactJS, MySQL, JWT Authentication, REST APIs, Tailwind CSS, and Bootstrap for efficient hospital administration including appointments, billing, doctor scheduling, and PDF invoices.",
    tags: ["Spring Boot", "ReactJS", "MySQL", "Tailwind CSS", "Bootstrap", "JWT"],
    demoUrl: "https://shinde-hospital.vercel.app/",
  },
  {
    number: "03",
    emoji: "💰",
    bannerClass: "project-card-banner-1",
    title: "Expense Tracker Web Application",
    desc: "Developed a responsive Expense Tracker web application using ReactJS, HTML5, CSS3, JavaScript, Bootstrap, and Local Storage for efficient personal expense management, real-time balance calculations, and category-wise tracking.",
    tags: ["ReactJS", "HTML5", "CSS3", "JavaScript", "Bootstrap", "LocalStorage"],
    demoUrl: "https://expense-tracker-reactapp-sable.vercel.app/",
  },
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const filters = ["All", "Spring Boot", "ReactJS"];

  const filteredProjects = activeFilter === "All"
    ? projects
    : projects.filter(p => p.tags.includes(activeFilter));

  return (
    <div className="projects-bg" id="projects">
      <section className="section">
        <div className="section-header">
          <span className="section-label">What I've built</span>
          <h2 className="section-title">
            My <span>Projects</span>
          </h2>
          <div className="section-divider" />
        </div>

        {/* Filter Buttons */}
        <div className="project-filters">
          {filters.map((filter, i) => (
            <button
              key={i}
              className={`filter-btn ${activeFilter === filter ? "active" : ""}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((proj, i) => (
            <div className="project-card" key={i}>
              <div className={`project-card-banner ${proj.bannerClass}`}>
                <span style={{ position: "relative", zIndex: 1 }}>
                  {proj.emoji}
                </span>
              </div>

              <div className="project-card-body">
                <div className="project-card-number">Project {proj.number}</div>
                <h3 className="project-card-title">{proj.title}</h3>
                <p className="project-card-desc">{proj.desc}</p>

                <div className="project-tags">
                  {proj.tags.map((tag, j) => (
                    <span className="project-tag" key={j}>
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="project-card-footer">
                  <a
                    href="https://github.com/sunnybhujbal2730"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-btn project-btn-primary"
                  >
                    🔗 View Code
                  </a>
                  {proj.demoUrl && (
                    <a
                      href={proj.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-btn project-btn-secondary"
                    >
                      📽️ Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", justifyContent: "center", marginTop: "48px" }}>
          <a
            href="https://github.com/sunnybhujbal2730"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ textDecoration: "none" }}
          >
            🐙 View All Projects on GitHub
          </a>
        </div>
      </section>
    </div>
  );
}
