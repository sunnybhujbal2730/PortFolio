import React, { useState } from "react";

const contactLinks = [
  {
    icon: "📧",
    iconClass: "contact-item-icon-email",
    label: "Email",
    value: "sunnybhujbal27@gmail.com",
    href: "mailto:sunnybhujbal27@gmail.com",
  },
  {
    icon: "📱",
    iconClass: "contact-item-icon-phone",
    label: "Phone",
    value: "+91-9762142550",
    href: "tel:+919762142550",
  },
  {
    icon: "💼",
    iconClass: "contact-item-icon-linkedin",
    label: "LinkedIn",
    value: "linkedin.com/in/sunny-bhujbal-a82232310",
    href: "https://linkedin.com/in/sunny-bhujbal-a82232310",
  },
  {
    icon: "🐙",
    iconClass: "contact-item-icon-github",
    label: "GitHub",
    value: "github.com/sunnybhujbal2730",
    href: "https://github.com/sunnybhujbal2730",
  },
];

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setFormState({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section id="contact" className="section">
      <div className="section-header">
        <span className="section-label">Let's talk</span>
        <h2 className="section-title">
          Get In <span>Touch</span>
        </h2>
        <div className="section-divider" />
      </div>

      <div className="contact-wrapper">
        {/* Left — Info */}
        <div className="contact-info-side">
          <p className="contact-subtitle">
            I'm currently open to new opportunities and exciting projects. Whether
            you have a job offer, a collaboration idea, or just want to say hi — my
            inbox is always open!
          </p>

          <div className="contact-items">
            {contactLinks.map((link, i) => (
              <a
                className="contact-item"
                href={link.href}
                key={i}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
              >
                <div className={`contact-item-icon ${link.iconClass}`}>
                  {link.icon}
                </div>
                <div>
                  <div className="contact-item-label">{link.label}</div>
                  <div className="contact-item-value">{link.value}</div>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Right — Form */}
        <div className="contact-form-side">
          <h3 className="contact-form-title">Send Me a Message ✉️</h3>

          {sent && (
            <div
              style={{
                background: "rgba(0, 255, 136, 0.1)",
                border: "1px solid rgba(0, 255, 136, 0.3)",
                borderRadius: 8,
                padding: "12px 16px",
                color: "#00ff88",
                marginBottom: 20,
                fontSize: "0.9rem",
                fontWeight: 600,
              }}
            >
              ✅ Message sent! I'll get back to you soon.
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                className="form-input"
                type="text"
                name="name"
                placeholder="Your full name"
                value={formState.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                className="form-input"
                type="email"
                name="email"
                placeholder="your@email.com"
                value={formState.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Subject</label>
              <input
                className="form-input"
                type="text"
                name="subject"
                placeholder="What's this about?"
                value={formState.subject}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Message</label>
              <textarea
                className="form-textarea"
                name="message"
                placeholder="Write your message here..."
                value={formState.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="form-submit">
              🚀 Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
