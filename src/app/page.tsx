"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Zap, ArrowRight, Play, CheckCircle2, Sparkles, Code2,
  Upload, Eye, Cpu, Layers, Palette, Monitor, Smartphone,
  Tablet, Globe, Download, Rocket, GitBranch, Shield,
  Star, Users, TrendingUp, ChevronRight, Check, X,
  Share2, ImageIcon, PenTool, MousePointer, Layout, FileCode,
  Wand2, ScanSearch, Boxes, Gauge, Lock, Infinity,
  BarChart3, Repeat, Webhook, Terminal
} from "lucide-react";
import Navbar from "@/components/Navbar";
import AnimatedBackground from "@/components/AnimatedBackground";

/* ─── DATA ─── */

const INPUTS = [
  { icon: Share2, label: "Figma URL", desc: "Paste any Figma share link", color: "#0acf83" },
  { icon: ImageIcon, label: "Figma Export", desc: "Upload exported design files", color: "#6366f1" },
  { icon: Monitor, label: "Canva Designs", desc: "Import from Canva projects", color: "#00c4cc" },
  { icon: ScanSearch, label: "Screenshots", desc: "Website & app screenshots", color: "#f59e0b" },
  { icon: Smartphone, label: "Mobile UI", desc: "iOS & Android app screens", color: "#10b981" },
  { icon: PenTool, label: "Wireframes", desc: "Lo-fi and hi-fi wireframes", color: "#8b5cf6" },
  { icon: MousePointer, label: "Hand Sketches", desc: "Drawn mockups & concepts", color: "#ef4444" },
  { icon: Layout, label: "UI Mockups", desc: "Any design mockup format", color: "#06b6d4" },
];

const PIPELINE_STEPS = [
  {
    step: "01",
    icon: Eye,
    title: "Computer Vision Analysis",
    desc: "Multi-model AI scans every pixel — detecting containers, cards, buttons, forms, typography blocks, and icon regions with sub-pixel precision.",
    tags: ["GPT-4o Vision", "Gemini Pro", "Claude"],
    color: "#6366f1",
  },
  {
    step: "02",
    icon: Palette,
    title: "Design Token Extraction",
    desc: "Automatically extracts the complete design system: color palette, typography scale, spacing system, border radii, shadows, and grid structure.",
    tags: ["colors.ts", "typography.ts", "spacing.ts"],
    color: "#8b5cf6",
  },
  {
    step: "03",
    icon: Boxes,
    title: "Component Detection",
    desc: "Semantic understanding maps detected regions to named components — Button, Navbar, Card, Modal, Form, Hero — preserving hierarchy and nesting.",
    tags: ["AST Builder", "Component Tree", "Props Inference"],
    color: "#d946ef",
  },
  {
    step: "04",
    icon: Layers,
    title: "Design System Generation",
    desc: "Generates a production-grade design system with all tokens, theme definitions, and utility classes ready for immediate use.",
    tags: ["theme.ts", "shadows.ts", "tokens.json"],
    color: "#ec4899",
  },
  {
    step: "05",
    icon: Code2,
    title: "Code Generation",
    desc: "Produces clean, typed, accessible React + TypeScript + TailwindCSS components following clean architecture, WCAG 2.1 AA standards.",
    tags: ["TypeScript", "TailwindCSS", "Accessibility"],
    color: "#f97316",
  },
  {
    step: "06",
    icon: Gauge,
    title: "Visual Validation Engine",
    desc: "Renders the generated code, screenshots it, computes pixel-diff score. Automatically regenerates until 98%+ visual similarity is reached.",
    tags: ["98%+ Target", "Auto-Retry", "Diff Engine"],
    color: "#f59e0b",
  },
];

const FEATURES = [
  {
    icon: Wand2,
    title: "AI-Powered Pixel Perfect",
    desc: "98%+ visual accuracy guaranteed by our 6-step validation pipeline with automatic regeneration.",
    color: "#6366f1",
  },
  {
    icon: Repeat,
    title: "Multi-Framework Export",
    desc: "Generate React, Next.js, Vue, Angular, Flutter, and plain HTML/CSS from a single design.",
    color: "#8b5cf6",
  },
  {
    icon: Monitor,
    title: "Responsive by Default",
    desc: "Every generated component is fully responsive — mobile, tablet, and desktop breakpoints included.",
    color: "#d946ef",
  },
  {
    icon: Shield,
    title: "Accessibility Built-In",
    desc: "WCAG 2.1 AA compliant output with proper ARIA labels, keyboard navigation, and focus states.",
    color: "#10b981",
  },
  {
    icon: Rocket,
    title: "One-Click Deployment",
    desc: "Deploy generated code directly to Vercel or Netlify with a single click from the editor.",
    color: "#f59e0b",
  },
  {
    icon: Terminal,
    title: "Live Code Editor",
    desc: "Monaco-powered editor with instant preview, hot-reload, and multi-file project support.",
    color: "#06b6d4",
  },
  {
    icon: BarChart3,
    title: "Design QA Checker",
    desc: "Auto-detect spacing inconsistencies, typography issues, and accessibility violations.",
    color: "#ef4444",
  },
  {
    icon: Webhook,
    title: "API Access",
    desc: "Integrate Design2Code AI into your CI/CD pipeline with our REST and WebSocket APIs.",
    color: "#f97316",
  },
];

const PRICING = [
  {
    name: "Starter",
    price: 0,
    period: "forever",
    desc: "Perfect for exploring and small projects",
    features: [
      "5 generations/month",
      "Image uploads only",
      "React output",
      "Community support",
      "Export as ZIP",
    ],
    missing: ["Figma URL import", "Multi-framework", "Deployment", "API access"],
    cta: "Start Free",
    featured: false,
  },
  {
    name: "Pro",
    price: 49,
    period: "month",
    desc: "For professional designers and developers",
    badge: "Most Popular",
    features: [
      "Unlimited generations",
      "Figma URL + all inputs",
      "All 6 frameworks",
      "One-click deployment",
      "Live editor",
      "Design QA checker",
      "Priority support",
      "API access (1K calls/mo)",
    ],
    missing: [],
    cta: "Start 14-day Trial",
    featured: true,
  },
  {
    name: "Enterprise",
    price: 299,
    period: "month",
    desc: "For teams and agencies at scale",
    features: [
      "Everything in Pro",
      "Unlimited API calls",
      "Custom model fine-tuning",
      "SSO / SAML",
      "SLA 99.9% uptime",
      "Dedicated support",
      "Team analytics",
      "Custom deployment",
    ],
    missing: [],
    cta: "Contact Sales",
    featured: false,
  },
];

const STATS = [
  { value: "98.4%", label: "Visual Accuracy" },
  { value: "12s", label: "Avg. Generation Time" },
  { value: "500K+", label: "Components Generated" },
  { value: "6", label: "Output Frameworks" },
];

const TECH_STACK = [
  { name: "Next.js", logo: "▲" },
  { name: "React", logo: "⚛" },
  { name: "TypeScript", logo: "TS" },
  { name: "Tailwind", logo: "🌊" },
  { name: "OpenAI", logo: "🤖" },
  { name: "Gemini", logo: "✨" },
  { name: "Claude", logo: "🧠" },
  { name: "MongoDB", logo: "🍃" },
  { name: "AWS S3", logo: "☁️" },
  { name: "Vercel", logo: "▲" },
  { name: "Stripe", logo: "💳" },
  { name: "Clerk", logo: "🔐" },
];

const TESTIMONIALS = [
  {
    quote: "We cut our frontend sprint time by 70%. Design2Code AI produces code I'd be proud to ship without changes.",
    name: "Sarah Chen",
    role: "Senior Frontend Engineer, Stripe",
    avatar: "SC",
    stars: 5,
  },
  {
    quote: "I uploaded our Figma component library and got a complete Storybook in 3 minutes. It's genuinely magic.",
    name: "Marcus Johnson",
    role: "Design Systems Lead, Shopify",
    avatar: "MJ",
    stars: 5,
  },
  {
    quote: "The visual accuracy is unbelievable. Pixel-for-pixel match on every component we've tested.",
    name: "Priya Nair",
    role: "Head of Product, Linear",
    avatar: "PN",
    stars: 5,
  },
];

/* ─── COMPONENTS ─── */

function Counter({ target, suffix = "" }: { target: string; suffix?: string }) {
  return <span>{target}{suffix}</span>;
}

function TypewriterText() {
  const phrases = [
    "Figma designs",
    "screenshots",
    "wireframes",
    "hand-drawn sketches",
    "Canva exports",
    "UI mockups",
  ];
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const phrase = phrases[idx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && text.length < phrase.length) {
      timeout = setTimeout(() => setText(phrase.slice(0, text.length + 1)), 70);
    } else if (!deleting && text.length === phrase.length) {
      timeout = setTimeout(() => setDeleting(true), 2200);
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(text.slice(0, -1)), 40);
    } else if (deleting && text.length === 0) {
      setDeleting(false);
      setIdx((i) => (i + 1) % phrases.length);
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, idx]);

  return (
    <span className="gradient-text" style={{ display: "inline-block", minWidth: "260px" }}>
      {text}
      <span style={{ animation: "blink 1s step-end infinite", borderRight: "2px solid", marginLeft: "2px" }} />
    </span>
  );
}

function CodePreview() {
  const code = `// Button.tsx — Generated by Design2Code AI
import { cva, type VariantProps } from "class-variance-authority";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-lg font-semibold transition-all",
  {
    variants: {
      variant: {
        primary: "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg hover:shadow-indigo-500/40 hover:-translate-y-0.5",
        secondary: "border border-white/10 text-slate-300 hover:bg-white/5",
        ghost: "text-slate-400 hover:text-white hover:bg-white/5",
      },
      size: {
        sm: "h-8 px-3 text-sm",
        md: "h-10 px-4 text-sm",
        lg: "h-12 px-6 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

export function Button({ variant, size, children, ...props }) {
  return (
    <button className={buttonVariants({ variant, size })} {...props}>
      {children}
    </button>
  );
}`;

  const lines = code.split("\n");

  return (
    <div style={{
      background: "var(--surface-2)",
      border: "1px solid var(--border-2)",
      borderRadius: "var(--radius-lg)",
      overflow: "hidden",
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: "12px",
    }}>
      {/* Window chrome */}
      <div style={{
        display: "flex", alignItems: "center", gap: "6px",
        padding: "10px 16px", background: "var(--surface-3)",
        borderBottom: "1px solid var(--border-1)"
      }}>
        <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#ef4444" }} />
        <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#f59e0b" }} />
        <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#22c55e" }} />
        <span style={{ marginLeft: "8px", color: "var(--text-tertiary)", fontSize: "11px" }}>Button.tsx</span>
        <span style={{ marginLeft: "auto" }} className="badge badge-brand">AI Generated</span>
      </div>
      <div style={{ padding: "16px", overflowX: "auto" }}>
        {lines.map((line, i) => (
          <div key={i} style={{ display: "flex", lineHeight: "1.7" }}>
            <span style={{ color: "var(--text-muted)", width: "28px", flexShrink: 0, userSelect: "none" }}>
              {i + 1}
            </span>
            <span style={{ color: "#e2e8f0" }} dangerouslySetInnerHTML={{
              __html: line
                .replace(/(".*?")/g, '<span style="color:#86efac">$1</span>')
                .replace(/\b(import|export|from|const|function|return|type)\b/g, '<span style="color:#818cf8">$1</span>')
                .replace(/\/\/.*/g, '<span style="color:#475569;font-style:italic">$&</span>')
                .replace(/\b(string|boolean|number|void)\b/g, '<span style="color:#93c5fd">$&</span>')
            }} />
          </div>
        ))}
      </div>
    </div>
  );
}

function DiffPreview() {
  return (
    <div style={{
      background: "var(--surface-2)",
      border: "1px solid var(--border-2)",
      borderRadius: "var(--radius-lg)",
      overflow: "hidden",
      fontSize: "13px",
    }}>
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "10px 16px", background: "var(--surface-3)",
        borderBottom: "1px solid var(--border-1)"
      }}>
        <span style={{ color: "var(--text-secondary)", fontSize: "12px", fontWeight: 600 }}>Visual Diff Report</span>
        <span className="badge badge-success">98.7% Match</span>
      </div>
      <div style={{ padding: "16px", display: "flex", gap: "12px" }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: "11px", color: "var(--text-tertiary)", marginBottom: "8px", textTransform: "uppercase", letterSpacing: "0.05em" }}>Original</div>
          <div style={{
            background: "var(--surface-3)", borderRadius: "8px",
            height: "100px", border: "1px solid var(--border-2)",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "var(--text-muted)", fontSize: "12px"
          }}>📐 Design</div>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: "11px", color: "var(--text-tertiary)", marginBottom: "8px", textTransform: "uppercase", letterSpacing: "0.05em" }}>Generated</div>
          <div style={{
            background: "var(--surface-3)", borderRadius: "8px",
            height: "100px", border: "1px solid rgba(99,102,241,0.3)",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "var(--text-muted)", fontSize: "12px"
          }}>⚡ Code</div>
        </div>
      </div>
      <div style={{ padding: "0 16px 16px", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px" }}>
        {[["Layout", "99.1%", "#22c55e"], ["Colors", "98.4%", "#22c55e"], ["Spacing", "97.9%", "#f59e0b"]].map(([label, val, color]) => (
          <div key={label} style={{
            background: "var(--surface-3)", borderRadius: "6px",
            padding: "8px 10px", textAlign: "center"
          }}>
            <div style={{ fontSize: "11px", color: "var(--text-tertiary)", marginBottom: "2px" }}>{label}</div>
            <div style={{ fontSize: "14px", fontWeight: 700, color }}>{val}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── MAIN PAGE ─── */
export default function LandingPage() {
  const [activePipeline, setActivePipeline] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActivePipeline(p => (p + 1) % PIPELINE_STEPS.length), 2800);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{ position: "relative", minHeight: "100vh", background: "var(--surface-0)" }}>
      <AnimatedBackground />
      <Navbar />

      {/* ═══ HERO ═══ */}
      <section style={{
        position: "relative", zIndex: 1,
        paddingTop: "140px", paddingBottom: "80px",
        textAlign: "center", overflow: "hidden"
      }}>
        {/* Background orbs */}
        <div className="hero-orb" style={{
          width: "600px", height: "600px",
          background: "radial-gradient(circle, rgba(99,102,241,0.18) 0%, transparent 70%)",
          top: "-100px", left: "50%", transform: "translateX(-50%)"
        }} />
        <div className="hero-orb" style={{
          width: "400px", height: "400px",
          background: "radial-gradient(circle, rgba(217,70,239,0.12) 0%, transparent 70%)",
          top: "100px", right: "10%"
        }} />

        <div className="container" style={{ position: "relative" }}>
          {/* Badge */}
          <div style={{ display: "flex", justifyContent: "center", marginBottom: "24px" }} className="animate-fade-in">
            <span className="badge badge-brand" style={{ fontSize: "13px", padding: "6px 16px" }}>
              <Sparkles size={12} />
              Powered by GPT-4o Vision + Gemini + Claude
            </span>
          </div>

          {/* Headline */}
          <h1 style={{
            fontSize: "clamp(40px, 6vw, 80px)",
            fontWeight: 900,
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            marginBottom: "24px",
            color: "var(--text-primary)"
          }} className="animate-fade-in delay-100">
            Convert any design into<br />
            <TypewriterText /><br />
            <span className="gradient-text">production code</span>
          </h1>

          {/* Subheadline */}
          <p style={{
            fontSize: "clamp(16px, 2vw, 20px)",
            color: "var(--text-secondary)",
            maxWidth: "640px", margin: "0 auto 40px",
            lineHeight: 1.7
          }} className="animate-fade-in delay-200">
            Upload a Figma file, screenshot, or hand-drawn sketch. Get back pixel-perfect
            React, Next.js, or Vue code with a <strong style={{ color: "white" }}>98.4% visual accuracy</strong> guarantee.
          </p>

          {/* CTAs */}
          <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }} className="animate-fade-in delay-300">
            <Link href="/upload" className="btn btn-primary btn-xl animate-pulse-glow" style={{ gap: "10px" }}>
              <Zap size={20} />
              Start Converting Free
              <ArrowRight size={18} />
            </Link>
            <Link href="#demo" className="btn btn-secondary btn-xl">
              <Play size={18} />
              Watch 2-min Demo
            </Link>
          </div>

          {/* Trust signals */}
          <div style={{
            display: "flex", alignItems: "center", justifyContent: "center",
            gap: "24px", marginTop: "40px", flexWrap: "wrap"
          }} className="animate-fade-in delay-400">
            {[
              "✓ No credit card required",
              "✓ 5 free generations/month",
              "✓ Cancel anytime",
            ].map(t => (
              <span key={t} style={{ fontSize: "13px", color: "var(--text-tertiary)" }}>{t}</span>
            ))}
          </div>

          {/* Stats */}
          <div style={{
            display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
            gap: "1px", background: "var(--border-1)",
            maxWidth: "720px", margin: "64px auto 0",
            borderRadius: "var(--radius-lg)", overflow: "hidden",
            border: "1px solid var(--border-2)"
          }} className="animate-scale-in delay-500">
            {STATS.map((stat) => (
              <div key={stat.label} style={{
                background: "var(--surface-2)",
                padding: "24px 16px", textAlign: "center"
              }}>
                <div style={{
                  fontSize: "clamp(22px, 3vw, 32px)", fontWeight: 900,
                  background: "var(--gradient-brand)", WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent"
                }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: "12px", color: "var(--text-tertiary)", marginTop: "4px" }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ SUPPORTED INPUTS ═══ */}
      <section id="features" style={{ position: "relative", zIndex: 1, padding: "80px 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <span className="section-label">Supported Inputs</span>
            <h2 style={{
              fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800,
              marginTop: "20px", marginBottom: "16px", letterSpacing: "-0.02em"
            }}>
              Works with <span className="gradient-text">any design format</span>
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "17px", maxWidth: "520px", margin: "0 auto" }}>
              From professional Figma files to hand-drawn sketches on paper — if you can design it, we can code it.
            </p>
          </div>

          <div className="grid-4" style={{ gap: "16px" }}>
            {INPUTS.map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="glass-card card-interactive"
                  style={{
                    padding: "24px", borderRadius: "var(--radius-lg)",
                    cursor: "pointer", animationDelay: `${i * 0.05}s`
                  }}
                >
                  <div style={{
                    width: "48px", height: "48px", borderRadius: "12px",
                    background: `${item.color}18`,
                    border: `1px solid ${item.color}30`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    marginBottom: "16px"
                  }}>
                    <Icon size={22} color={item.color} />
                  </div>
                  <div style={{ fontWeight: 700, fontSize: "15px", marginBottom: "6px" }}>{item.label}</div>
                  <div style={{ fontSize: "13px", color: "var(--text-tertiary)", lineHeight: 1.5 }}>{item.desc}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══ AI PIPELINE ═══ */}
      <section id="pipeline" style={{ position: "relative", zIndex: 1, padding: "80px 0", background: "rgba(10,10,26,0.5)" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <span className="section-label">AI Pipeline</span>
            <h2 style={{
              fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800,
              marginTop: "20px", marginBottom: "16px", letterSpacing: "-0.02em"
            }}>
              6-step <span className="gradient-text">Pixel Perfect Engine</span>
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "17px", maxWidth: "520px", margin: "0 auto" }}>
              Our proprietary pipeline combines computer vision, LLMs, and visual diff to guarantee near-perfect output.
            </p>
          </div>

          <div style={{ display: "flex", gap: "32px", alignItems: "flex-start" }}>
            {/* Steps list */}
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "8px" }}>
              {PIPELINE_STEPS.map((step, i) => {
                const Icon = step.icon;
                const isActive = activePipeline === i;
                return (
                  <button
                    key={step.step}
                    onClick={() => setActivePipeline(i)}
                    style={{
                      width: "100%", textAlign: "left", padding: "16px 20px",
                      borderRadius: "var(--radius-lg)", cursor: "pointer",
                      border: isActive ? `1px solid ${step.color}40` : "1px solid var(--border-1)",
                      background: isActive ? `${step.color}10` : "transparent",
                      transition: "all 0.3s ease",
                      display: "flex", alignItems: "center", gap: "14px"
                    }}
                  >
                    <div style={{
                      width: "36px", height: "36px", borderRadius: "10px",
                      background: isActive ? step.color : "var(--surface-4)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      transition: "all 0.3s ease", flexShrink: 0
                    }}>
                      <Icon size={16} color="white" />
                    </div>
                    <div>
                      <div style={{ fontSize: "11px", color: "var(--text-muted)", fontWeight: 600, letterSpacing: "0.05em", marginBottom: "2px" }}>
                        STEP {step.step}
                      </div>
                      <div style={{ fontSize: "14px", fontWeight: 600, color: isActive ? "var(--text-primary)" : "var(--text-secondary)" }}>
                        {step.title}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Detail panel */}
            <div className="glass-card" style={{
              padding: "32px", borderRadius: "var(--radius-xl)",
              flex: 1.5, background: "rgba(255,255,255,0.03)",
              border: "1px solid var(--border-2)", backdropFilter: "blur(20px)"
            }}>
              {(() => {
                const step = PIPELINE_STEPS[activePipeline];
                const Icon = step.icon;
                return (
                  <div key={activePipeline} className="animate-fade-in">
                    <div style={{
                      width: "64px", height: "64px", borderRadius: "16px",
                      background: `${step.color}20`, border: `1px solid ${step.color}40`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      marginBottom: "20px"
                    }}>
                      <Icon size={28} color={step.color} />
                    </div>
                    <div style={{ fontSize: "12px", color: step.color, fontWeight: 700, letterSpacing: "0.08em", marginBottom: "8px" }}>
                      STEP {step.step}
                    </div>
                    <h3 style={{ fontSize: "22px", fontWeight: 800, marginBottom: "14px" }}>{step.title}</h3>
                    <p style={{ color: "var(--text-secondary)", lineHeight: 1.75, marginBottom: "20px" }}>{step.desc}</p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                      {step.tags.map(tag => (
                        <span key={tag} className="badge badge-brand" style={{ borderColor: `${step.color}40`, color: step.color, background: `${step.color}15` }}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ CODE PREVIEW ═══ */}
      <section id="demo" style={{ position: "relative", zIndex: 1, padding: "80px 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <span className="section-label">Live Preview</span>
            <h2 style={{
              fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800,
              marginTop: "20px", marginBottom: "16px", letterSpacing: "-0.02em"
            }}>
              Ship code you&apos;d <span className="gradient-text">write yourself</span>
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
            <CodePreview />
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              <DiffPreview />
              <div className="glass-card" style={{
                padding: "24px", borderRadius: "var(--radius-lg)",
                background: "rgba(255,255,255,0.03)", border: "1px solid var(--border-2)"
              }}>
                <div style={{ fontSize: "14px", fontWeight: 700, marginBottom: "16px" }}>Export Formats</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px" }}>
                  {[
                    { icon: "⚛️", name: "React" },
                    { icon: "▲", name: "Next.js" },
                    { icon: "🌐", name: "HTML/CSS" },
                    { icon: "🔺", name: "Vue" },
                    { icon: "🅰️", name: "Angular" },
                    { icon: "💙", name: "Flutter" },
                  ].map(f => (
                    <div key={f.name} style={{
                      background: "var(--surface-3)", borderRadius: "8px",
                      padding: "10px", textAlign: "center",
                      border: "1px solid var(--border-1)",
                      fontSize: "13px", cursor: "pointer",
                      transition: "all 0.2s ease"
                    }}>
                      <div style={{ fontSize: "20px", marginBottom: "4px" }}>{f.icon}</div>
                      <div style={{ color: "var(--text-secondary)", fontSize: "11px" }}>{f.name}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FEATURES GRID ═══ */}
      <section style={{ position: "relative", zIndex: 1, padding: "80px 0", background: "rgba(10,10,26,0.5)" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <span className="section-label">Features</span>
            <h2 style={{
              fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800,
              marginTop: "20px", letterSpacing: "-0.02em"
            }}>
              Everything you need to <span className="gradient-text">ship faster</span>
            </h2>
          </div>
          <div className="grid-4" style={{ gap: "16px" }}>
            {FEATURES.map((f, i) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="glass-card card-interactive" style={{
                  padding: "24px", borderRadius: "var(--radius-lg)"
                }}>
                  <div style={{
                    width: "44px", height: "44px", borderRadius: "11px",
                    background: `${f.color}18`, border: `1px solid ${f.color}30`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    marginBottom: "14px"
                  }}>
                    <Icon size={20} color={f.color} />
                  </div>
                  <div style={{ fontWeight: 700, fontSize: "15px", marginBottom: "8px" }}>{f.title}</div>
                  <div style={{ fontSize: "13px", color: "var(--text-tertiary)", lineHeight: 1.6 }}>{f.desc}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══ PRICING ═══ */}
      <section id="pricing" style={{ position: "relative", zIndex: 1, padding: "80px 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <span className="section-label">Pricing</span>
            <h2 style={{
              fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800,
              marginTop: "20px", marginBottom: "16px", letterSpacing: "-0.02em"
            }}>
              Simple, <span className="gradient-text">transparent pricing</span>
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "17px" }}>
              Start free. Scale as you grow. No hidden fees.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px", alignItems: "start" }}>
            {PRICING.map((plan) => (
              <div key={plan.name} className={`pricing-card ${plan.featured ? "featured" : ""}`}>
                {plan.badge && (
                  <div style={{ marginBottom: "16px" }}>
                    <span className="badge badge-brand">{plan.badge}</span>
                  </div>
                )}
                <h3 style={{ fontSize: "20px", fontWeight: 800, marginBottom: "8px" }}>{plan.name}</h3>
                <p style={{ fontSize: "13px", color: "var(--text-tertiary)", marginBottom: "20px" }}>{plan.desc}</p>
                <div style={{ marginBottom: "24px" }}>
                  <span style={{ fontSize: "42px", fontWeight: 900, letterSpacing: "-0.02em" }}>
                    ${plan.price}
                  </span>
                  <span style={{ color: "var(--text-tertiary)", marginLeft: "6px" }}>/{plan.period}</span>
                </div>
                <Link
                  href="/dashboard"
                  className={`btn ${plan.featured ? "btn-primary" : "btn-secondary"}`}
                  style={{ width: "100%", justifyContent: "center", marginBottom: "24px" }}
                >
                  {plan.cta}
                </Link>
                <div style={{ borderTop: "1px solid var(--border-1)", paddingTop: "20px" }}>
                  {plan.features.map(f => (
                    <div key={f} style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }}>
                      <CheckCircle2 size={14} color="#22c55e" />
                      <span style={{ fontSize: "13px", color: "var(--text-secondary)" }}>{f}</span>
                    </div>
                  ))}
                  {plan.missing.map(f => (
                    <div key={f} style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px", opacity: 0.4 }}>
                      <X size={14} color="var(--text-muted)" />
                      <span style={{ fontSize: "13px", color: "var(--text-muted)", textDecoration: "line-through" }}>{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ TESTIMONIALS ═══ */}
      <section id="showcase" style={{ position: "relative", zIndex: 1, padding: "80px 0", background: "rgba(10,10,26,0.5)" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <span className="section-label">Testimonials</span>
            <h2 style={{
              fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800,
              marginTop: "20px", letterSpacing: "-0.02em"
            }}>
              Loved by <span className="gradient-text">10,000+ engineers</span>
            </h2>
          </div>
          <div className="grid-3" style={{ gap: "20px" }}>
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="glass-card" style={{ padding: "28px", borderRadius: "var(--radius-xl)" }}>
                <div style={{ display: "flex", gap: "4px", marginBottom: "16px" }}>
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <Star key={i} size={14} color="#f59e0b" fill="#f59e0b" />
                  ))}
                </div>
                <p style={{ color: "var(--text-secondary)", fontSize: "15px", lineHeight: 1.7, marginBottom: "20px" }}>
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div style={{
                    width: "40px", height: "40px", borderRadius: "50%",
                    background: "var(--gradient-brand)", display: "flex",
                    alignItems: "center", justifyContent: "center",
                    fontSize: "13px", fontWeight: 700, color: "white"
                  }}>
                    {t.avatar}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: "14px" }}>{t.name}</div>
                    <div style={{ fontSize: "12px", color: "var(--text-tertiary)" }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ TECH STACK ═══ */}
      <section style={{ position: "relative", zIndex: 1, padding: "60px 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "36px" }}>
            <p style={{ color: "var(--text-tertiary)", fontSize: "13px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" }}>
              Built on world-class infrastructure
            </p>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "center" }}>
            {TECH_STACK.map(tech => (
              <div key={tech.name} style={{
                display: "flex", alignItems: "center", gap: "8px",
                padding: "10px 18px", background: "var(--surface-2)",
                border: "1px solid var(--border-2)", borderRadius: "var(--radius-full)",
                fontSize: "13px", fontWeight: 600, color: "var(--text-secondary)",
                transition: "all 0.2s ease", cursor: "default"
              }}>
                <span style={{ fontSize: "16px" }}>{tech.logo}</span>
                {tech.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CTA ═══ */}
      <section style={{ position: "relative", zIndex: 1, padding: "80px 0" }}>
        <div className="container">
          <div style={{
            textAlign: "center", padding: "64px 40px",
            borderRadius: "var(--radius-2xl)",
            background: "linear-gradient(135deg, rgba(99,102,241,0.12) 0%, rgba(217,70,239,0.08) 50%, rgba(245,158,11,0.06) 100%)",
            border: "1px solid rgba(99,102,241,0.25)",
            position: "relative", overflow: "hidden"
          }}>
            <div style={{
              position: "absolute", inset: 0,
              background: "radial-gradient(ellipse at center, rgba(99,102,241,0.15) 0%, transparent 70%)",
              pointerEvents: "none"
            }} />
            <span className="section-label" style={{ marginBottom: "24px", display: "inline-flex" }}>Get Started Today</span>
            <h2 style={{
              fontSize: "clamp(28px, 5vw, 56px)", fontWeight: 900,
              letterSpacing: "-0.03em", marginBottom: "20px"
            }}>
              Ready to <span className="gradient-text">10x your frontend</span> velocity?
            </h2>
            <p style={{
              color: "var(--text-secondary)", fontSize: "18px",
              maxWidth: "520px", margin: "0 auto 36px", lineHeight: 1.7
            }}>
              Join 10,000+ engineers who ship pixel-perfect UI 10x faster with Design2Code AI.
            </p>
            <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/upload" className="btn btn-primary btn-xl animate-pulse-glow">
                <Zap size={20} /> Start Converting Free <ArrowRight size={18} />
              </Link>
              <Link href="#pricing" className="btn btn-secondary btn-xl">View Pricing</Link>
            </div>
            <p style={{ color: "var(--text-muted)", fontSize: "13px", marginTop: "20px" }}>
              No credit card · 5 free generations · Cancel anytime
            </p>
          </div>
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer style={{
        position: "relative", zIndex: 1,
        borderTop: "1px solid var(--border-1)",
        padding: "48px 0 32px"
      }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: "40px", marginBottom: "40px" }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
                <div style={{
                  width: "32px", height: "32px", borderRadius: "9px",
                  background: "var(--gradient-brand)", display: "flex",
                  alignItems: "center", justifyContent: "center"
                }}>
                  <Zap size={16} color="white" />
                </div>
                <span style={{ fontWeight: 700, fontSize: "16px" }}>Design2Code AI</span>
              </div>
              <p style={{ color: "var(--text-tertiary)", fontSize: "13px", lineHeight: 1.7, maxWidth: "260px" }}>
                The fastest way to convert any design into production-ready frontend code with AI.
              </p>
            </div>
            {[
              { title: "Product", links: ["Features", "Pricing", "Changelog", "Roadmap"] },
              { title: "Company", links: ["About", "Blog", "Careers", "Contact"] },
              { title: "Legal", links: ["Privacy", "Terms", "Security", "Cookies"] },
            ].map(col => (
              <div key={col.title}>
                <div style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em", color: "var(--text-tertiary)", textTransform: "uppercase", marginBottom: "16px" }}>
                  {col.title}
                </div>
                {col.links.map(link => (
                  <Link key={link} href="#" style={{
                    display: "block", fontSize: "13px", color: "var(--text-tertiary)",
                    textDecoration: "none", marginBottom: "10px",
                    transition: "color 0.2s"
                  }}>
                    {link}
                  </Link>
                ))}
              </div>
            ))}
          </div>
          <div style={{ borderTop: "1px solid var(--border-1)", paddingTop: "24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "13px", color: "var(--text-muted)" }}>
              © 2025 Design2Code AI. All rights reserved.
            </span>
            <span style={{ fontSize: "13px", color: "var(--text-muted)" }}>
              Made with ❤️ for developers worldwide
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
