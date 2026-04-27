"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Laptop2, GraduationCap, ChevronDown, Sparkles } from "lucide-react";

export default function HeroSection() {
  const [mounted, setMounted] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setMounted(true);
    const handleMouse = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  const handleScroll = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        paddingTop: 72,
      }}
    >
      {/* Animated blobs */}
      <div
        className="blob"
        style={{
          width: 600,
          height: 600,
          background: "rgba(124,58,237,0.15)",
          top: "-100px",
          left: "-150px",
          animation: "float 8s ease-in-out infinite",
        }}
      />
      <div
        className="blob"
        style={{
          width: 400,
          height: 400,
          background: "rgba(6,182,212,0.1)",
          bottom: "0px",
          right: "-100px",
          animation: "float 6s ease-in-out infinite reverse",
        }}
      />
      <div
        className="blob"
        style={{
          width: 300,
          height: 300,
          background: "rgba(245,158,11,0.07)",
          top: "50%",
          left: "50%",
          animation: "float 10s ease-in-out infinite",
        }}
      />

      {/* Grid overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          pointerEvents: "none",
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 80,
            alignItems: "center",
          }}
          className="hero-grid"
        >
          {/* Left: Text */}
          <div
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateY(0)" : "translateY(30px)",
              transition: "all 1s ease",
            }}
          >
            <div className="section-tag">
              <Sparkles size={14} style={{ color: "#a78bfa" }} />
              Available for Opportunities
            </div>

            <h1
              style={{
                fontSize: "clamp(42px, 5vw, 68px)",
                fontWeight: 800,
                lineHeight: 1.1,
                marginBottom: 24,
                letterSpacing: "-0.02em",
              }}
            >
              Hi, I&apos;m{" "}
              <span className="gradient-text">Chathushka</span>
              <br />
              <span style={{ color: "var(--text-secondary)", fontWeight: 600, fontSize: "0.7em" }}>
                Full-Stack Developer
              </span>
            </h1>

            <p
              style={{
                fontSize: 18,
                color: "var(--text-secondary)",
                lineHeight: 1.7,
                marginBottom: 40,
                maxWidth: 520,
              }}
            >
              IT undergraduate at University of Colombo building scalable web applications
              with the <span style={{ color: "#a78bfa" }}>MERN stack</span> &amp;{" "}
              <span style={{ color: "#06b6d4" }}>Spring Boot</span>. Passionate about
              clean code &amp; exceptional user experiences.
            </p>

            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <button
                className="btn-glow"
                onClick={() => handleScroll("projects")}
              >
                View My Work →
              </button>
              <button
                className="btn-outline"
                onClick={() => handleScroll("contact")}
              >
                Get In Touch
              </button>
            </div>

            {/* Stats */}
            <div
              style={{
                display: "flex",
                gap: 40,
                marginTop: 56,
                paddingTop: 40,
                borderTop: "1px solid var(--border-glass)",
              }}
            >
              {[
                { num: "3+", label: "Projects Built" },
                { num: "2+", label: "Years Learning" },
                { num: "10+", label: "Technologies" },
              ].map((s) => (
                <div key={s.label}>
                  <div
                    style={{
                      fontSize: 32,
                      fontWeight: 800,
                      background: "linear-gradient(135deg, #a78bfa, #06b6d4)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {s.num}
                  </div>
                  <div style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 4 }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Photo */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateY(0)" : "translateY(40px)",
              transition: "all 1.2s ease 0.2s",
            }}
          >
            <div
              style={{
                position: "relative",
                width: 420,
                height: 520,
              }}
              className="hero-photo-wrapper"
            >
              {/* Deep glow behind person */}
              <div
                style={{
                  position: "absolute",
                  bottom: -20,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 380,
                  height: 380,
                  background:
                    "radial-gradient(circle at center, rgba(124,58,237,0.5) 0%, rgba(6,182,212,0.18) 45%, transparent 70%)",
                  filter: "blur(50px)",
                  borderRadius: "50%",
                  zIndex: 0,
                }}
              />

              {/* Decorative arc rings */}
              <div
                style={{
                  position: "absolute",
                  bottom: 10,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 340,
                  height: 340,
                  borderRadius: "50%",
                  border: "1.5px solid rgba(124,58,237,0.3)",
                  animation: "spin-slow 12s linear infinite",
                  zIndex: 0,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: 30,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 275,
                  height: 275,
                  borderRadius: "50%",
                  border: "1px solid rgba(6,182,212,0.2)",
                  animation: "spin-slow 8s linear infinite reverse",
                  zIndex: 0,
                }}
              />

              {/* ── Photo + vignette overlay stack ── */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  zIndex: 1,
                  animation: "float 6s ease-in-out infinite",
                }}
              >
                {/* The photo */}
                <Image
                  src="/chathushka2.png"
                  alt="Chathushka Madhusanka"
                  fill
                  style={{
                    objectFit: "cover",
                    objectPosition: "50% 18%",
                  }}
                  sizes="(max-width: 900px) 300px, 420px"
                  priority
                />

                {/* TOP vignette — kills background above head */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: "38%",
                    pointerEvents: "none",
                    zIndex: 2,
                  }}
                />

                {/* BOTTOM vignette — fades into page bg */}
                <div
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: "35%",
                    background:
                      "linear-gradient(to top, #050508 0%, #050508 20%, transparent 100%)",
                    pointerEvents: "none",
                    zIndex: 2,
                  }}
                />

                {/* LEFT vignette */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    bottom: 0,
                    width: "22%",

                    pointerEvents: "none",
                    zIndex: 2,
                  }}
                />

                {/* RIGHT vignette */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    right: 0,
                    bottom: 0,
                    width: "22%",

                    pointerEvents: "none",
                    zIndex: 2,
                  }}
                />

                {/* CENTER radial vignette — softens remaining bg color */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    pointerEvents: "none",
                    zIndex: 2,
                  }}
                />
              </div>

              {/* Floating badge - Experience */}
              <div
                className="glass-card"
                style={{
                  position: "absolute",
                  bottom: -20,
                  left: -30,
                  borderRadius: 14,
                  padding: "12px 18px",
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  animation: "float 5s ease-in-out infinite",
                  animationDelay: "1s",
                  whiteSpace: "nowrap",
                  zIndex: 3,
                }}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    background: "linear-gradient(135deg, #7c3aed, #9333ea)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Laptop2 size={20} color="white" strokeWidth={1.8} />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>MERN Stack</div>
                  <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Full-Stack Dev</div>
                </div>
              </div>

              {/* Floating badge - University */}
              <div
                className="glass-card"
                style={{
                  position: "absolute",
                  top: -20,
                  right: -30,
                  borderRadius: 14,
                  padding: "12px 18px",
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  animation: "float 7s ease-in-out infinite",
                  animationDelay: "0.5s",
                  whiteSpace: "nowrap",
                  zIndex: 3,
                }}
              >
                <div
                  style={{
                    position: "relative",
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    overflow: "hidden",
                    background: "linear-gradient(135deg, #0891b2, #06b6d4)",
                    flexShrink: 0,
                  }}
                >
                  <Image
                    src="/uoc.png"
                    alt="uoc Logo"
                    fill
                    style={{ objectFit: "contain", padding: 3 }}
                    sizes="40px"
                  />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>UOC</div>
                  <div style={{ fontSize: 12, color: "var(--text-muted)" }}>IT Undergraduate</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute",
          bottom: 32,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
          opacity: 0.5,
          animation: "float 2s ease-in-out infinite",
          cursor: "pointer",
        }}
        onClick={() => handleScroll("about")}
      >
        <span style={{ fontSize: 12, color: "var(--text-muted)", letterSpacing: "0.1em" }}>
          SCROLL
        </span>
        <ChevronDown size={18} color="var(--text-muted)" strokeWidth={1.5} />
      </div>

      <style>{`
        @media (max-width: 900px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 60px !important;
            text-align: center;
          }
          .hero-photo-wrapper {
            width: 300px !important;
            height: 380px !important;
            margin: 0 auto;
          }
        }
      `}</style>
    </section>
  );
}
