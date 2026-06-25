"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Zap, Check, X, ChevronDown, ChevronUp, Sparkles,
  Shield, Rocket, Users, Code2, Globe, BarChart3,
  Lock, Infinity, Webhook, Crown, Star, ArrowRight,
  Cpu, Package, GitBranch, Terminal
} from "lucide-react";
import Navbar from "@/components/Navbar";

/* ─── DATA ─── */
const PLANS = [
  {
    id: "starter",
    name: "Starter",
    badge: null,
    price: { monthly: 0, yearly: 0 },
    desc: "Perfect for exploring and indie projects",
    cta: "Start Free",
    ctaHref: "/upload",
    featured: false,
    color: "#6366f1",
    features: {
      generations: "5 / month",
      frameworks: "React only",
      inputs: "Image uploads",
      editor: "Read-only viewer",
      deployment: false,
      apiAccess: false,
      components: "10 saved",
      support: "Community",
      sso: false,
      teamMembers: "1",
      customModels: false,
      analytics: "Basic",
      sla: false,
    },
  },
  {
    id: "pro",
    name: "Pro",
    badge: "Most Popular",
    price: { monthly: 49, yearly: 39 },
    desc: "For professional designers & developers",
    cta: "Start 14-Day Trial",
    ctaHref: "/upload",
    featured: true,
    color: "#d946ef",
    features: {
      generations: "Unlimited",
      frameworks: "All 6 frameworks",
      inputs: "All sources (Figma, screenshots, sketches…)",
      editor: "Live Monaco editor",
      deployment: true,
      apiAccess: "1,000 calls / month",
      components: "Unlimited",
      support: "Priority email",
      sso: false,
      teamMembers: "3",
      customModels: false,
      analytics: "Full analytics",
      sla: false,
    },
  },
  {
    id: "enterprise",
    name: "Enterprise",
    badge: null,
    price: { monthly: 299, yearly: 249 },
    desc: "For teams and agencies at scale",
    cta: "Contact Sales",
    ctaHref: "mailto:sales@design2code.ai",
    featured: false,
    color: "#f59e0b",
    features: {
      generations: "Unlimited",
      frameworks: "All 6 + custom",
      inputs: "All sources + API",
      editor: "Live Monaco editor",
      deployment: true,
      apiAccess: "Unlimited",
      components: "Unlimited + shared library",
      support: "Dedicated Slack",
      sso: true,
      teamMembers: "Unlimited",
      customModels: true,
      analytics: "Team analytics + exports",
      sla: "99.9% uptime SLA",
    },
  },
];

const FEATURE_ROWS = [
  { key: "generations", label: "Generations", icon: Zap },
  { key: "frameworks", label: "Output Frameworks", icon: Code2 },
  { key: "inputs", label: "Input Sources", icon: Package },
  { key: "editor", label: "Code Editor", icon: Terminal },
  { key: "deployment", label: "One-Click Deploy", icon: Rocket },
  { key: "apiAccess", label: "API Access", icon: Webhook },
  { key: "components", label: "Component Library", icon: GitBranch },
  { key: "teamMembers", label: "Team Members", icon: Users },
  { key: "analytics", label: "Analytics", icon: BarChart3 },
  { key: "customModels", label: "Custom AI Models", icon: Cpu },
  { key: "sso", label: "SSO / SAML", icon: Shield },
  { key: "sla", label: "SLA", icon: Globe },
  { key: "support", label: "Support", icon: Lock },
];

const FAQS = [
  {
    q: "Is there a free trial for Pro?",
    a: "Yes — the Pro plan comes with a 14-day free trial with no credit card required. You get access to all Pro features immediately and can cancel anytime before the trial ends.",
  },
  {
    q: "How does the generation limit work?",
    a: "Each time you upload a design and run the AI pipeline, it counts as one generation. Editing, exporting, or re-downloading the same generation doesn't count against your limit.",
  },
  {
    q: "Can I switch plans at any time?",
    a: "Absolutely. You can upgrade, downgrade, or cancel your subscription at any time. When upgrading, you'll get immediate access to new features. When downgrading, you'll keep your current plan until the end of the billing period.",
  },
  {
    q: "What happens to my projects if I downgrade?",
    a: "All your generated code and project data is preserved. You won't be able to generate new ones beyond the free tier limit, but you can always view, download, or export your existing projects.",
  },
  {
    q: "Do you offer discounts for students or open source?",
    a: "Yes! We offer 50% off for verified students and free access for qualifying open source projects. Contact us at hello@design2code.ai with your details.",
  },
  {
    q: "What frameworks are supported?",
    a: "React, Next.js, Vue 3, Angular 17+, Flutter (Dart), and plain HTML/CSS. We're adding Svelte and Solid.js — join our Discord to vote on what comes next.",
  },
  {
    q: "Is my design data secure?",
    a: "All uploaded designs are encrypted at rest (AES-256) and in transit (TLS 1.3). We process designs in isolated sandboxes and purge uploaded files after 30 days unless you enable persistent storage.",
  },
  {
    q: "Can I use the API in CI/CD?",
    a: "Yes. Pro users get API access for integrating Design2Code into GitHub Actions, Figma plugins, or custom tooling. Enterprise users get unlimited API calls and webhook support.",
  },
];

const SOCIAL_PROOF = [
  { metric: "500K+", label: "Components Generated" },
  { metric: "98.4%", label: "Avg. Visual Accuracy" },
  { metric: "12s", label: "Avg. Generation Time" },
  { metric: "4,200+", label: "Teams Using Design2Code" },
];

/* ─── COMPONENTS ─── */
function FeatureCell({ value }: { value: boolean | string }) {
  if (typeof value === "boolean") {
    return value
      ? <div style={{ display: "flex", justifyContent: "center" }}><div style={{ width: "20px", height: "20px", borderRadius: "50%", background: "rgba(16,185,129,0.15)", border: "1px solid rgba(16,185,129,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}><Check size={11} color="#10b981" strokeWidth={3} /></div></div>
      : <div style={{ display: "flex", justifyContent: "center" }}><X size={14} color="var(--text-muted)" /></div>;
  }
  return <span style={{ fontSize: "12px", color: "var(--text-secondary)", textAlign: "center", display: "block" }}>{value}</span>;
}

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      style={{
        borderRadius: "12px",
        border: "1px solid var(--border-2)",
        background: "var(--surface-1)",
        overflow: "hidden",
        transition: "border-color 0.2s",
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: "100%", display: "flex", alignItems: "center",
          justifyContent: "space-between", padding: "18px 20px",
          background: "none", border: "none", cursor: "pointer",
          color: "var(--text-primary)", textAlign: "left", gap: "12px",
        }}
      >
        <span style={{ fontSize: "15px", fontWeight: 600 }}>{q}</span>
        {open ? <ChevronUp size={16} color="var(--text-tertiary)" /> : <ChevronDown size={16} color="var(--text-tertiary)" />}
      </button>
      {open && (
        <div style={{ padding: "0 20px 18px", fontSize: "14px", color: "var(--text-secondary)", lineHeight: 1.7 }}>
          {a}
        </div>
      )}
    </div>
  );
}

export default function PricingPage() {
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");
  const [showTable, setShowTable] = useState(false);

  return (
    <div style={{ minHeight: "100vh", background: "var(--surface-0)", color: "var(--text-primary)" }}>
      <Navbar />

      {/* HERO */}
      <section style={{ paddingTop: "120px", paddingBottom: "64px", textAlign: "center" }}>
        <div style={{ maxWidth: "700px", margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "6px 14px", borderRadius: "999px", background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.2)", marginBottom: "24px" }}>
            <Sparkles size={13} color="#818cf8" />
            <span style={{ fontSize: "12px", fontWeight: 600, color: "#818cf8" }}>Simple, transparent pricing</span>
          </div>
          <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 800, lineHeight: 1.1, marginBottom: "20px" }}>
            Start free.{" "}
            <span style={{ background: "var(--gradient-brand)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Scale as you grow.
            </span>
          </h1>
          <p style={{ fontSize: "18px", color: "var(--text-secondary)", lineHeight: 1.6, marginBottom: "36px" }}>
            From solo designers to enterprise teams — every plan includes pixel-perfect AI code generation.
          </p>

          {/* Billing toggle */}
          <div style={{ display: "inline-flex", alignItems: "center", background: "var(--surface-2)", borderRadius: "10px", padding: "4px", border: "1px solid var(--border-2)", gap: "2px" }}>
            {(["monthly", "yearly"] as const).map(b => (
              <button
                key={b}
                onClick={() => setBilling(b)}
                style={{
                  padding: "8px 20px", borderRadius: "7px", border: "none",
                  cursor: "pointer", fontSize: "13px", fontWeight: 600,
                  transition: "all 0.2s",
                  background: billing === b ? "var(--surface-4)" : "transparent",
                  color: billing === b ? "var(--text-primary)" : "var(--text-tertiary)",
                  display: "flex", alignItems: "center", gap: "6px",
                }}
              >
                {b === "monthly" ? "Monthly" : (
                  <>Yearly <span style={{ fontSize: "10px", background: "rgba(16,185,129,0.15)", color: "#10b981", padding: "2px 6px", borderRadius: "999px", fontWeight: 700 }}>−20%</span></>
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* PLANS */}
      <section style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 24px 80px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px", alignItems: "start" }}>
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              style={{
                borderRadius: "20px",
                border: plan.featured ? "1px solid rgba(217,70,239,0.4)" : "1px solid var(--border-2)",
                background: plan.featured ? "linear-gradient(135deg, rgba(99,102,241,0.08) 0%, rgba(217,70,239,0.08) 100%)" : "var(--surface-1)",
                padding: "28px",
                position: "relative",
                boxShadow: plan.featured ? "0 0 60px rgba(217,70,239,0.12)" : "none",
                transform: plan.featured ? "scale(1.02)" : "scale(1)",
              }}
            >
              {plan.badge && (
                <div style={{
                  position: "absolute", top: "-12px", left: "50%", transform: "translateX(-50%)",
                  background: "var(--gradient-brand)", borderRadius: "999px",
                  padding: "4px 14px", fontSize: "11px", fontWeight: 700, color: "white",
                  whiteSpace: "nowrap",
                }}>
                  <Star size={10} style={{ display: "inline", marginRight: "4px" }} />{plan.badge}
                </div>
              )}

              <div style={{ marginBottom: "20px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                  <div style={{ width: "28px", height: "28px", borderRadius: "8px", background: `${plan.color}20`, border: `1px solid ${plan.color}40`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Zap size={13} color={plan.color} />
                  </div>
                  <span style={{ fontSize: "16px", fontWeight: 700 }}>{plan.name}</span>
                </div>
                <p style={{ fontSize: "13px", color: "var(--text-tertiary)", marginBottom: "16px" }}>{plan.desc}</p>
                <div style={{ display: "flex", alignItems: "baseline", gap: "4px" }}>
                  <span style={{ fontSize: "14px", color: "var(--text-tertiary)" }}>$</span>
                  <span style={{ fontSize: "44px", fontWeight: 800, lineHeight: 1 }}>
                    {billing === "monthly" ? plan.price.monthly : plan.price.yearly}
                  </span>
                  {plan.price.monthly > 0 && (
                    <span style={{ fontSize: "14px", color: "var(--text-tertiary)" }}>/ mo</span>
                  )}
                </div>
                {plan.price.monthly > 0 && billing === "yearly" && (
                  <p style={{ fontSize: "11px", color: "#10b981", marginTop: "4px" }}>
                    Save ${(plan.price.monthly - plan.price.yearly) * 12}/yr
                  </p>
                )}
              </div>

              <Link
                href={plan.ctaHref}
                style={{
                  display: "flex", alignItems: "center", justifyContent: "center",
                  gap: "6px", width: "100%", padding: "11px 0",
                  borderRadius: "10px", fontWeight: 600, fontSize: "14px",
                  textDecoration: "none", transition: "all 0.2s", marginBottom: "24px",
                  background: plan.featured ? "var(--gradient-brand)" : "var(--surface-3)",
                  color: plan.featured ? "white" : "var(--text-primary)",
                  border: plan.featured ? "none" : "1px solid var(--border-2)",
                }}
              >
                {plan.cta} <ArrowRight size={14} />
              </Link>

              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {Object.entries(plan.features).slice(0, 8).map(([key, val]) => {
                  const row = FEATURE_ROWS.find(r => r.key === key);
                  if (!row) return null;
                  const Icon = row.icon;
                  return (
                    <div key={key} style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                      {typeof val === "boolean" ? (
                        val
                          ? <Check size={15} color="#10b981" strokeWidth={2.5} style={{ flexShrink: 0, marginTop: "1px" }} />
                          : <X size={15} color="var(--text-muted)" style={{ flexShrink: 0, marginTop: "1px" }} />
                      ) : (
                        <Check size={15} color="#10b981" strokeWidth={2.5} style={{ flexShrink: 0, marginTop: "1px" }} />
                      )}
                      <span style={{ fontSize: "13px", color: typeof val === "boolean" && !val ? "var(--text-muted)" : "var(--text-secondary)" }}>
                        <span style={{ color: "var(--text-tertiary)", fontSize: "12px" }}>{row.label}: </span>
                        {typeof val === "boolean" ? (val ? "Included" : "Not included") : val}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Full comparison toggle */}
        <div style={{ textAlign: "center", marginTop: "40px" }}>
          <button
            onClick={() => setShowTable(!showTable)}
            style={{
              background: "var(--surface-2)", border: "1px solid var(--border-2)",
              color: "var(--text-secondary)", padding: "10px 24px", borderRadius: "8px",
              cursor: "pointer", fontSize: "13px", fontWeight: 500,
              display: "inline-flex", alignItems: "center", gap: "6px",
            }}
          >
            {showTable ? "Hide" : "Show"} full feature comparison
            {showTable ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
        </div>

        {/* Comparison Table */}
        {showTable && (
          <div style={{ marginTop: "32px", borderRadius: "16px", border: "1px solid var(--border-2)", overflow: "hidden" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "var(--surface-2)" }}>
                  <th style={{ padding: "16px 20px", textAlign: "left", fontSize: "13px", color: "var(--text-tertiary)", fontWeight: 600 }}>Feature</th>
                  {PLANS.map(p => (
                    <th key={p.id} style={{ padding: "16px 20px", textAlign: "center", fontSize: "13px", color: p.featured ? "#d946ef" : "var(--text-secondary)", fontWeight: 700 }}>{p.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {FEATURE_ROWS.map((row, i) => {
                  const Icon = row.icon;
                  return (
                    <tr key={row.key} style={{ borderTop: "1px solid var(--border-1)", background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.01)" }}>
                      <td style={{ padding: "13px 20px", fontSize: "13px", color: "var(--text-secondary)", display: "flex", alignItems: "center", gap: "8px" }}>
                        <Icon size={13} color="var(--text-muted)" />
                        {row.label}
                      </td>
                      {PLANS.map(p => (
                        <td key={p.id} style={{ padding: "13px 20px", textAlign: "center" }}>
                          <FeatureCell value={(p.features as Record<string, boolean | string>)[row.key]} />
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* SOCIAL PROOF */}
      <section style={{ borderTop: "1px solid var(--border-1)", borderBottom: "1px solid var(--border-1)", background: "var(--surface-1)", padding: "48px 24px" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "32px" }}>
          {SOCIAL_PROOF.map(({ metric, label }) => (
            <div key={label} style={{ textAlign: "center" }}>
              <div style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", fontWeight: 800, background: "var(--gradient-brand)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{metric}</div>
              <div style={{ fontSize: "13px", color: "var(--text-tertiary)", marginTop: "4px" }}>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ENTERPRISE CTA */}
      <section style={{ maxWidth: "800px", margin: "0 auto", padding: "80px 24px" }}>
        <div style={{ borderRadius: "24px", background: "linear-gradient(135deg, rgba(99,102,241,0.12) 0%, rgba(217,70,239,0.08) 100%)", border: "1px solid rgba(99,102,241,0.2)", padding: "48px", textAlign: "center" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "6px 14px", borderRadius: "999px", background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.2)", marginBottom: "20px" }}>
            <Crown size={13} color="#f59e0b" />
            <span style={{ fontSize: "12px", fontWeight: 600, color: "#f59e0b" }}>Enterprise</span>
          </div>
          <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)", fontWeight: 800, marginBottom: "16px" }}>Need a custom plan?</h2>
          <p style={{ fontSize: "16px", color: "var(--text-secondary)", lineHeight: 1.6, marginBottom: "32px", maxWidth: "500px", margin: "0 auto 32px" }}>
            Get custom model training, private cloud deployment, dedicated infrastructure, and custom SLAs for your team.
          </p>
          <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="mailto:sales@design2code.ai" style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "12px 28px", borderRadius: "10px", background: "var(--gradient-brand)", color: "white", textDecoration: "none", fontWeight: 600, fontSize: "14px" }}>
              Contact Sales <ArrowRight size={14} />
            </a>
            <Link href="/docs" style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "12px 28px", borderRadius: "10px", border: "1px solid var(--border-2)", color: "var(--text-secondary)", textDecoration: "none", fontWeight: 600, fontSize: "14px" }}>
              View API Docs
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ maxWidth: "720px", margin: "0 auto", padding: "0 24px 100px" }}>
        <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 800, textAlign: "center", marginBottom: "40px" }}>
          Frequently asked questions
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {FAQS.map(faq => <FAQItem key={faq.q} {...faq} />)}
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: "1px solid var(--border-1)", padding: "32px 24px", textAlign: "center" }}>
        <p style={{ fontSize: "13px", color: "var(--text-muted)" }}>
          © 2024 Design2Code AI. All rights reserved. ·{" "}
          <Link href="/docs" style={{ color: "var(--text-tertiary)", textDecoration: "none" }}>Docs</Link> ·{" "}
          <a href="mailto:hello@design2code.ai" style={{ color: "var(--text-tertiary)", textDecoration: "none" }}>Contact</a>
        </p>
      </footer>
    </div>
  );
}
