"use client";

import { useEffect, useRef, useState } from "react";
import { Mail, Phone, MapPin, CheckCircle2, Send, MessageSquare } from "lucide-react";
import { LinkedinIcon } from "./SocialIcons";

const contactInfo = [
  { icon: <Mail size={20} strokeWidth={1.8} />, label: "Email", value: "chathushkamadhusanka0@gmail.com", href: "mailto:chathushkamadhusanka0@gmail.com", color: "#7c3aed" },
  { icon: <Phone size={20} strokeWidth={1.8} />, label: "Phone", value: "076 887 9792", href: "tel:+94768879792", color: "#06b6d4" },
  { icon: <MapPin size={20} strokeWidth={1.8} />, label: "Location", value: "Embilipitiya, Sri Lanka", href: "#", color: "#f59e0b" },
  { icon: <LinkedinIcon size={20} strokeWidth={1.8} />, label: "LinkedIn", value: "Connect with me", href: "https://linkedin.com", color: "#10b981" },
];

const inputStyle = {
  width: "100%",
  background: "rgba(255,255,255,0.04)",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: 12,
  padding: "14px 18px",
  fontSize: 15,
  color: "var(--text-primary)",
  outline: "none",
  transition: "all 0.3s ease",
  fontFamily: "inherit",
} as React.CSSProperties;

export default function ContactSection() {
  const [visible, setVisible] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setForm({ name: "", email: "", subject: "", message: "" });
    }, 4000);
  };

  return (
    <section id="contact" className="section" style={{ position: "relative" }}>
      <div className="blob" style={{ width: 500, height: 500, background: "rgba(124,58,237,0.12)", top: "-10%", right: "-15%", filter: "blur(100px)" }} />
      <div className="blob" style={{ width: 400, height: 400, background: "rgba(6,182,212,0.08)", bottom: "0", left: "-10%", filter: "blur(100px)" }} />

      <div className="container" ref={ref} style={{ position: "relative", zIndex: 1 }}>
        <div style={{ textAlign: "center", marginBottom: 72, opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)", transition: "all 0.8s ease" }}>
          <div className="section-tag" style={{ justifyContent: "center" }}>
            <MessageSquare size={14} style={{ color: "#a78bfa" }} /> Get In Touch
          </div>
          <h2 style={{ fontSize: "clamp(28px, 3.5vw, 48px)", fontWeight: 800, marginBottom: 16 }}>
            Let&apos;s <span className="gradient-text">Work Together</span>
          </h2>
          <p style={{ color: "var(--text-secondary)", maxWidth: 540, margin: "0 auto", lineHeight: 1.7 }}>
            I&apos;m actively seeking software engineering opportunities. Whether you have a project in mind or just want to say hi, my inbox is always open!
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 40, alignItems: "start" }} className="contact-grid">
          {/* Left: info */}
          <div style={{ opacity: visible ? 1 : 0, transform: visible ? "translateX(0)" : "translateX(-30px)", transition: "all 0.9s ease" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 40 }}>
              {contactInfo.map((info, i) => (
                <a key={info.label} href={info.href} target={info.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
                  style={{ textDecoration: "none", opacity: visible ? 1 : 0, transform: visible ? "translateX(0)" : "translateX(-20px)", transition: `all 0.8s ease ${i * 0.1}s` }}>
                  <div className="glass-card"
                    style={{ borderRadius: 16, padding: "18px 22px", display: "flex", alignItems: "center", gap: 16, transition: "all 0.3s ease" }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = info.color + "66"; (e.currentTarget as HTMLElement).style.transform = "translateX(6px)"; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border-glass)"; (e.currentTarget as HTMLElement).style.transform = "translateX(0)"; }}>
                    <div style={{ width: 46, height: 46, borderRadius: 12, background: info.color + "22", border: `1px solid ${info.color}44`, display: "flex", alignItems: "center", justifyContent: "center", color: info.color, flexShrink: 0 }}>
                      {info.icon}
                    </div>
                    <div>
                      <div style={{ fontSize: 12, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 3 }}>{info.label}</div>
                      <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)", wordBreak: "break-all" }}>{info.value}</div>
                    </div>
                  </div>
                </a>
              ))}
            </div>

            <div className="glass-card" style={{ borderRadius: 20, padding: 28, textAlign: "center", opacity: visible ? 1 : 0, transition: "opacity 1s ease 0.5s" }}>
              <p style={{ color: "var(--text-muted)", fontSize: 13, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 20 }}>Open to work</p>
              <div style={{ width: 14, height: 14, borderRadius: "50%", background: "#10b981", margin: "0 auto 16px", boxShadow: "0 0 12px rgba(16,185,129,0.6)", animation: "pulse-glow 2s ease-in-out infinite" }} />
              <p style={{ fontSize: 15, fontWeight: 600, color: "var(--text-primary)", marginBottom: 8 }}>Available for Internships &amp; Full-time Roles</p>
              <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.6 }}>Looking for opportunities in software engineering, full-stack development, and related fields.</p>
            </div>
          </div>

          {/* Right: form */}
          <div style={{ opacity: visible ? 1 : 0, transform: visible ? "translateX(0)" : "translateX(30px)", transition: "all 0.9s ease 0.2s" }}>
            <div className="glass-card" style={{ borderRadius: 24, padding: 40, position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: -80, right: -80, width: 240, height: 240, background: "rgba(124,58,237,0.1)", borderRadius: "50%", filter: "blur(40px)" }} />
              <h3 style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>Send a Message</h3>
              <p style={{ color: "var(--text-secondary)", fontSize: 14, marginBottom: 32 }}>I&apos;ll get back to you within 24 hours.</p>

              {sent ? (
                <div style={{ textAlign: "center", padding: "60px 20px", animation: "fadeInUp 0.5s ease" }}>
                  <div style={{ display: "flex", justifyContent: "center", marginBottom: 16 }}>
                    <CheckCircle2 size={64} color="#10b981" strokeWidth={1.5} />
                  </div>
                  <h4 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Message Sent!</h4>
                  <p style={{ color: "var(--text-secondary)" }}>Thanks for reaching out. I&apos;ll be in touch soon!</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }} className="form-row">
                    <div>
                      <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 8 }}>Your Name</label>
                      <input type="text" placeholder="John Doe" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={inputStyle}
                        onFocus={(e) => { (e.target as HTMLInputElement).style.borderColor = "#7c3aed66"; }}
                        onBlur={(e) => { (e.target as HTMLInputElement).style.borderColor = "rgba(255,255,255,0.1)"; }} />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 8 }}>Email Address</label>
                      <input type="email" placeholder="john@example.com" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} style={inputStyle}
                        onFocus={(e) => { (e.target as HTMLInputElement).style.borderColor = "#7c3aed66"; }}
                        onBlur={(e) => { (e.target as HTMLInputElement).style.borderColor = "rgba(255,255,255,0.1)"; }} />
                    </div>
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 8 }}>Subject</label>
                    <input type="text" placeholder="Project collaboration, Job opportunity..." required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} style={inputStyle}
                      onFocus={(e) => { (e.target as HTMLInputElement).style.borderColor = "#7c3aed66"; }}
                      onBlur={(e) => { (e.target as HTMLInputElement).style.borderColor = "rgba(255,255,255,0.1)"; }} />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 8 }}>Message</label>
                    <textarea rows={6} placeholder="Tell me about your project or opportunity..." required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} style={{ ...inputStyle, resize: "vertical" }}
                      onFocus={(e) => { (e.target as HTMLTextAreaElement).style.borderColor = "#7c3aed66"; }}
                      onBlur={(e) => { (e.target as HTMLTextAreaElement).style.borderColor = "rgba(255,255,255,0.1)"; }} />
                  </div>
                  <button type="submit" className="btn-glow" style={{ width: "100%", padding: "16px", fontSize: 16, borderRadius: 12, display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
                    <Send size={16} strokeWidth={2} /> Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .contact-grid { grid-template-columns: 1fr !important; }
          .form-row { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
