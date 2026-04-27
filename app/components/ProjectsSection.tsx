"use client";

import { useEffect, useRef, useState } from "react";
import { ShoppingBag, Settings, LayoutTemplate, Bot, Hammer, ExternalLink } from "lucide-react";
import { GithubIcon } from "./SocialIcons";

const projects = [
  {
    id: "ecommerce",
    title: "I Computers — E-Commerce Platform",
    description:
      "A full-stack e-commerce web application built for a computer hardware retail business. Features include responsive UI, product catalog, inventory management, user authentication, and secure backend APIs.",
    tech: ["MongoDB", "Express.js", "React.js", "Node.js"],
    category: "Full-Stack",
    gradient: "linear-gradient(135deg, #7c3aed, #9333ea, #06b6d4)",
    icon: <ShoppingBag size={72} strokeWidth={1.2} color="white" />,
    highlights: [
      "Full MERN stack implementation",
      "Secure user authentication",
      "Real-time inventory management",
      "Responsive mobile-first design",
    ],
    color: "#7c3aed",
  },
];

const upcomingProjects = [
  { title: "Spring Boot REST API", desc: "Enterprise-grade REST API with Spring Security", icon: <Settings size={32} strokeWidth={1.5} />, color: "#06b6d4" },
  { title: "Portfolio v2", desc: "Next-generation personal portfolio website", icon: <LayoutTemplate size={32} strokeWidth={1.5} />, color: "#f59e0b" },
  { title: "AI Chat Application", desc: "Real-time chat with AI integration", icon: <Bot size={32} strokeWidth={1.5} />, color: "#10b981" },
];

export default function ProjectsSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="projects" className="section">
      <div className="container" ref={ref}>
        <div style={{ textAlign: "center", marginBottom: 72, opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)", transition: "all 0.8s ease" }}>
          <div className="section-tag" style={{ justifyContent: "center" }}>
            <ExternalLink size={14} style={{ color: "#a78bfa" }} /> Key Projects
          </div>
          <h2 style={{ fontSize: "clamp(28px, 3.5vw, 48px)", fontWeight: 800, marginBottom: 16 }}>
            Work I&apos;ve <span className="gradient-text">Built</span>
          </h2>
          <p style={{ color: "var(--text-secondary)", maxWidth: 500, margin: "0 auto", lineHeight: 1.7 }}>
            Real-world projects demonstrating my full-stack development skills and problem-solving approach.
          </p>
        </div>

        {projects.map((proj, i) => (
          <div key={proj.id} className="glass-card"
            style={{ borderRadius: 28, overflow: "hidden", marginBottom: 32, opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(40px)", transition: `all 0.9s ease ${i * 0.15}s` }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }} className="proj-inner">
              <div style={{ background: proj.gradient, padding: 60, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 24, minHeight: 400, position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: -40, right: -40, width: 200, height: 200, borderRadius: "50%", background: "rgba(255,255,255,0.05)" }} />
                <div style={{ position: "absolute", bottom: -60, left: -20, width: 160, height: 160, borderRadius: "50%", background: "rgba(255,255,255,0.05)" }} />
                <div>{proj.icon}</div>
                <div style={{ background: "rgba(255,255,255,0.15)", backdropFilter: "blur(10px)", borderRadius: 12, padding: "8px 20px", fontSize: 13, fontWeight: 700, color: "white", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                  {proj.category}
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
                  {proj.tech.map((t) => (
                    <span key={t} style={{ background: "rgba(255,255,255,0.2)", borderRadius: 999, padding: "4px 12px", fontSize: 12, fontWeight: 600, color: "white" }}>{t}</span>
                  ))}
                </div>
              </div>
              <div style={{ padding: 48 }}>
                <div style={{ display: "inline-block", background: proj.color + "22", border: `1px solid ${proj.color}44`, borderRadius: 8, padding: "4px 14px", fontSize: 12, fontWeight: 700, color: proj.color, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 16 }}>
                  Featured Project
                </div>
                <h3 style={{ fontSize: "clamp(20px, 2vw, 28px)", fontWeight: 800, lineHeight: 1.3, marginBottom: 16 }}>{proj.title}</h3>
                <p style={{ color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: 28, fontSize: 15 }}>{proj.description}</p>
                <div style={{ marginBottom: 32 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-muted)", marginBottom: 14 }}>Key Highlights</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    {proj.highlights.map((h) => (
                      <div key={h} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{ width: 6, height: 6, borderRadius: "50%", background: proj.color, flexShrink: 0 }} />
                        <span style={{ fontSize: 14, color: "var(--text-secondary)" }}>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{ display: "flex", gap: 12 }}>
                  <button className="btn-glow" style={{ padding: "10px 24px", fontSize: 14, borderRadius: 10, display: "inline-flex", alignItems: "center", gap: 8 }}>
                    <ExternalLink size={14} strokeWidth={2} /> View Project
                  </button>
                  <button className="btn-outline" style={{ padding: "10px 24px", fontSize: 14, borderRadius: 10, display: "inline-flex", alignItems: "center", gap: 8 }}>
                    <GithubIcon size={14} strokeWidth={2} /> GitHub
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        <div style={{ marginTop: 64 }}>
          <div style={{ textAlign: "center", marginBottom: 32, opacity: visible ? 1 : 0, transition: "opacity 1s ease 0.5s" }}>
            <p style={{ color: "var(--text-muted)", fontSize: 13, letterSpacing: "0.1em", textTransform: "uppercase", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
              <Hammer size={14} strokeWidth={2} /> Building Next
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }} className="upcoming-grid">
            {upcomingProjects.map((p, i) => (
              <div key={p.title} className="glass-card"
                style={{ borderRadius: 18, padding: 28, opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)", transition: `all 0.8s ease ${0.6 + i * 0.1}s`, cursor: "default", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, ${p.color}, transparent)` }} />
                <div style={{ color: p.color, marginBottom: 14 }}>{p.icon}</div>
                <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 8 }}>{p.title}</div>
                <div style={{ fontSize: 13, color: "var(--text-muted)", lineHeight: 1.5 }}>{p.desc}</div>
                <div style={{ marginTop: 16, display: "inline-block", background: p.color + "22", border: `1px solid ${p.color}44`, borderRadius: 999, padding: "3px 12px", fontSize: 11, fontWeight: 600, color: p.color }}>
                  Coming Soon
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .proj-inner { grid-template-columns: 1fr !important; }
          .upcoming-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
