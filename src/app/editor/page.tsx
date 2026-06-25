"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowLeft, Code2, Eye, Download, Rocket, Copy,
  Check, RefreshCw, Settings, ChevronDown, Zap,
  Smartphone, Monitor, Tablet, SplitSquareVertical,
  Play, FileCode, Layers, Package, Globe, CheckCircle2,
  AlertTriangle, Sparkles, ExternalLink, Share2, X
} from "lucide-react";

/* ─── SAMPLE GENERATED CODE ─── */
const GENERATED_FILES: Record<string, { name: string; lang: string; code: string }> = {
  app: {
    name: "App.tsx",
    lang: "tsx",
    code: `import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeatureCard } from './components/FeatureCard';
import { PricingSection } from './components/PricingSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />
      <main>
        <HeroSection />
        <section className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-12">
              Features
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {features.map((f) => (
                <FeatureCard key={f.title} {...f} />
              ))}
            </div>
          </div>
        </section>
        <PricingSection />
      </main>
      <Footer />
    </div>
  );
}`,
  },
  navbar: {
    name: "Navbar.tsx",
    lang: "tsx",
    code: `import { useState } from 'react';
import { Menu, X, Zap } from 'lucide-react';

interface NavLink {
  href: string;
  label: string;
}

const links: NavLink[] = [
  { href: '#features', label: 'Features' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#about', label: 'About' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 inset-x-0 z-50 bg-slate-950/80 
                    backdrop-blur-xl border-b border-white/5">
      <div className="max-w-6xl mx-auto px-6 h-16 flex 
                      items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 font-bold text-lg">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br 
                          from-indigo-500 to-purple-600 flex 
                          items-center justify-center">
            <Zap className="w-4 h-4 text-white" />
          </div>
          Acme<span className="text-indigo-400">Corp</span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-4 py-2 text-sm text-slate-400 
                         hover:text-white rounded-lg 
                         hover:bg-white/5 transition-all"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <button className="text-sm text-slate-400 hover:text-white 
                             transition-colors">
            Log in
          </button>
          <button className="px-4 py-2 rounded-lg text-sm font-semibold 
                             bg-gradient-to-r from-indigo-500 to-purple-600 
                             text-white hover:-translate-y-0.5 
                             transition-all shadow-lg 
                             shadow-indigo-500/30">
            Get Started
          </button>
        </div>
      </div>
    </nav>
  );
}`,
  },
  hero: {
    name: "HeroSection.tsx",
    lang: "tsx",
    code: `import { ArrowRight, Sparkles } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 text-center 
                        overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-radial 
                      from-indigo-500/20 via-transparent 
                      to-transparent" />
      
      <div className="relative max-w-4xl mx-auto px-6">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 
                        rounded-full border border-indigo-500/30 
                        bg-indigo-500/10 text-sm text-indigo-300 
                        font-medium mb-6">
          <Sparkles className="w-3.5 h-3.5" />
          Now with AI-powered features
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl font-black tracking-tight 
                       leading-[1.05] mb-6">
          Build products your{' '}
          <span className="bg-gradient-to-r from-indigo-400 
                           via-purple-400 to-pink-400 
                           bg-clip-text text-transparent">
            users love
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-xl text-slate-400 max-w-2xl mx-auto 
                      leading-relaxed mb-10">
          The all-in-one platform for modern product teams.
          Design, build, and ship faster than ever before.
        </p>

        {/* CTAs */}
        <div className="flex items-center justify-center gap-4 
                        flex-wrap">
          <button className="inline-flex items-center gap-2 px-8 
                             py-4 rounded-xl font-semibold text-lg 
                             bg-gradient-to-r from-indigo-500 
                             to-purple-600 text-white 
                             hover:-translate-y-1 transition-all 
                             shadow-xl shadow-indigo-500/30">
            Get started free
            <ArrowRight className="w-5 h-5" />
          </button>
          <button className="px-8 py-4 rounded-xl font-semibold 
                             text-lg border border-white/10 
                             text-slate-300 hover:bg-white/5 
                             transition-all">
            View demo
          </button>
        </div>
      </div>
    </section>
  );
}`,
  },
  theme: {
    name: "theme.ts",
    lang: "typescript",
    code: `// Generated by Design2Code AI
// Design Token Extraction — Visual accuracy: 98.7%

export const theme = {
  colors: {
    brand: {
      50: '#f0f4ff',
      100: '#e0e9ff',
      400: '#818cf8',
      500: '#6366f1',
      600: '#4f46e5',
      900: '#312e81',
    },
    accent: {
      400: '#e879f9',
      500: '#d946ef',
      600: '#c026d3',
    },
    surface: {
      0: '#020209',
      1: '#0a0a1a',
      2: '#0f0f23',
      3: '#14142e',
    },
    text: {
      primary: '#f8fafc',
      secondary: '#94a3b8',
      tertiary: '#64748b',
      muted: '#475569',
    },
  },

  typography: {
    fontFamily: {
      sans: ['Inter', 'system-ui', 'sans-serif'],
      mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
    },
    fontWeight: {
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
      extrabold: 800,
      black: 900,
    },
    fontSize: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '4xl': '2.25rem',
      '6xl': '3.75rem',
      '7xl': '4.5rem',
    },
  },

  spacing: {
    1: '4px',    2: '8px',
    3: '12px',   4: '16px',
    5: '20px',   6: '24px',
    8: '32px',   10: '40px',
    12: '48px',  16: '64px',
  },

  borderRadius: {
    sm: '6px',   md: '10px',
    lg: '16px',  xl: '24px',
    '2xl': '32px', full: '9999px',
  },

  shadows: {
    sm: '0 1px 2px rgba(0,0,0,0.5)',
    md: '0 4px 24px rgba(0,0,0,0.4)',
    glow: '0 0 60px rgba(99,102,241,0.3)',
    glowSm: '0 0 20px rgba(99,102,241,0.4)',
  },
} as const;

export type Theme = typeof theme;
export type ColorKey = keyof typeof theme.colors;`,
  },
};

/* ─── QUALITY ISSUES ─── */
const QA_ISSUES = [
  { type: "warning", msg: "Missing alt text on 2 images", file: "HeroSection.tsx", line: 42 },
  { type: "info", msg: "Consider using semantic <nav> element", file: "Navbar.tsx", line: 7 },
  { type: "success", msg: "Color contrast ratio: 7.2:1 (WCAG AAA)", file: "All" },
  { type: "success", msg: "Keyboard navigation: Fully supported", file: "All" },
  { type: "success", msg: "Responsive: 3 breakpoints generated", file: "App.tsx" },
];

/* ─── VIEWPORT ─── */
type Viewport = "desktop" | "tablet" | "mobile";

const VIEWPORT_SIZES: Record<Viewport, { w: number; label: string; icon: typeof Monitor }> = {
  desktop: { w: 100, label: "Desktop", icon: Monitor },
  tablet: { w: 70, label: "Tablet", icon: Tablet },
  mobile: { w: 40, label: "Mobile", icon: Smartphone },
};

/* ─── SYNTAX HIGHLIGHT ─── */
function SyntaxHighlight({ code }: { code: string }) {
  const highlighted = code
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/(\/\/.*)/g, '<span style="color:#475569;font-style:italic">$1</span>')
    .replace(/(".*?"|'.*?'|`.*?`)/g, '<span style="color:#86efac">$1</span>')
    .replace(/\b(import|export|from|const|let|return|function|interface|type|default|class|extends|implements|async|await|if|else|for|of|in|new|as|void|null|undefined|true|false)\b/g, '<span style="color:#818cf8">$1</span>')
    .replace(/\b(string|number|boolean|React|ReactNode|FC|useState|useEffect|useRef|useCallback)\b/g, '<span style="color:#93c5fd">$1</span>');

  return (
    <pre style={{
      margin: 0, padding: "20px", overflowX: "auto",
      fontSize: "13px", lineHeight: "1.7", fontFamily: "'JetBrains Mono', monospace",
      color: "#e2e8f0", whiteSpace: "pre-wrap", wordBreak: "break-word"
    }}>
      <code dangerouslySetInnerHTML={{ __html: highlighted }} />
    </pre>
  );
}

/* ─── MAIN EDITOR ─── */
export default function EditorPage() {
  const [activeFile, setActiveFile] = useState<keyof typeof GENERATED_FILES>("app");
  const [activeTab, setActiveTab] = useState<"code" | "preview" | "qa">("code");
  const [viewport, setViewport] = useState<Viewport>("desktop");
  const [copied, setCopied] = useState(false);
  const [deploying, setDeploying] = useState<string | null>(null);
  const [deployed, setDeployed] = useState<string | null>(null);
  const [activeFramework, setActiveFramework] = useState("react");
  const [isDeployModalOpen, setIsDeployModalOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);

  const currentFile = GENERATED_FILES[activeFile];

  const copyCode = async () => {
    await navigator.clipboard.writeText(currentFile.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const deploy = async (target: string) => {
    setDeploying(target);
    await new Promise(r => setTimeout(r, 3000));
    setDeploying(null);
    setDeployed(target);
  };

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column", background: "var(--surface-0)", overflow: "hidden" }}>
      {/* ── Top Bar ── */}
      <div style={{
        height: "52px", display: "flex", alignItems: "center",
        padding: "0 16px", borderBottom: "1px solid var(--border-1)",
        background: "var(--surface-1)", flexShrink: 0, gap: "12px"
      }}>
        <Link href="/upload" style={{
          display: "flex", alignItems: "center", gap: "6px",
          color: "var(--text-secondary)", textDecoration: "none", fontSize: "13px"
        }}>
          <ArrowLeft size={14} />
        </Link>

        <div style={{ width: "1px", height: "20px", background: "var(--border-2)" }} />

        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <div style={{
            width: "28px", height: "28px", borderRadius: "8px",
            background: "var(--gradient-brand)", display: "flex",
            alignItems: "center", justifyContent: "center"
          }}>
            <Zap size={14} color="white" />
          </div>
          <div>
            <div style={{ fontSize: "13px", fontWeight: 700 }}>SaaS Dashboard UI</div>
            <div style={{ fontSize: "10px", color: "var(--text-muted)" }}>98.7% accuracy · 5 components · React</div>
          </div>
        </div>

        <div style={{ marginLeft: "auto", display: "flex", gap: "8px", alignItems: "center" }}>
          {/* Framework selector */}
          <select
            value={activeFramework}
            onChange={e => setActiveFramework(e.target.value)}
            style={{
              padding: "6px 10px", background: "var(--surface-3)",
              border: "1px solid var(--border-2)", borderRadius: "7px",
              color: "var(--text-secondary)", fontSize: "12px", cursor: "pointer"
            }}
          >
            <option value="react">React</option>
            <option value="nextjs">Next.js</option>
            <option value="vue">Vue</option>
            <option value="angular">Angular</option>
            <option value="flutter">Flutter</option>
          </select>

          <button className="btn btn-secondary btn-sm" style={{ gap: "6px" }}>
            <Download size={13} /> Export ZIP
          </button>

          {/* Action buttons */}
          <button
            className="btn btn-secondary btn-sm"
            style={{ gap: "6px" }}
            onClick={() => setIsShareModalOpen(true)}
          >
            <Share2 size={13} /> Share Link
          </button>
          
          <button
            className="btn btn-primary btn-sm"
            style={{ gap: "6px" }}
            onClick={() => setIsDeployModalOpen(true)}
          >
            <Rocket size={13} /> Deploy
          </button>
        </div>
      </div>

      {/* ── Main Content ── */}
      <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
        {/* ── File Tree ── */}
        <div style={{
          width: "200px", flexShrink: 0,
          borderRight: "1px solid var(--border-1)",
          background: "var(--surface-1)", display: "flex", flexDirection: "column"
        }}>
          <div style={{ padding: "10px 12px", borderBottom: "1px solid var(--border-1)" }}>
            <span style={{ fontSize: "11px", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
              Files
            </span>
          </div>
          <div style={{ flex: 1, overflowY: "auto", padding: "8px" }}>
            {Object.entries(GENERATED_FILES).map(([key, file]) => (
              <button
                key={key}
                onClick={() => setActiveFile(key as keyof typeof GENERATED_FILES)}
                style={{
                  width: "100%", textAlign: "left", padding: "7px 10px",
                  borderRadius: "6px", border: "none", cursor: "pointer",
                  background: activeFile === key ? "rgba(99,102,241,0.12)" : "transparent",
                  color: activeFile === key ? "var(--brand-300)" : "var(--text-tertiary)",
                  fontSize: "12px", fontWeight: 500, display: "flex", alignItems: "center",
                  gap: "8px", transition: "all 0.15s", marginBottom: "2px",
                  borderLeft: activeFile === key ? "2px solid var(--brand-500)" : "2px solid transparent"
                }}
              >
                <FileCode size={13} />
                {file.name}
              </button>
            ))}
          </div>
        </div>

        {/* ── Editor + Preview ── */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          {/* Tab bar */}
          <div style={{
            display: "flex", alignItems: "center", gap: "0",
            borderBottom: "1px solid var(--border-1)",
            background: "var(--surface-2)", flexShrink: 0
          }}>
            <div className="tab-list" style={{ flex: 1, borderBottom: "none" }}>
              {([
                { id: "code", icon: Code2, label: "Code" },
                { id: "preview", icon: Eye, label: "Preview" },
                { id: "qa", icon: CheckCircle2, label: "Design QA" },
              ] as const).map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`tab-item ${activeTab === tab.id ? "active" : ""}`}
                  style={{ display: "flex", alignItems: "center", gap: "6px", border: "none", cursor: "pointer", background: "transparent", font: "inherit" }}
                >
                  <tab.icon size={13} /> {tab.label}
                </button>
              ))}
            </div>

            {/* Code actions */}
            {activeTab === "code" && (
              <div style={{ display: "flex", gap: "6px", padding: "0 12px" }}>
                <button className="btn btn-ghost btn-sm" style={{ gap: "5px", fontSize: "12px" }} onClick={copyCode}>
                  {copied ? <><Check size={12} color="#22c55e" /> Copied!</> : <><Copy size={12} /> Copy</>}
                </button>
              </div>
            )}

            {/* Viewport controls for preview */}
            {activeTab === "preview" && (
              <div style={{ display: "flex", gap: "4px", padding: "0 12px" }}>
                {(["desktop", "tablet", "mobile"] as Viewport[]).map(vp => {
                  const config = VIEWPORT_SIZES[vp];
                  const Icon = config.icon;
                  return (
                    <button
                      key={vp}
                      onClick={() => setViewport(vp)}
                      style={{
                        padding: "4px 8px", borderRadius: "6px", border: "none",
                        background: viewport === vp ? "var(--surface-4)" : "transparent",
                        color: viewport === vp ? "var(--text-primary)" : "var(--text-muted)",
                        cursor: "pointer", display: "flex", alignItems: "center", gap: "4px",
                        fontSize: "11px", transition: "all 0.15s"
                      }}
                    >
                      <Icon size={12} /> {config.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Content area */}
          <div style={{ flex: 1, overflow: "auto", position: "relative" }}>
            {activeTab === "code" && (
              <div style={{ minHeight: "100%" }}>
                {/* File header */}
                <div style={{
                  padding: "10px 20px", borderBottom: "1px solid var(--border-1)",
                  display: "flex", alignItems: "center", gap: "10px",
                  background: "var(--surface-2)", position: "sticky", top: 0, zIndex: 10
                }}>
                  <FileCode size={13} color="var(--brand-400)" />
                  <span style={{ fontSize: "12px", fontWeight: 600 }}>{currentFile.name}</span>
                  <span className="badge badge-brand" style={{ fontSize: "10px", padding: "2px 6px" }}>
                    {currentFile.lang}
                  </span>
                  <span style={{ marginLeft: "auto", fontSize: "11px", color: "var(--text-muted)" }}>
                    {currentFile.code.split("\n").length} lines
                  </span>
                </div>
                {/* Line numbers + code */}
                <div style={{ display: "flex" }}>
                  <div style={{
                    padding: "20px 12px", background: "var(--surface-1)",
                    borderRight: "1px solid var(--border-1)",
                    color: "var(--text-muted)", fontSize: "12px",
                    fontFamily: "'JetBrains Mono', monospace", lineHeight: "1.7",
                    userSelect: "none", minWidth: "40px", textAlign: "right"
                  }}>
                    {currentFile.code.split("\n").map((_, i) => (
                      <div key={i}>{i + 1}</div>
                    ))}
                  </div>
                  <div style={{ flex: 1 }}>
                    <SyntaxHighlight code={currentFile.code} />
                  </div>
                </div>
              </div>
            )}

            {activeTab === "preview" && (
              <div style={{
                display: "flex", flexDirection: "column", alignItems: "center",
                padding: "24px", minHeight: "100%",
                background: "repeating-linear-gradient(45deg, var(--surface-1) 0px, var(--surface-1) 10px, var(--surface-2) 10px, var(--surface-2) 20px)"
              }}>
                <div style={{
                  width: `${VIEWPORT_SIZES[viewport].w}%`,
                  maxWidth: "1200px",
                  background: "var(--surface-0)",
                  borderRadius: "12px",
                  border: "1px solid var(--border-3)",
                  overflow: "hidden",
                  boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
                  transition: "width 0.4s ease"
                }}>
                  {/* Browser chrome */}
                  <div style={{
                    display: "flex", alignItems: "center", gap: "6px",
                    padding: "10px 16px", background: "var(--surface-3)",
                    borderBottom: "1px solid var(--border-1)"
                  }}>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#ef4444" }} />
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#f59e0b" }} />
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e" }} />
                    <div style={{
                      flex: 1, margin: "0 12px", padding: "4px 12px",
                      background: "var(--surface-4)", borderRadius: "6px",
                      fontSize: "11px", color: "var(--text-muted)"
                    }}>
                      localhost:3000
                    </div>
                  </div>
                  {/* Preview content */}
                  <div style={{ padding: "32px", minHeight: "400px" }}>
                    {/* Simulated rendered component */}
                    <div style={{
                      padding: "12px 20px", background: "rgba(10,10,26,0.8)",
                      borderBottom: "1px solid rgba(255,255,255,0.05)",
                      display: "flex", alignItems: "center", justifyContent: "space-between",
                      marginBottom: "40px", borderRadius: "8px"
                    }}>
                      <span style={{ fontWeight: 700, fontSize: "14px" }}>⚡ AcmeCorp</span>
                      <div style={{ display: "flex", gap: "16px" }}>
                        {["Features", "Pricing", "About"].map(l => (
                          <span key={l} style={{ fontSize: "13px", color: "var(--text-muted)" }}>{l}</span>
                        ))}
                      </div>
                      <span style={{
                        padding: "6px 14px", borderRadius: "6px", fontSize: "12px",
                        fontWeight: 600, background: "linear-gradient(135deg, #6366f1, #d946ef)",
                        color: "white"
                      }}>Get Started</span>
                    </div>

                    <div style={{ textAlign: "center", padding: "20px 0 40px" }}>
                      <div style={{
                        display: "inline-block", padding: "4px 14px",
                        borderRadius: "99px", background: "rgba(99,102,241,0.15)",
                        fontSize: "12px", color: "var(--brand-300)",
                        marginBottom: "16px", border: "1px solid rgba(99,102,241,0.2)"
                      }}>
                        ✨ AI-powered features
                      </div>
                      <div style={{ fontSize: "clamp(24px, 4vw, 48px)", fontWeight: 900, letterSpacing: "-0.02em", marginBottom: "12px" }}>
                        Build products your{" "}
                        <span style={{ background: "linear-gradient(135deg, #818cf8, #e879f9)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                          users love
                        </span>
                      </div>
                      <p style={{ color: "var(--text-secondary)", fontSize: "15px", marginBottom: "24px" }}>
                        The all-in-one platform for modern product teams.
                      </p>
                      <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
                        <span style={{ padding: "10px 20px", borderRadius: "8px", background: "linear-gradient(135deg, #6366f1, #d946ef)", fontSize: "13px", fontWeight: 600, color: "white" }}>
                          Get started free →
                        </span>
                        <span style={{ padding: "10px 20px", borderRadius: "8px", border: "1px solid var(--border-3)", fontSize: "13px", color: "var(--text-secondary)" }}>
                          View demo
                        </span>
                      </div>
                    </div>

                    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "8px", marginTop: "16px" }}>
                      <span className="badge badge-success" style={{ fontSize: "12px" }}>
                        <CheckCircle2 size={11} /> 98.7% match
                      </span>
                      <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>Live Preview</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "qa" && (
              <div style={{ padding: "24px" }}>
                <div style={{ marginBottom: "20px" }}>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "6px" }}>Design QA Report</h3>
                  <p style={{ fontSize: "13px", color: "var(--text-secondary)" }}>
                    Automated accessibility, spacing, and visual consistency checks
                  </p>
                </div>

                {/* Summary */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px", marginBottom: "24px" }}>
                  {[
                    { label: "Issues", value: "2", color: "#f59e0b", bg: "rgba(245,158,11,0.1)" },
                    { label: "Passed", value: "18", color: "#22c55e", bg: "rgba(34,197,94,0.1)" },
                    { label: "Score", value: "94/100", color: "#6366f1", bg: "rgba(99,102,241,0.1)" },
                  ].map(s => (
                    <div key={s.label} style={{
                      padding: "16px", borderRadius: "10px",
                      background: s.bg, border: `1px solid ${s.color}30`,
                      textAlign: "center"
                    }}>
                      <div style={{ fontSize: "24px", fontWeight: 900, color: s.color, marginBottom: "4px" }}>{s.value}</div>
                      <div style={{ fontSize: "12px", color: "var(--text-tertiary)" }}>{s.label}</div>
                    </div>
                  ))}
                </div>

                {/* Issues list */}
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {QA_ISSUES.map((issue, i) => (
                    <div key={i} style={{
                      padding: "14px 16px", borderRadius: "10px",
                      background: "var(--surface-2)", border: "1px solid var(--border-2)",
                      display: "flex", alignItems: "flex-start", gap: "12px"
                    }}>
                      <div style={{ marginTop: "1px", flexShrink: 0 }}>
                        {issue.type === "warning" && <AlertTriangle size={15} color="#f59e0b" />}
                        {issue.type === "info" && <Sparkles size={15} color="#6366f1" />}
                        {issue.type === "success" && <CheckCircle2 size={15} color="#22c55e" />}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: "13px", fontWeight: 600, marginBottom: "2px" }}>{issue.msg}</div>
                        <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>
                          {issue.file}{issue.line ? ` · Line ${issue.line}` : ""}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* SHARE MODAL */}
      {isShareModalOpen && (
        <div style={{
          position: "fixed", inset: 0, background: "rgba(0,0,0,0.8)", backdropFilter: "blur(4px)",
          display: "flex", alignItems: "center", justifyContent: "center", zIndex: 9999
        }}>
          <div className="glass-card animate-scale-in" style={{
            width: "480px", borderRadius: "20px", overflow: "hidden", border: "1px solid var(--border-2)"
          }}>
            <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--border-1)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h2 style={{ fontSize: "16px", fontWeight: 700 }}>Share Project</h2>
              <button onClick={() => setIsShareModalOpen(false)} style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer" }}>
                <X size={16} />
              </button>
            </div>
            <div style={{ padding: "24px" }}>
              <p style={{ fontSize: "13px", color: "var(--text-secondary)", marginBottom: "16px" }}>Anyone with this link can view the code and preview.</p>
              <div style={{ display: "flex", gap: "8px" }}>
                <input className="input" value="https://design2code.ai/share/proj_abc123" readOnly style={{ flex: 1 }} />
                <button className="btn btn-primary" onClick={() => {
                  navigator.clipboard.writeText("https://design2code.ai/share/proj_abc123");
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                }}>
                  {copied ? <CheckCircle2 size={15} /> : <Copy size={15} />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* DEPLOY MODAL */}
      {isDeployModalOpen && (
        <div style={{
          position: "fixed", inset: 0, background: "rgba(0,0,0,0.8)", backdropFilter: "blur(4px)",
          display: "flex", alignItems: "center", justifyContent: "center", zIndex: 9999
        }}>
          <div className="glass-card animate-scale-in" style={{
            width: "520px", borderRadius: "20px", overflow: "hidden", border: "1px solid var(--border-2)"
          }}>
            <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--border-1)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h2 style={{ fontSize: "16px", fontWeight: 700 }}>Deploy Project</h2>
              <button onClick={() => setIsDeployModalOpen(false)} style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer" }}>
                <X size={16} />
              </button>
            </div>
            <div style={{ padding: "24px" }}>
              <div style={{ display: "grid", gap: "12px" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px", background: "var(--surface-2)", border: "1px solid var(--border-2)", borderRadius: "12px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div style={{ width: "36px", height: "36px", borderRadius: "8px", background: "white", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <span style={{ fontSize: "20px", color: "black", fontWeight: 900 }}>▲</span>
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: "14px" }}>Vercel</div>
                      <div style={{ fontSize: "12px", color: "var(--text-muted)" }}>Deploy as a Next.js app</div>
                    </div>
                  </div>
                  <button className="btn btn-primary btn-sm" onClick={() => { deploy("vercel"); setIsDeployModalOpen(false); }}>Deploy</button>
                </div>

                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px", background: "var(--surface-2)", border: "1px solid var(--border-2)", borderRadius: "12px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div style={{ width: "36px", height: "36px", borderRadius: "8px", background: "#0ea5e915", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Globe size={18} color="#0ea5e9" />
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: "14px" }}>Netlify</div>
                      <div style={{ fontSize: "12px", color: "var(--text-muted)" }}>Deploy static assets</div>
                    </div>
                  </div>
                  <button className="btn btn-secondary btn-sm" onClick={() => { deploy("netlify"); setIsDeployModalOpen(false); }}>Deploy</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
