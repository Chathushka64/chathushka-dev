"use client";

import { useEffect, useRef, useState } from "react";
import { GraduationCap, ScrollText, Palette, Phone, Mail, BookOpen } from "lucide-react";

const education = [
  {
    degree: "Bachelor of Information Technology",
    institution: "University of Colombo",
    status: "Currently Reading",
    year: "2022 – Present",
    icon: <GraduationCap size={24} strokeWidth={1.8} />,
    color: "#7c3aed",
    details:
      "Currently pursuing a Bachelor's degree with a focus on software development and IT infrastructure. Gaining deep expertise in algorithms, data structures, system design, and full-stack development.",
    tags: ["Software Engineering", "Data Structures", "System Design", "IT Infrastructure"],
  },
  {
    degree: "Diploma in Information Technology",
    institution: "University of Colombo",
    status: "Completed",
    year: "2021 – 2022",
    icon: <ScrollText size={24} strokeWidth={1.8} />,
    color: "#06b6d4",
    details:
      "Built a strong foundational understanding of programming, database management, and system architecture. This diploma provided the technical foundation for my current undergraduate studies.",
    tags: ["Programming Fundamentals", "Database Management", "System Architecture", "Networking"],
  },
];

const certifications = [
  {
    title: "Graphic Design & Creativity Development",
    issuer: "University of Colombo",
    year: "2022",
    icon: <Palette size={22} strokeWidth={1.8} />,
    color: "#f59e0b",
    desc: "Practical skills in visual communication, UI/UX design principles, and creative problem-solving.",
  },
];

export default function EducationSection() {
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
    <section id="education" className="section" style={{ background: "var(--bg-secondary)", position: "relative" }}>
      <div className="blob" style={{ width: 400, height: 400, background: "rgba(124,58,237,0.08)", bottom: "5%", left: "-5%", filter: "blur(80px)" }} />

      <div className="container" ref={ref}>
        <div style={{ textAlign: "center", marginBottom: 72, opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)", transition: "all 0.8s ease" }}>
          <div className="section-tag" style={{ justifyContent: "center" }}>
            <BookOpen size={14} style={{ color: "#a78bfa" }} /> Education &amp; Certifications
          </div>
          <h2 style={{ fontSize: "clamp(28px, 3.5vw, 48px)", fontWeight: 800, marginBottom: 16 }}>
            My <span className="gradient-text">Academic Journey</span>
          </h2>
          <p style={{ color: "var(--text-secondary)", maxWidth: 500, margin: "0 auto", lineHeight: 1.7 }}>
            Building a strong foundation in technology and design through formal education and continuous learning.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: 40, alignItems: "start" }} className="edu-grid">
          {/* Education timeline */}
          <div>
            <div style={{ position: "relative", paddingLeft: 32 }}>
              <div className="timeline-line" />
              {education.map((edu, i) => (
                <div key={edu.degree} style={{ marginBottom: 40, opacity: visible ? 1 : 0, transform: visible ? "translateX(0)" : "translateX(-30px)", transition: `all 0.8s ease ${i * 0.2}s` }}>
                  <div style={{ position: "absolute", left: -7, width: 16, height: 16, borderRadius: "50%", background: edu.color, border: `3px solid var(--bg-secondary)`, boxShadow: `0 0 12px ${edu.color}88` }} />
                  <div className="glass-card" style={{ borderRadius: 20, padding: 32, position: "relative", overflow: "hidden" }}>
                    <div style={{ position: "absolute", top: 0, left: 0, width: 4, height: "100%", background: edu.color, borderRadius: "0 4px 4px 0" }} />
                    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16, marginBottom: 14, flexWrap: "wrap" }}>
                      <div>
                        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                          <span style={{ color: edu.color }}>{edu.icon}</span>
                          <span style={{ background: edu.color + "22", border: `1px solid ${edu.color}44`, borderRadius: 999, padding: "3px 12px", fontSize: 12, fontWeight: 600, color: edu.color }}>
                            {edu.status}
                          </span>
                        </div>
                        <h3 style={{ fontSize: 19, fontWeight: 800, marginBottom: 4 }}>{edu.degree}</h3>
                        <p style={{ color: "var(--text-secondary)", fontSize: 15, fontWeight: 500 }}>{edu.institution}</p>
                      </div>
                      <div style={{ background: "var(--bg-glass)", border: "1px solid var(--border-glass)", borderRadius: 8, padding: "6px 14px", fontSize: 13, fontWeight: 600, color: "var(--text-muted)", whiteSpace: "nowrap" }}>
                        {edu.year}
                      </div>
                    </div>
                    <p style={{ color: "var(--text-secondary)", fontSize: 14, lineHeight: 1.7, marginBottom: 20 }}>{edu.details}</p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                      {edu.tags.map((tag) => (
                        <span key={tag} className="skill-badge" style={{ fontSize: 12, padding: "5px 12px" }}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Certifications + References */}
          <div>
            <div style={{ opacity: visible ? 1 : 0, transform: visible ? "translateX(0)" : "translateX(30px)", transition: "all 0.8s ease 0.3s", marginBottom: 32 }}>
              <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 20, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em" }}>Certifications</h3>
              {certifications.map((cert) => (
                <div key={cert.title} className="glass-card" style={{ borderRadius: 18, padding: 24, position: "relative", overflow: "hidden" }}>
                  <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${cert.color}, transparent)` }} />
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
                    <div style={{ width: 46, height: 46, borderRadius: 12, background: cert.color + "22", border: `1px solid ${cert.color}44`, display: "flex", alignItems: "center", justifyContent: "center", color: cert.color, flexShrink: 0 }}>
                      {cert.icon}
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>{cert.title}</div>
                      <div style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 4 }}>{cert.issuer}</div>
                      <div style={{ fontSize: 12, color: cert.color, fontWeight: 600 }}>{cert.year}</div>
                      <p style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 10, lineHeight: 1.5 }}>{cert.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ opacity: visible ? 1 : 0, transform: visible ? "translateX(0)" : "translateX(30px)", transition: "all 0.8s ease 0.5s" }}>
              <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 20, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em" }}>References</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {[
                  { name: "Mr. Ashintha Rukmal", role: "Instructor in ADMTC", org: "University of Colombo", phone: "071 212 3408", email: "ashintharukmal@outlook.com", color: "#7c3aed" },
                  { name: "Mr. Niroshan Mendis", role: "Senior Software Engineer", org: "CodeGen International", phone: "070 125 1230", email: "niroshanme@gmail.com", color: "#06b6d4" },
                ].map((ref) => (
                  <div key={ref.name} className="glass-card" style={{ borderRadius: 16, padding: 22 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                      <div style={{ width: 36, height: 36, borderRadius: 10, background: ref.color + "22", border: `1px solid ${ref.color}44`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, color: ref.color, fontSize: 14 }}>
                        {ref.name[0]}
                      </div>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 14 }}>{ref.name}</div>
                        <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{ref.role}</div>
                      </div>
                    </div>
                    <div style={{ fontSize: 12, color: "var(--text-secondary)", marginBottom: 6 }}>{ref.org}</div>
                    <div style={{ fontSize: 12, color: "var(--text-muted)", display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                      <Phone size={11} strokeWidth={2} /> {ref.phone}
                    </div>
                    <div style={{ fontSize: 12, color: "var(--text-muted)", display: "flex", alignItems: "center", gap: 6 }}>
                      <Mail size={11} strokeWidth={2} /> {ref.email}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .edu-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
