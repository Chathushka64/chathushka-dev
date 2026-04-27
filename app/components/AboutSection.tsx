"use client";

import { useEffect, useRef, useState } from "react";
import { Rocket, Palette, Bot, User, FileDown } from "lucide-react";
import { LinkedinIcon } from "./SocialIcons";

const highlights = [
  {
    icon: <Rocket size={24} strokeWidth={1.8} />,
    title: "Full-Stack Development",
    desc: "Building end-to-end web applications using MERN stack and Spring Boot for robust, scalable solutions.",
    color: "#7c3aed",
  },
  {
    icon: <Palette size={24} strokeWidth={1.8} />,
    title: "UI/UX Design",
    desc: "Certified in Graphic Design with a strong understanding of design principles and user experience.",
    color: "#06b6d4",
  },
  {
    icon: <Bot size={24} strokeWidth={1.8} />,
    title: "AI-Assisted Dev",
    desc: "Leveraging modern AI tools like GitHub Copilot, Gemini, and ChatGPT to accelerate development.",
    color: "#f59e0b",
  },
];

export default function AboutSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="about" className="section">
      <div className="container" ref={ref}>
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}
          className="about-grid"
        >
          {/* Left: Info card */}
          <div style={{ opacity: visible ? 1 : 0, transform: visible ? "translateX(0)" : "translateX(-40px)", transition: "all 0.9s ease" }}>
            <div className="glass-card" style={{ borderRadius: 24, padding: 40, position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: -60, right: -60, width: 200, height: 200, background: "rgba(124,58,237,0.15)", borderRadius: "50%", filter: "blur(40px)" }} />
              <div className="section-tag" style={{ marginBottom: 24 }}>
                <User size={14} style={{ color: "#a78bfa" }} /> About Me
              </div>
              <h2 style={{ fontSize: "clamp(28px, 3vw, 40px)", fontWeight: 800, lineHeight: 1.2, marginBottom: 20 }}>
                Passionate Developer<br /><span className="gradient-text">from Sri Lanka</span>
              </h2>
              <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: 20 }}>
                I&apos;m an Information Technology undergraduate at the{" "}
                <span style={{ color: "#a78bfa", fontWeight: 600 }}>University of Colombo</span>,
                driven by a passion for building technology that makes a difference.
              </p>
              <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: 32 }}>
                With hands-on experience in full-stack development, I specialize in crafting
                responsive, user-centric web applications. My background in graphic design gives
                me a unique edge in creating interfaces that are both functional and beautiful.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {[
                  { label: "Name", value: "Chathushka Madhusanka" },
                  { label: "NIC", value: "992253371V" },
                  { label: "Location", value: "Embilipitiya, Sri Lanka" },
                  { label: "Email", value: "chathushkamadhusanka0@gmail.com" },
                  { label: "Status", value: "Open to Work" },
                  { label: "Phone", value: "076 887 9792" },
                ].map((item) => (
                  <div key={item.label} style={{ padding: "12px 16px", background: "rgba(255,255,255,0.03)", borderRadius: 10, border: "1px solid var(--border-glass)" }}>
                    <div style={{ fontSize: 11, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 4 }}>{item.label}</div>
                    <div style={{ fontSize: 13, color: "var(--text-primary)", fontWeight: 500, wordBreak: "break-all" }}>{item.value}</div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 32, display: "flex", gap: 12, flexWrap: "wrap" }}>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="btn-glow"
                  style={{ padding: "10px 24px", fontSize: 14, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8, borderRadius: 10 }}>
                  <LinkedinIcon size={15} strokeWidth={2} /> LinkedIn
                </a>
                <a href="/Chathushka_CV.docx" download className="btn-outline"
                  style={{ padding: "10px 24px", fontSize: 14, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8, borderRadius: 10 }}>
                  <FileDown size={15} strokeWidth={2} /> Download CV
                </a>
              </div>
            </div>
          </div>

          {/* Right: Highlights */}
          <div style={{ opacity: visible ? 1 : 0, transform: visible ? "translateX(0)" : "translateX(40px)", transition: "all 0.9s ease 0.2s" }}>
            <div className="section-tag">✦ What I Do</div>
            <h2 style={{ fontSize: "clamp(24px, 2.5vw, 36px)", fontWeight: 800, marginBottom: 8, marginTop: 0 }}>
              Building Digital<br /><span className="gradient-text">Experiences</span>
            </h2>
            <p style={{ color: "var(--text-secondary)", marginBottom: 40, lineHeight: 1.7 }}>
              Combining technical expertise with creative design thinking to deliver solutions that stand out.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {highlights.map((h, i) => (
                <div key={h.title} className="glass-card"
                  style={{ borderRadius: 16, padding: "24px 28px", display: "flex", gap: 20, alignItems: "flex-start", cursor: "default", transition: "all 0.3s ease", opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)", transitionDelay: `${0.4 + i * 0.15}s` }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = h.color + "66"; (e.currentTarget as HTMLElement).style.transform = "translateX(8px)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border-glass)"; (e.currentTarget as HTMLElement).style.transform = "translateX(0)"; }}
                >
                  <div style={{ width: 52, height: 52, borderRadius: 14, background: h.color + "22", border: `1px solid ${h.color}44`, display: "flex", alignItems: "center", justifyContent: "center", color: h.color, flexShrink: 0 }}>
                    {h.icon}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>{h.title}</div>
                    <div style={{ color: "var(--text-secondary)", fontSize: 14, lineHeight: 1.6 }}>{h.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 900px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  );
}
