import React from "react";

export default function Footer() {
  const year = new Date().getFullYear();

  const socials = [
    { icon: "🐙", href: "https://github.com/sunnybhujbal2730", label: "GitHub" },
    { icon: "💼", href: "https://linkedin.com/in/sunny-bhujbal-a82232310", label: "LinkedIn" },
    { icon: "📧", href: "mailto:sunnybhujbal27@gmail.com", label: "Email" },
  ];

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-logo">SB.</div>
        <p className="footer-text">
          Full Stack Java Developer · Passionate Builder · Open to Opportunities
        </p>

        <div className="footer-social">
          {socials.map((s, i) => (
            <a
              key={i}
              href={s.href}
              className="footer-social-link"
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              aria-label={s.label}
            >
              {s.icon}
            </a>
          ))}
        </div>

        <div className="footer-divider" />

        <p className="footer-copy">
          © {year} Sunny Sandip Bhujbal. All rights reserved. Crafted with ❤️ and React.js
        </p>
      </div>
    </footer>
  );
}
