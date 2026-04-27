"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);

      const sections = navItems.map((n) => n.href.replace("#", ""));
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 200) {
          setActive(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: "all 0.3s ease",
        background: scrolled
          ? "rgba(5,5,8,0.9)"
          : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled
          ? "1px solid rgba(255,255,255,0.07)"
          : "1px solid transparent",
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 72,
        }}
      >
        {/* Logo */}
        <button
          onClick={() => handleNav("#home")}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: 0,
          }}
        >
          <div
            style={{
              position: "relative",
              width: 44,
              height: 44,
              borderRadius: 10,
              overflow: "hidden",
              flexShrink: 0,
              background: "rgba(124,58,237,0.08)",
              border: "1.5px solid rgba(124,58,237,0.25)",
            }}
          >
            <Image
              src="/chathushka_logo.png"
              alt="Chathushka Logo"
              fill
              style={{ objectFit: "contain", padding: 2 }}
              sizes="44px"
              priority
            />
          </div>
          <span
            style={{
              fontWeight: 700,
              fontSize: 17,
              color: "var(--text-primary)",
            }}
          >
            Chathushka
          </span>
        </button>

        {/* Desktop nav */}
        <nav
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
          className="desktop-nav"
        >
          {navItems.map((item) => (
            <button
              key={item.href}
              onClick={() => handleNav(item.href)}
              style={{
                border: "none",
                cursor: "pointer",
                padding: "8px 16px",
                borderRadius: 8,
                fontSize: 14,
                fontWeight: 500,
                color:
                  active === item.href.replace("#", "")
                    ? "#a78bfa"
                    : "var(--text-secondary)",
                transition: "all 0.2s",
                background:
                  active === item.href.replace("#", "")
                    ? "rgba(124,58,237,0.1)"
                    : "transparent",
              }}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* CTA */}
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <button
            onClick={() => handleNav("#contact")}
            className="btn-glow"
            style={{ padding: "9px 22px", fontSize: 14, borderRadius: 8 }}
          >
            Hire Me
          </button>
          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: "none",
              border: "1px solid var(--border-glass)",
              borderRadius: 8,
              padding: "8px 10px",
              cursor: "pointer",
              display: "none",
              flexDirection: "column",
              gap: 4,
            }}
            className="hamburger"
            aria-label="Toggle menu"
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{
                  display: "block",
                  width: 20,
                  height: 2,
                  background: "var(--text-primary)",
                  borderRadius: 2,
                  transition: "all 0.3s",
                }}
              />
            ))}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            background: "rgba(5,5,8,0.98)",
            backdropFilter: "blur(20px)",
            borderTop: "1px solid var(--border-glass)",
            padding: "16px 24px 24px",
          }}
        >
          {navItems.map((item) => (
            <button
              key={item.href}
              onClick={() => handleNav(item.href)}
              style={{
                display: "block",
                width: "100%",
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "12px 0",
                textAlign: "left",
                fontSize: 16,
                color:
                  active === item.href.replace("#", "")
                    ? "#a78bfa"
                    : "var(--text-secondary)",
                borderBottom: "1px solid var(--border-glass)",
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: flex !important; }
        }
      `}</style>
    </header>
  );
}
