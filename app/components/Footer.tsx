"use client";

import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";

export default function Footer() {
  const year = new Date().getFullYear();

  const handleScroll = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const socialLinks = [
    { label: "GitHub", icon: <GithubIcon size={15} strokeWidth={2} />, href: "https://github.com" },
    { label: "LinkedIn", icon: <LinkedinIcon size={15} strokeWidth={2} />, href: "https://linkedin.com" },
    { label: "Email", icon: <Mail size={15} strokeWidth={2} />, href: "mailto:chathushkamadhusanka0@gmail.com" },
  ];

  const contactItems = [
    { label: "chathushkamadhusanka0@gmail.com", icon: <Mail size={14} strokeWidth={1.8} /> },
    { label: "076 887 9792", icon: <Phone size={14} strokeWidth={1.8} /> },
    { label: "Embilipitiya, Sri Lanka", icon: <MapPin size={14} strokeWidth={1.8} /> },
  ];

  return (
    <footer style={{ background: "var(--bg-secondary)", borderTop: "1px solid var(--border-glass)", padding: "60px 0 32px" }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr", gap: 48, marginBottom: 48 }} className="footer-grid">
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <div style={{ position: "relative", width: 44, height: 44, borderRadius: 10, overflow: "hidden", background: "rgba(124,58,237,0.08)", border: "1.5px solid rgba(124,58,237,0.25)", flexShrink: 0 }}>
                <Image src="/chathushka_logo.png" alt="Chathushka Logo" fill style={{ objectFit: "contain", padding: 2 }} sizes="44px" />
              </div>
              <span style={{ fontWeight: 700, fontSize: 17 }}>Chathushka Madhusanka</span>
            </div>
            <p style={{ color: "var(--text-secondary)", fontSize: 14, lineHeight: 1.7, maxWidth: 280 }}>
              IT undergraduate &amp; full-stack developer from Sri Lanka. Building the web, one component at a time.
            </p>
            <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
              {socialLinks.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                  style={{ background: "var(--bg-glass)", border: "1px solid var(--border-glass)", borderRadius: 8, padding: "8px 14px", fontSize: 13, color: "var(--text-secondary)", textDecoration: "none", transition: "all 0.3s", display: "inline-flex", alignItems: "center", gap: 6 }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#a78bfa"; (e.currentTarget as HTMLElement).style.borderColor = "#7c3aed66"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--text-secondary)"; (e.currentTarget as HTMLElement).style.borderColor = "var(--border-glass)"; }}>
                  {s.icon} {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 style={{ fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-muted)", marginBottom: 20 }}>Navigation</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {["home", "about", "skills", "projects", "education", "contact"].map((s) => (
                <button key={s} onClick={() => handleScroll(s)}
                  style={{ background: "none", border: "none", cursor: "pointer", textAlign: "left", padding: 0, fontSize: 14, color: "var(--text-secondary)", transition: "color 0.2s", textTransform: "capitalize" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#a78bfa"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--text-secondary)"; }}>
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Contact quick */}
          <div>
            <h4 style={{ fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-muted)", marginBottom: 20 }}>Contact</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {contactItems.map((c) => (
                <div key={c.label} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <span style={{ color: "#a78bfa", flexShrink: 0, marginTop: 1 }}>{c.icon}</span>
                  <span style={{ fontSize: 13, color: "var(--text-secondary)", wordBreak: "break-all" }}>{c.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: "1px solid var(--border-glass)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <p style={{ fontSize: 13, color: "var(--text-muted)" }}>
            © {year} Chathushka Madhusanka. All rights reserved.
          </p>
          <p style={{ fontSize: 13, color: "var(--text-muted)" }}>
            Built with{" "}
            <span style={{ color: "#a78bfa" }}>Next.js</span>
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
        }
      `}</style>
    </footer>
  );
}
