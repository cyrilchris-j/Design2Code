"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Zap, LayoutDashboard, Upload, Code2, BarChart3,
  Settings, TrendingUp, TrendingDown, Gauge, Boxes,
  Users, Clock, Award, Target, HelpCircle, LogOut,
  Crown, Package, Layers, ArrowUpRight, ChevronRight
} from "lucide-react";
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar,
  PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend
} from "recharts";

/* ─── DATA ─── */
const MONTHLY_ACCURACY = [
  { month: "Jan", avg: 95.1, best: 99.2 },
  { month: "Feb", avg: 96.3, best: 99.5 },
  { month: "Mar", avg: 96.8, best: 99.1 },
  { month: "Apr", avg: 97.2, best: 99.8 },
  { month: "May", avg: 97.9, best: 99.9 },
  { month: "Jun", avg: 98.4, best: 100 },
];

const WEEKLY_GENS = [
  { week: "W1", react: 18, nextjs: 12, vue: 5, angular: 3 },
  { week: "W2", react: 24, nextjs: 16, vue: 8, angular: 4 },
  { week: "W3", react: 19, nextjs: 20, vue: 6, angular: 5 },
  { week: "W4", react: 31, nextjs: 22, vue: 9, angular: 6 },
];

const FRAMEWORK_DIST = [
  { name: "React", value: 42, color: "#61dafb" },
  { name: "Next.js", value: 29, color: "#ffffff" },
  { name: "Vue", value: 15, color: "#42b883" },
  { name: "Angular", value: 9, color: "#dd0031" },
  { name: "Flutter", value: 5, color: "#54c5f8" },
];

const SOURCE_DIST = [
  { name: "Figma URL", value: 38, color: "#6366f1" },
  { name: "Screenshots", value: 27, color: "#d946ef" },
  { name: "Image Upload", value: 20, color: "#f59e0b" },
  { name: "Wireframes", value: 10, color: "#10b981" },
  { name: "Sketches", value: 5, color: "#06b6d4" },
];

const RECENT_EXPORTS = [
  { name: "SaaS Dashboard", accuracy: 98.7, framework: "React", time: "2 min ago", lines: 560 },
  { name: "E-Commerce Hero", accuracy: 97.2, framework: "Next.js", time: "1 hr ago", lines: 342 },
  { name: "Admin Sidebar", accuracy: 99.1, framework: "React", time: "3 hr ago", lines: 189 },
  { name: "Pricing Cards", accuracy: 96.8, framework: "Vue", time: "6 hr ago", lines: 274 },
  { name: "Auth Modal", accuracy: 98.4, framework: "Next.js", time: "Yesterday", lines: 157 },
];

const STATS_ROW = [
  { label: "Total Generations", value: "1,247", change: "+18%", positive: true, icon: Zap, color: "#6366f1" },
  { label: "Average Accuracy", value: "98.4%", change: "+1.2%", positive: true, icon: Gauge, color: "#10b981" },
  { label: "Time Saved", value: "847h", change: "+34%", positive: true, icon: Clock, color: "#d946ef" },
  { label: "Team Members", value: "12", change: "+3", positive: true, icon: Users, color: "#f59e0b" },
];

/* ─── SIDEBAR (reused) ─── */
function Sidebar() {
  const nav = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
    { icon: Upload, label: "New Project", href: "/upload" },
    { icon: Layers, label: "Projects", href: "/dashboard" },
    { icon: Code2, label: "Code Editor", href: "/editor" },
    { icon: BarChart3, label: "Analytics", href: "/analytics", active: true },
    { icon: Package, label: "Components", href: "/components" },
  ];

  return (
    <aside className="sidebar">
      <div style={{ padding: "20px 16px 16px", borderBottom: "1px solid var(--border-1)" }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
          <div style={{ width: "32px", height: "32px", borderRadius: "9px", background: "var(--gradient-brand)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Zap size={16} color="white" />
          </div>
          <span style={{ fontSize: "15px", fontWeight: 700 }}>Design<span style={{ color: "var(--brand-400)" }}>2Code</span></span>
        </Link>
      </div>
      <div style={{ padding: "12px" }}>
        <Link href="/upload" className="btn btn-primary" style={{ width: "100%", justifyContent: "center", gap: "6px" }}>
          + New Project
        </Link>
      </div>
      <nav style={{ flex: 1, padding: "8px" }}>
        {nav.map(item => {
          const Icon = item.icon;
          return (
            <Link key={item.label} href={item.href} style={{
              display: "flex", alignItems: "center", gap: "10px", padding: "9px 12px",
              borderRadius: "8px", textDecoration: "none", marginBottom: "2px",
              background: item.active ? "rgba(99,102,241,0.12)" : "transparent",
              color: item.active ? "var(--brand-300)" : "var(--text-tertiary)",
              fontSize: "13px", fontWeight: item.active ? 600 : 500, transition: "all 0.2s ease",
              border: item.active ? "1px solid rgba(99,102,241,0.2)" : "1px solid transparent"
            }}>
              <Icon size={16} /> {item.label}
            </Link>
          );
        })}
      </nav>
      <div style={{ margin: "12px", padding: "16px", background: "rgba(99,102,241,0.1)", borderRadius: "10px", border: "1px solid rgba(99,102,241,0.2)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
          <Crown size={14} color="#f59e0b" />
          <span style={{ fontSize: "12px", fontWeight: 700, color: "#f59e0b" }}>Upgrade to Pro</span>
        </div>
        <p style={{ fontSize: "11px", color: "var(--text-tertiary)", marginBottom: "12px", lineHeight: 1.5 }}>Unlock unlimited generations & analytics</p>
        <Link href="/pricing" className="btn btn-primary btn-sm" style={{ width: "100%", justifyContent: "center" }}>Upgrade — $49/mo</Link>
      </div>
      <div style={{ padding: "8px", borderTop: "1px solid var(--border-1)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px 12px", borderRadius: "8px", cursor: "pointer", border: "1px solid var(--border-1)", background: "var(--surface-2)" }}>
          <div style={{ width: "28px", height: "28px", borderRadius: "50%", background: "var(--gradient-brand)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: 700, color: "white" }}>JD</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: "12px", fontWeight: 600 }}>John Dev</div>
            <div style={{ fontSize: "10px", color: "var(--text-muted)" }}>Free Plan</div>
          </div>
          <LogOut size={13} color="var(--text-muted)" />
        </div>
      </div>
    </aside>
  );
}

/* ─── CUSTOM TOOLTIP ─── */
function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="custom-tooltip">
      <p style={{ fontSize: "11px", color: "var(--text-muted)", marginBottom: "4px" }}>{label}</p>
      {payload.map((p: any) => (
        <p key={p.name} style={{ fontSize: "13px", fontWeight: 600, color: p.color || p.fill }}>{p.value}{p.name === "avg" || p.name === "best" ? "%" : ""} {p.name}</p>
      ))}
    </div>
  );
}

/* ─── CUSTOM PIE LABEL ─── */
function PieLabel({ name, percent }: any) {
  return `${name} ${(percent * 100).toFixed(0)}%`;
}

/* ─── MAIN ─── */
export default function AnalyticsPage() {
  const [period, setPeriod] = useState<"7d" | "30d" | "90d">("30d");

  return (
    <div className="dashboard-layout" style={{ background: "var(--surface-0)", minHeight: "100vh" }}>
      <Sidebar />
      <main className="main-content">
        {/* Topbar */}
        <div style={{
          height: "56px", display: "flex", alignItems: "center",
          justifyContent: "space-between", padding: "0 24px",
          borderBottom: "1px solid var(--border-1)",
          background: "rgba(10,10,26,0.8)", backdropFilter: "blur(20px)",
          position: "sticky", top: 0, zIndex: 30
        }}>
          <div>
            <h1 style={{ fontSize: "16px", fontWeight: 700 }}>Analytics</h1>
            <p style={{ fontSize: "11px", color: "var(--text-muted)" }}>Performance & usage insights</p>
          </div>
          <div style={{ display: "flex", gap: "4px" }}>
            {(["7d", "30d", "90d"] as const).map(p => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                style={{
                  padding: "6px 12px", borderRadius: "6px", border: "none",
                  background: period === p ? "var(--surface-4)" : "transparent",
                  color: period === p ? "var(--text-primary)" : "var(--text-tertiary)",
                  fontSize: "12px", fontWeight: 600, cursor: "pointer", transition: "all 0.2s"
                }}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <div style={{ padding: "24px" }}>
          {/* Stats row */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "24px" }}>
            {STATS_ROW.map(s => {
              const Icon = s.icon;
              return (
                <div key={s.label} className="glass-card" style={{ padding: "20px", borderRadius: "var(--radius-lg)" }}>
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "12px" }}>
                    <div style={{ width: "38px", height: "38px", borderRadius: "9px", background: `${s.color}18`, border: `1px solid ${s.color}30`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Icon size={17} color={s.color} />
                    </div>
                    <span className="badge badge-success" style={{ fontSize: "10px" }}>
                      <TrendingUp size={9} /> {s.change}
                    </span>
                  </div>
                  <div style={{ fontSize: "26px", fontWeight: 900, letterSpacing: "-0.02em", marginBottom: "4px" }}>{s.value}</div>
                  <div style={{ fontSize: "12px", color: "var(--text-tertiary)" }}>{s.label}</div>
                </div>
              );
            })}
          </div>

          {/* Charts row 1 */}
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "16px", marginBottom: "16px" }}>
            {/* Accuracy trend */}
            <div className="glass-card" style={{ padding: "20px", borderRadius: "var(--radius-lg)" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
                <div>
                  <h3 style={{ fontSize: "14px", fontWeight: 700 }}>Visual Accuracy Trend</h3>
                  <p style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "2px" }}>Average and peak accuracy per month</p>
                </div>
                <div style={{ display: "flex", gap: "12px" }}>
                  {[{ color: "#10b981", label: "Avg" }, { color: "#6366f1", label: "Best" }].map(l => (
                    <span key={l.label} style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "11px", color: "var(--text-muted)" }}>
                      <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: l.color, display: "inline-block" }} />
                      {l.label}
                    </span>
                  ))}
                </div>
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={MONTHLY_ACCURACY}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.05)" />
                  <XAxis dataKey="month" tick={{ fill: "var(--text-muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis domain={[94, 101]} tick={{ fill: "var(--text-muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Line type="monotone" dataKey="avg" name="avg" stroke="#10b981" strokeWidth={2.5} dot={{ fill: "#10b981", r: 3 }} />
                  <Line type="monotone" dataKey="best" name="best" stroke="#6366f1" strokeWidth={2} strokeDasharray="4 4" dot={{ fill: "#6366f1", r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Framework distribution */}
            <div className="glass-card" style={{ padding: "20px", borderRadius: "var(--radius-lg)" }}>
              <h3 style={{ fontSize: "14px", fontWeight: 700, marginBottom: "16px" }}>Framework Distribution</h3>
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie
                    data={FRAMEWORK_DIST}
                    cx="50%" cy="50%"
                    innerRadius={45} outerRadius={70}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {FRAMEWORK_DIST.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v) => `${v}%`} contentStyle={{ background: "var(--surface-4)", border: "1px solid var(--border-3)", borderRadius: "8px", fontSize: "12px" }} />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px", marginTop: "8px" }}>
                {FRAMEWORK_DIST.map(f => (
                  <div key={f.name} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: f.color, display: "inline-block" }} />
                      <span style={{ fontSize: "12px", color: "var(--text-secondary)" }}>{f.name}</span>
                    </div>
                    <span style={{ fontSize: "12px", fontWeight: 600 }}>{f.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Charts row 2 */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
            {/* Weekly generations by framework */}
            <div className="glass-card" style={{ padding: "20px", borderRadius: "var(--radius-lg)" }}>
              <h3 style={{ fontSize: "14px", fontWeight: 700, marginBottom: "16px" }}>Generations by Framework</h3>
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={WEEKLY_GENS} barSize={12}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.05)" />
                  <XAxis dataKey="week" tick={{ fill: "var(--text-muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "var(--text-muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: "var(--surface-4)", border: "1px solid var(--border-3)", borderRadius: "8px", fontSize: "12px" }} />
                  <Bar dataKey="react" name="React" fill="#6366f1" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="nextjs" name="Next.js" fill="#8b5cf6" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="vue" name="Vue" fill="#42b883" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="angular" name="Angular" fill="#dd0031" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Source distribution */}
            <div className="glass-card" style={{ padding: "20px", borderRadius: "var(--radius-lg)" }}>
              <h3 style={{ fontSize: "14px", fontWeight: 700, marginBottom: "16px" }}>Design Source Breakdown</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {SOURCE_DIST.map(s => (
                  <div key={s.name}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: s.color, display: "inline-block" }} />
                        <span style={{ fontSize: "12px", color: "var(--text-secondary)" }}>{s.name}</span>
                      </div>
                      <span style={{ fontSize: "12px", fontWeight: 700 }}>{s.value}%</span>
                    </div>
                    <div className="progress-bar" style={{ height: "6px" }}>
                      <div style={{ height: "100%", width: `${s.value}%`, background: s.color, borderRadius: "var(--radius-full)", transition: "width 0.6s ease" }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent exports table */}
          <div className="glass-card" style={{ borderRadius: "var(--radius-lg)", overflow: "hidden" }}>
            <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border-1)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <h3 style={{ fontSize: "14px", fontWeight: 700 }}>Recent Exports</h3>
                <p style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "2px" }}>Latest code generation results</p>
              </div>
              <Link href="/dashboard" style={{ fontSize: "12px", color: "var(--brand-400)", textDecoration: "none", display: "flex", alignItems: "center", gap: "4px" }}>
                View all <ChevronRight size={12} />
              </Link>
            </div>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid var(--border-1)" }}>
                  {["Project", "Framework", "Accuracy", "Lines", "Time"].map(h => (
                    <th key={h} style={{ padding: "10px 20px", textAlign: "left", fontSize: "11px", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {RECENT_EXPORTS.map((row, i) => (
                  <tr key={i} style={{ borderBottom: i < RECENT_EXPORTS.length - 1 ? "1px solid var(--border-1)" : "none" }}
                    onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.02)")}
                    onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
                  >
                    <td style={{ padding: "12px 20px", fontSize: "13px", fontWeight: 600 }}>{row.name}</td>
                    <td style={{ padding: "12px 20px" }}>
                      <span className="badge badge-brand" style={{ fontSize: "10px" }}>{row.framework}</span>
                    </td>
                    <td style={{ padding: "12px 20px", fontSize: "13px", fontWeight: 700, color: row.accuracy >= 98 ? "#22c55e" : "#f59e0b" }}>
                      {row.accuracy}%
                    </td>
                    <td style={{ padding: "12px 20px", fontSize: "12px", color: "var(--text-secondary)", fontFamily: "monospace" }}>
                      {row.lines}
                    </td>
                    <td style={{ padding: "12px 20px", fontSize: "12px", color: "var(--text-muted)" }}>{row.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
