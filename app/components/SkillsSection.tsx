"use client";

import { useEffect, useRef, useState } from "react";
import { Code2, Layers, Database, Wrench } from "lucide-react";

const skillCategories = [
  {
    title: "Languages",
    icon: <Code2 size={20} strokeWidth={1.8} />,
    color: "#7c3aed",
    skills: [
      { name: "JavaScript", level: 85 },
      { name: "Java", level: 80 },
      { name: "Python", level: 65 },
      { name: "HTML / CSS", level: 90 },
    ],
  },
  {
    title: "Frameworks & Libraries",
    icon: <Layers size={20} strokeWidth={1.8} />,
    color: "#06b6d4",
    skills: [
      { name: "React.js", level: 82 },
      { name: "Node.js & Express", level: 78 },
      { name: "Spring Boot", level: 72 },
      { name: "Angular", level: 65 },
    ],
  },
  {
    title: "Databases",
    icon: <Database size={20} strokeWidth={1.8} />,
    color: "#f59e0b",
    skills: [
      { name: "MongoDB", level: 80 },
      { name: "MySQL", level: 75 },
    ],
  },
  {
    title: "Tools & Others",
    icon: <Wrench size={20} strokeWidth={1.8} />,
    color: "#10b981",
    skills: [
      { name: "Git & GitHub", level: 85 },
      { name: "VS Code / IntelliJ", level: 88 },
      { name: "AI-Assisted Dev", level: 90 },
      { name: "UI/UX Design", level: 75 },
    ],
  },
];

const techBadges = [
  "MongoDB", "Express.js", "React.js", "Node.js",
  "Java", "Spring Boot", "Python", "Angular",
  "MySQL", "Git", "GitHub", "TypeScript",
  "REST APIs", "Visual Studio", "IntelliJ IDEA",
];

export default function SkillsSection() {
  const [visible, setVisible] = useState(false);
  const [animate, setAnimate] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          setTimeout(() => setAnimate(true), 300);
        }
      },
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="skills" className="section" style={{ background: "var(--bg-secondary)", position: "relative" }}>
      <div className="blob" style={{ width: 500, height: 500, background: "rgba(6,182,212,0.07)", top: "10%", right: "-10%", filter: "blur(100px)" }} />

      <div className="container" ref={ref}>
        <div style={{ textAlign: "center", marginBottom: 72, opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)", transition: "all 0.8s ease" }}>
          <div className="section-tag" style={{ justifyContent: "center" }}>
            <Code2 size={14} style={{ color: "#a78bfa" }} /> Technical Skills
          </div>
          <h2 style={{ fontSize: "clamp(28px, 3.5vw, 48px)", fontWeight: 800, marginBottom: 16 }}>
            My <span className="gradient-text">Tech Stack</span>
          </h2>
          <p style={{ color: "var(--text-secondary)", maxWidth: 540, margin: "0 auto", lineHeight: 1.7 }}>
            A well-rounded set of technologies spanning front-end, back-end, databases, and development tooling.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 24, marginBottom: 64 }} className="skills-grid">
          {skillCategories.map((cat, ci) => (
            <div key={cat.title} className="glass-card"
              style={{ borderRadius: 20, padding: 32, opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(30px)", transition: `all 0.8s ease ${ci * 0.12}s`, position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${cat.color}, transparent)` }} />
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: cat.color + "22", border: `1px solid ${cat.color}44`, display: "flex", alignItems: "center", justifyContent: "center", color: cat.color }}>
                  {cat.icon}
                </div>
                <h3 style={{ fontWeight: 700, fontSize: 17, color: "var(--text-primary)" }}>{cat.title}</h3>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                {cat.skills.map((skill) => (
                  <div key={skill.name}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                      <span style={{ fontSize: 14, fontWeight: 500, color: "var(--text-primary)" }}>{skill.name}</span>
                      <span style={{ fontSize: 13, fontWeight: 600, color: cat.color }}>{skill.level}%</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: animate ? `${skill.level}%` : "0%", background: `linear-gradient(90deg, ${cat.color}, ${cat.color}88)`, transitionDelay: `${ci * 0.15}s` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", opacity: visible ? 1 : 0, transition: "opacity 1s ease 0.5s" }}>
          <p style={{ color: "var(--text-muted)", fontSize: 13, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 24 }}>
            Technologies I Work With
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center" }}>
            {techBadges.map((tech) => (
              <span key={tech} className="skill-badge">{tech}</span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .skills-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
