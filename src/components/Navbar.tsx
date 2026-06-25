"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu, X, Zap, ChevronDown, Code2, BarChart3,
  BookOpen, Package, Cpu, CreditCard, ExternalLink, ArrowRight
} from "lucide-react";

const PRODUCT_MENU = [
  {
    icon: Code2, label: "Code Editor", href: "/editor",
    desc: "Monaco-powered live editor with instant preview",
    badge: null,
  },
  {
    icon: BarChart3, label: "Analytics", href: "/analytics",
    desc: "Track accuracy, usage, and framework metrics",
    badge: null,
  },
  {
    icon: Package, label: "Components", href: "/components",
    desc: "Browse and fork the shared component library",
    badge: "New",
  },
  {
    icon: Cpu, label: "AI Pipeline", href: "/docs",
    desc: "6-step vision → code validation pipeline",
    badge: null,
  },
];

const navLinks = [
  { href: "/#features", label: "Features" },
  { href: "/#pipeline", label: "How it Works" },
  { href: "/pricing", label: "Pricing" },
  { href: "/docs", label: "Docs" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productOpen, setProductOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setProductOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
    setProductOpen(false);
  }, [pathname]);

  return (
    <nav className={`nav ${scrolled ? "scrolled" : ""}`} style={{ position: "fixed", zIndex: 999 }}>
      <div style={{ width: "100%", maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "64px" }}>

          {/* Logo */}
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
            <div style={{
              width: "36px", height: "36px", borderRadius: "10px",
              background: "var(--gradient-brand)", display: "flex", alignItems: "center",
              justifyContent: "center", boxShadow: "var(--shadow-glow-sm)"
            }}>
              <Zap size={18} color="white" strokeWidth={2.5} />
            </div>
            <span style={{ fontSize: "18px", fontWeight: 700, color: "var(--text-primary)" }}>
              Design<span className="gradient-text">2Code</span>
              <span style={{ color: "var(--brand-400)", marginLeft: "2px" }}>AI</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div style={{ display: "flex", alignItems: "center", gap: "2px" }} className="desktop-nav">

            {/* Products Dropdown */}
            <div ref={dropdownRef} style={{ position: "relative" }}>
              <button
                onClick={() => setProductOpen(!productOpen)}
                style={{
                  display: "flex", alignItems: "center", gap: "5px",
                  padding: "8px 14px", borderRadius: "8px", fontSize: "14px",
                  fontWeight: 500, color: productOpen ? "var(--text-primary)" : "var(--text-secondary)",
                  background: productOpen ? "rgba(255,255,255,0.05)" : "transparent",
                  border: "none", cursor: "pointer", transition: "all 0.2s ease",
                }}
              >
                Products
                <ChevronDown size={13} style={{ transform: productOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s" }} />
              </button>

              {productOpen && (
                <div style={{
                  position: "absolute", top: "calc(100% + 8px)", left: "50%",
                  transform: "translateX(-50%)",
                  width: "380px", background: "var(--surface-1)",
                  border: "1px solid var(--border-2)", borderRadius: "16px",
                  padding: "8px", boxShadow: "var(--shadow-lg)",
                  zIndex: 1000,
                }}>
                  {PRODUCT_MENU.map(item => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        style={{
                          display: "flex", alignItems: "flex-start", gap: "12px",
                          padding: "12px", borderRadius: "10px", textDecoration: "none",
                          transition: "background 0.15s",
                        }}
                        onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.04)"}
                        onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = "transparent"}
                      >
                        <div style={{
                          width: "34px", height: "34px", borderRadius: "9px",
                          background: "rgba(99,102,241,0.12)", border: "1px solid rgba(99,102,241,0.2)",
                          display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                        }}>
                          <Icon size={15} color="#818cf8" />
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "2px" }}>
                            <span style={{ fontSize: "13px", fontWeight: 600, color: "var(--text-primary)" }}>{item.label}</span>
                            {item.badge && (
                              <span style={{ fontSize: "9px", padding: "1px 5px", borderRadius: "999px", background: "rgba(217,70,239,0.12)", color: "#d946ef", border: "1px solid rgba(217,70,239,0.25)", fontWeight: 700 }}>{item.badge}</span>
                            )}
                          </div>
                          <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>{item.desc}</span>
                        </div>
                      </Link>
                    );
                  })}
                  <div style={{ borderTop: "1px solid var(--border-1)", margin: "4px 0", padding: "8px 0 4px" }}>
                    <Link href="/docs" style={{ display: "flex", alignItems: "center", gap: "8px", padding: "8px 12px", borderRadius: "8px", textDecoration: "none", fontSize: "12px", color: "var(--text-tertiary)", fontWeight: 500, transition: "color 0.15s" }}
                      onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = "var(--text-primary)"}
                      onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = "var(--text-tertiary)"}
                    >
                      <BookOpen size={12} /> Full Documentation <ExternalLink size={10} style={{ marginLeft: "auto" }} />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Regular links */}
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  padding: "8px 14px", borderRadius: "8px", fontSize: "14px",
                  fontWeight: 500, color: pathname === link.href ? "var(--text-primary)" : "var(--text-secondary)",
                  textDecoration: "none", transition: "all 0.2s ease",
                  background: pathname === link.href ? "rgba(255,255,255,0.05)" : "transparent",
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.color = "var(--text-primary)";
                  (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.05)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.color = pathname === link.href ? "var(--text-primary)" : "var(--text-secondary)";
                  (e.currentTarget as HTMLElement).style.background = pathname === link.href ? "rgba(255,255,255,0.05)" : "transparent";
                }}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }} className="desktop-nav">
            <Link href="/dashboard" style={{
              padding: "8px 16px", borderRadius: "8px", fontSize: "14px",
              fontWeight: 500, color: "var(--text-secondary)", textDecoration: "none",
              border: "1px solid var(--border-2)", transition: "all 0.2s ease",
            }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--border-3)";
                (e.currentTarget as HTMLElement).style.color = "var(--text-primary)";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--border-2)";
                (e.currentTarget as HTMLElement).style.color = "var(--text-secondary)";
              }}
            >
              Sign In
            </Link>
            <Link href="/upload" className="btn btn-primary btn-sm" style={{ display: "flex", alignItems: "center", gap: "5px" }}>
              Get Started Free <ArrowRight size={13} />
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{
              display: "none", padding: "8px", background: "none",
              border: "none", cursor: "pointer", color: "var(--text-primary)"
            }}
            className="mobile-menu-btn"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div style={{
          position: "absolute", top: "64px", left: 0, right: 0,
          background: "var(--surface-1)", borderBottom: "1px solid var(--border-2)",
          padding: "16px", zIndex: 200,
        }}>
          {/* Products group */}
          <div style={{ marginBottom: "8px" }}>
            <div style={{ fontSize: "10px", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.8px", padding: "0 12px 6px" }}>Products</div>
            {PRODUCT_MENU.map(item => {
              const Icon = item.icon;
              return (
                <Link key={item.href} href={item.href} style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px 12px", borderRadius: "8px", textDecoration: "none", color: "var(--text-secondary)", fontSize: "14px" }}>
                  <Icon size={15} color="var(--text-muted)" /> {item.label}
                  {item.badge && <span style={{ fontSize: "9px", padding: "1px 5px", borderRadius: "999px", background: "rgba(217,70,239,0.12)", color: "#d946ef", fontWeight: 700, marginLeft: "4px" }}>{item.badge}</span>}
                </Link>
              );
            })}
          </div>

          <div style={{ borderTop: "1px solid var(--border-1)", paddingTop: "8px", marginBottom: "8px" }}>
            {navLinks.map(link => (
              <Link key={link.href} href={link.href} style={{ display: "block", padding: "10px 12px", fontSize: "14px", color: "var(--text-secondary)", textDecoration: "none", borderRadius: "8px" }}>
                {link.label}
              </Link>
            ))}
          </div>

          <div style={{ borderTop: "1px solid var(--border-1)", paddingTop: "12px", display: "flex", flexDirection: "column", gap: "8px" }}>
            <Link href="/dashboard" className="btn btn-secondary" style={{ width: "100%", justifyContent: "center" }}>Sign In</Link>
            <Link href="/upload" className="btn btn-primary" style={{ width: "100%", justifyContent: "center", gap: "5px" }}>
              Get Started Free <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}
