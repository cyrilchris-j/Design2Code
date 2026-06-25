"use client";

import Link from "next/link";
import { Zap, Home, ArrowLeft, Search, LayoutDashboard, Upload, Code2 } from "lucide-react";

const QUICK_LINKS = [
  { icon: Home, label: "Homepage", href: "/", desc: "Back to the main landing page" },
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard", desc: "View your projects" },
  { icon: Upload, label: "New Project", href: "/upload", desc: "Start a new generation" },
  { icon: Code2, label: "Editor", href: "/editor", desc: "Open the code editor" },
];

export default function NotFound() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "var(--surface-0)",
      color: "var(--text-primary)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "24px",
      textAlign: "center",
      fontFamily: "Inter, sans-serif",
    }}>
      {/* Background glow */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0,
        background: "radial-gradient(ellipse at 50% 30%, rgba(99,102,241,0.12) 0%, transparent 70%)",
      }} />

      <div style={{ position: "relative", zIndex: 1, maxWidth: "540px", width: "100%" }}>
        {/* Logo */}
        <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: "10px", textDecoration: "none", marginBottom: "48px" }}>
          <div style={{
            width: "36px", height: "36px", borderRadius: "10px",
            background: "var(--gradient-brand)", display: "flex",
            alignItems: "center", justifyContent: "center",
            boxShadow: "0 0 20px rgba(99,102,241,0.4)",
          }}>
            <Zap size={18} color="white" strokeWidth={2.5} />
          </div>
          <span style={{ fontSize: "18px", fontWeight: 700 }}>
            Design<span style={{ color: "var(--brand-400)" }}>2Code</span>{" "}
            <span style={{ color: "var(--brand-400)" }}>AI</span>
          </span>
        </Link>

        {/* 404 number */}
        <div style={{
          fontSize: "clamp(6rem, 20vw, 10rem)",
          fontWeight: 900,
          lineHeight: 1,
          background: "var(--gradient-brand)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          marginBottom: "16px",
          letterSpacing: "-4px",
        }}>
          404
        </div>

        <h1 style={{ fontSize: "clamp(1.25rem, 3vw, 1.75rem)", fontWeight: 700, marginBottom: "12px" }}>
          Page not found
        </h1>
        <p style={{ fontSize: "16px", color: "var(--text-secondary)", lineHeight: 1.6, marginBottom: "40px" }}>
          Looks like this design didn't generate correctly. The page you're looking for doesn't exist or has been moved.
        </p>

        {/* Quick links */}
        <div style={{
          display: "grid", gridTemplateColumns: "1fr 1fr",
          gap: "10px", marginBottom: "36px",
        }}>
          {QUICK_LINKS.map(({ icon: Icon, label, href, desc }) => (
            <Link
              key={href}
              href={href}
              style={{
                display: "flex", alignItems: "flex-start", gap: "10px",
                padding: "14px 16px", borderRadius: "12px",
                background: "var(--surface-1)", border: "1px solid var(--border-2)",
                textDecoration: "none", transition: "all 0.2s", textAlign: "left",
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(99,102,241,0.4)";
                (e.currentTarget as HTMLElement).style.background = "rgba(99,102,241,0.06)";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--border-2)";
                (e.currentTarget as HTMLElement).style.background = "var(--surface-1)";
              }}
            >
              <div style={{
                width: "30px", height: "30px", borderRadius: "8px",
                background: "rgba(99,102,241,0.12)", border: "1px solid rgba(99,102,241,0.2)",
                display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
              }}>
                <Icon size={14} color="#818cf8" />
              </div>
              <div>
                <div style={{ fontSize: "13px", fontWeight: 600, color: "var(--text-primary)", marginBottom: "2px" }}>{label}</div>
                <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>{desc}</div>
              </div>
            </Link>
          ))}
        </div>

        <Link
          href="/"
          style={{
            display: "inline-flex", alignItems: "center", gap: "6px",
            padding: "11px 24px", borderRadius: "10px",
            background: "var(--gradient-brand)", color: "white",
            textDecoration: "none", fontWeight: 600, fontSize: "14px",
          }}
        >
          <ArrowLeft size={14} /> Go Home
        </Link>
      </div>
    </div>
  );
}
