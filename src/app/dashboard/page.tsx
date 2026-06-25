"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Zap, LayoutDashboard, Upload, Code2, BarChart3,
  Settings, Bell, Search, Plus, ArrowUpRight, Clock,
  CheckCircle2, AlertCircle, Loader2, MoreHorizontal,
  Share2, ImageIcon, Monitor, Smartphone, Cpu, Users,
  TrendingUp, Package, ChevronRight, Star, Filter,
  SlidersHorizontal, Grid3x3, List, Download, Eye,
  HelpCircle, LogOut, Crown, Gauge, Layers, Boxes
} from "lucide-react";
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";

/* ─── DATA ─── */

const RECENT_PROJECTS = [
  {
    id: "p1", name: "SaaS Dashboard UI",
    source: "figma", accuracy: 98.7, status: "completed",
    framework: "React", time: "2 min ago", thumb: "🎨"
  },
  {
    id: "p2", name: "E-Commerce Product Page",
    source: "screenshot", accuracy: 97.2, status: "completed",
    framework: "Next.js", time: "1 hr ago", thumb: "🛒"
  },
  {
    id: "p3", name: "Mobile Banking App",
    source: "mobile", accuracy: 0, status: "processing",
    framework: "React", time: "Just now", thumb: "💳"
  },
  {
    id: "p4", name: "Landing Page Hero",
    source: "figma", accuracy: 99.1, status: "completed",
    framework: "Next.js", time: "3 hr ago", thumb: "🚀"
  },
  {
    id: "p5", name: "Admin Panel Layout",
    source: "wireframe", accuracy: 96.8, status: "completed",
    framework: "Vue", time: "Yesterday", thumb: "⚙️"
  },
  {
    id: "p6", name: "Pricing Section",
    source: "screenshot", accuracy: 0, status: "failed",
    framework: "React", time: "Yesterday", thumb: "💰"
  },
];

const USAGE_DATA = [
  { day: "Mon", generations: 12, tokens: 48 },
  { day: "Tue", generations: 19, tokens: 76 },
  { day: "Wed", generations: 8, tokens: 32 },
  { day: "Thu", generations: 24, tokens: 96 },
  { day: "Fri", generations: 31, tokens: 124 },
  { day: "Sat", generations: 15, tokens: 60 },
  { day: "Sun", generations: 22, tokens: 88 },
];

const ACCURACY_DATA = [
  { week: "W1", score: 96.2 },
  { week: "W2", score: 97.1 },
  { week: "W3", score: 97.8 },
  { week: "W4", score: 98.4 },
];

const STATS_CARDS = [
  {
    label: "Total Generations",
    value: "247",
    change: "+12 today",
    positive: true,
    icon: Zap,
    color: "#6366f1",
  },
  {
    label: "Avg. Accuracy",
    value: "98.4%",
    change: "+0.3% vs last week",
    positive: true,
    icon: Gauge,
    color: "#10b981",
  },
  {
    label: "Components Exported",
    value: "1,842",
    change: "+84 this week",
    positive: true,
    icon: Boxes,
    color: "#d946ef",
  },
  {
    label: "Storage Used",
    value: "2.4 GB",
    change: "of 10 GB",
    positive: null,
    icon: Package,
    color: "#f59e0b",
  },
];

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard", active: true },
  { icon: Upload, label: "New Project", href: "/upload" },
  { icon: Layers, label: "Projects", href: "/dashboard" },
  { icon: Code2, label: "Code Editor", href: "/editor" },
  { icon: BarChart3, label: "Analytics", href: "/analytics" },
  { icon: Package, label: "Components", href: "/components" },
];

const BOTTOM_NAV = [
  { icon: HelpCircle, label: "Help & Docs", href: "/docs" },
  { icon: Settings, label: "Settings", href: "/settings" },
];

/* ─── SIDEBAR ─── */
function Sidebar() {
  return (
    <aside className="sidebar">
      {/* Logo */}
      <div style={{ padding: "20px 16px 16px", borderBottom: "1px solid var(--border-1)" }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
          <div style={{
            width: "32px", height: "32px", borderRadius: "9px",
            background: "var(--gradient-brand)", display: "flex",
            alignItems: "center", justifyContent: "center"
          }}>
            <Zap size={16} color="white" strokeWidth={2.5} />
          </div>
          <span style={{ fontSize: "15px", fontWeight: 700 }}>
            Design<span style={{ color: "var(--brand-400)" }}>2Code</span>
          </span>
        </Link>
      </div>

      {/* New project CTA */}
      <div style={{ padding: "12px" }}>
        <Link href="/upload" className="btn btn-primary" style={{ width: "100%", justifyContent: "center", gap: "6px" }}>
          <Plus size={15} /> New Project
        </Link>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "8px" }}>
        {NAV_ITEMS.map(item => {
          const Icon = item.icon;
          return (
            <Link key={item.label} href={item.href} style={{
              display: "flex", alignItems: "center", gap: "10px",
              padding: "9px 12px", borderRadius: "8px",
              textDecoration: "none", marginBottom: "2px",
              background: item.active ? "rgba(99,102,241,0.12)" : "transparent",
              color: item.active ? "var(--brand-300)" : "var(--text-tertiary)",
              fontSize: "13px", fontWeight: item.active ? 600 : 500,
              transition: "all 0.2s ease",
              border: item.active ? "1px solid rgba(99,102,241,0.2)" : "1px solid transparent"
            }}>
              <Icon size={16} />
              {item.label}
              {item.label === "New Project" && (
                <span className="badge badge-accent" style={{ marginLeft: "auto", fontSize: "10px", padding: "2px 6px" }}>
                  New
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Upgrade banner */}
      <div style={{ margin: "12px", padding: "16px", background: "rgba(99,102,241,0.1)", borderRadius: "10px", border: "1px solid rgba(99,102,241,0.2)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
          <Crown size={14} color="#f59e0b" />
          <span style={{ fontSize: "12px", fontWeight: 700, color: "#f59e0b" }}>Upgrade to Pro</span>
        </div>
        <p style={{ fontSize: "11px", color: "var(--text-tertiary)", marginBottom: "12px", lineHeight: 1.5 }}>
          Unlock unlimited generations, all frameworks & one-click deploy
        </p>
        <Link href="/pricing" className="btn btn-primary btn-sm" style={{ width: "100%", justifyContent: "center" }}>
          Upgrade — $49/mo
        </Link>
      </div>

      {/* Bottom nav */}
      <div style={{ padding: "8px", borderTop: "1px solid var(--border-1)" }}>
        {BOTTOM_NAV.map(item => {
          const Icon = item.icon;
          return (
            <Link key={item.label} href={item.href} style={{
              display: "flex", alignItems: "center", gap: "10px",
              padding: "9px 12px", borderRadius: "8px",
              textDecoration: "none", color: "var(--text-tertiary)",
              fontSize: "13px", transition: "all 0.2s ease"
            }}>
              <Icon size={16} /> {item.label}
            </Link>
          );
        })}
        {/* User */}
        <div style={{
          display: "flex", alignItems: "center", gap: "10px",
          padding: "10px 12px", marginTop: "4px",
          borderRadius: "8px", cursor: "pointer",
          border: "1px solid var(--border-1)", background: "var(--surface-2)"
        }}>
          <div style={{
            width: "28px", height: "28px", borderRadius: "50%",
            background: "var(--gradient-brand)", display: "flex",
            alignItems: "center", justifyContent: "center",
            fontSize: "11px", fontWeight: 700, color: "white"
          }}>JD</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: "12px", fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>John Dev</div>
            <div style={{ fontSize: "10px", color: "var(--text-muted)" }}>Free Plan</div>
          </div>
          <LogOut size={13} color="var(--text-muted)" />
        </div>
      </div>
    </aside>
  );
}

/* ─── TOPBAR ─── */
function Topbar() {
  return (
    <div style={{
      height: "56px", display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "0 24px", borderBottom: "1px solid var(--border-1)",
      background: "rgba(10,10,26,0.8)", backdropFilter: "blur(20px)",
      position: "sticky", top: 0, zIndex: 30
    }}>
      <div>
        <h1 style={{ fontSize: "16px", fontWeight: 700 }}>Dashboard</h1>
        <p style={{ fontSize: "11px", color: "var(--text-muted)" }}>Welcome back, John 👋</p>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        {/* Search */}
        <div style={{ position: "relative" }}>
          <Search size={14} style={{ position: "absolute", left: "10px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
          <input
            placeholder="Search projects..."
            className="input"
            style={{ paddingLeft: "32px", width: "220px", height: "36px", fontSize: "13px" }}
          />
        </div>
        {/* Bell */}
        <button style={{
          width: "36px", height: "36px", borderRadius: "8px",
          background: "var(--surface-3)", border: "1px solid var(--border-2)",
          display: "flex", alignItems: "center", justifyContent: "center",
          cursor: "pointer", position: "relative"
        }}>
          <Bell size={15} color="var(--text-secondary)" />
          <span style={{
            position: "absolute", top: "7px", right: "7px",
            width: "6px", height: "6px", borderRadius: "50%", background: "#ef4444"
          }} />
        </button>
        {/* Avatar */}
        <div style={{
          width: "36px", height: "36px", borderRadius: "50%",
          background: "var(--gradient-brand)", display: "flex",
          alignItems: "center", justifyContent: "center",
          fontSize: "12px", fontWeight: 700, color: "white", cursor: "pointer"
        }}>JD</div>
      </div>
    </div>
  );
}

/* ─── STAT CARD ─── */
function StatCard({ label, value, change, positive, icon: Icon, color }: typeof STATS_CARDS[0]) {
  return (
    <div className="glass-card" style={{ padding: "20px", borderRadius: "var(--radius-lg)" }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "16px" }}>
        <div style={{
          width: "40px", height: "40px", borderRadius: "10px",
          background: `${color}18`, border: `1px solid ${color}30`,
          display: "flex", alignItems: "center", justifyContent: "center"
        }}>
          <Icon size={18} color={color} />
        </div>
        {positive !== null && (
          <span className={`badge ${positive ? "badge-success" : "badge-warning"}`} style={{ fontSize: "10px" }}>
            {positive ? "↑" : "→"} {change.split("+").pop()?.split("vs").shift()?.trim()}
          </span>
        )}
      </div>
      <div style={{ fontSize: "26px", fontWeight: 900, letterSpacing: "-0.02em", marginBottom: "4px" }}>{value}</div>
      <div style={{ fontSize: "12px", color: "var(--text-tertiary)" }}>{label}</div>
      {positive === null && <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "4px" }}>{change}</div>}
    </div>
  );
}

/* ─── PROJECT ROW ─── */
function ProjectRow({ project }: { project: typeof RECENT_PROJECTS[0] }) {
  const statusConfig = {
    completed: { label: "Done", badge: "badge-success", icon: CheckCircle2, color: "#22c55e" },
    processing: { label: "Processing", badge: "badge-brand", icon: Loader2, color: "#6366f1" },
    failed: { label: "Failed", badge: "badge-error", icon: AlertCircle, color: "#ef4444" },
  } as const;

  const sourceIcon = {
    figma: "🎨",
    screenshot: "📸",
    mobile: "📱",
    wireframe: "📐",
  } as const;

  const cfg = statusConfig[project.status as keyof typeof statusConfig];
  const StatusIcon = cfg.icon;

  return (
    <div style={{
      display: "flex", alignItems: "center", padding: "14px 20px",
      borderBottom: "1px solid var(--border-1)", transition: "background 0.2s ease",
      gap: "16px"
    }}
      onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.02)")}
      onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
    >
      {/* Thumb */}
      <div style={{
        width: "40px", height: "40px", borderRadius: "10px",
        background: "var(--surface-4)", display: "flex", alignItems: "center",
        justifyContent: "center", fontSize: "20px", flexShrink: 0
      }}>
        {project.thumb}
      </div>

      {/* Info */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 600, fontSize: "14px", marginBottom: "2px" }}>{project.name}</div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ fontSize: "12px" }}>{sourceIcon[project.source as keyof typeof sourceIcon] || "📄"}</span>
          <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>{project.source}</span>
          <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>·</span>
          <span className="badge badge-brand" style={{ fontSize: "10px", padding: "1px 6px" }}>{project.framework}</span>
        </div>
      </div>

      {/* Accuracy */}
      <div style={{ textAlign: "right", minWidth: "80px" }}>
        {project.status === "completed" && (
          <>
            <div style={{ fontSize: "14px", fontWeight: 700, color: "#22c55e" }}>
              {project.accuracy}%
            </div>
            <div style={{ fontSize: "10px", color: "var(--text-muted)" }}>accuracy</div>
          </>
        )}
      </div>

      {/* Status */}
      <div style={{ minWidth: "100px" }}>
        <span className={`badge ${cfg.badge}`}>
          <StatusIcon size={10} style={project.status === "processing" ? { animation: "rotate 1s linear infinite" } : {}} />
          {cfg.label}
        </span>
      </div>

      {/* Time */}
      <div style={{ fontSize: "11px", color: "var(--text-muted)", minWidth: "70px", textAlign: "right" }}>
        {project.time}
      </div>

      {/* Actions */}
      <div style={{ display: "flex", gap: "4px" }}>
        <button className="btn btn-ghost btn-sm" style={{ padding: "6px 8px" }}>
          <Eye size={13} />
        </button>
        <button className="btn btn-ghost btn-sm" style={{ padding: "6px 8px" }}>
          <Download size={13} />
        </button>
      </div>
    </div>
  );
}

/* ─── USAGE PROGRESS ─── */
function UsageBar({ label, used, total, color }: { label: string; used: number; total: number; color: string }) {
  const pct = Math.round((used / total) * 100);
  return (
    <div style={{ marginBottom: "16px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
        <span style={{ fontSize: "12px", color: "var(--text-secondary)" }}>{label}</span>
        <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>{used}/{total}</span>
      </div>
      <div className="progress-bar">
        <div className="progress-fill" style={{
          width: `${pct}%`,
          background: pct > 80 ? `linear-gradient(90deg, ${color}, #ef4444)` : color
        }} />
      </div>
      <div style={{ fontSize: "10px", color: "var(--text-muted)", marginTop: "3px" }}>{pct}% used</div>
    </div>
  );
}

/* ─── CUSTOM TOOLTIP ─── */
function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="custom-tooltip">
      <p style={{ fontSize: "11px", color: "var(--text-muted)", marginBottom: "4px" }}>{label}</p>
      {payload.map((p: any) => (
        <p key={p.name} style={{ fontSize: "13px", fontWeight: 600, color: p.color }}>
          {p.value} {p.name}
        </p>
      ))}
    </div>
  );
}

/* ─── MAIN DASHBOARD ─── */
export default function DashboardPage() {
  const [view, setView] = useState<"grid" | "list">("list");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  return (
    <div className="dashboard-layout" style={{ background: "var(--surface-0)", minHeight: "100vh" }}>
      <Sidebar />
      <main className="main-content">
        <Topbar />
        <div style={{ padding: "24px" }}>

          {/* ── Stats ── */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "24px" }}>
            {STATS_CARDS.map(card => <StatCard key={card.label} {...card} />)}
          </div>

          {/* ── Charts row ── */}
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "16px", marginBottom: "24px" }}>
            {/* Generations chart */}
            <div className="glass-card" style={{ padding: "20px", borderRadius: "var(--radius-lg)" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
                <div>
                  <h3 style={{ fontSize: "14px", fontWeight: 700 }}>Generations This Week</h3>
                  <p style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "2px" }}>Daily usage overview</p>
                </div>
                <span className="badge badge-success">+34% vs last week</span>
              </div>
              <ResponsiveContainer width="100%" height={160}>
                <AreaChart data={USAGE_DATA}>
                  <defs>
                    <linearGradient id="genGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.05)" />
                  <XAxis dataKey="day" tick={{ fill: "var(--text-muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "var(--text-muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="generations" name="generations" stroke="#6366f1" strokeWidth={2} fill="url(#genGrad)" dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Accuracy trend */}
            <div className="glass-card" style={{ padding: "20px", borderRadius: "var(--radius-lg)" }}>
              <div style={{ marginBottom: "20px" }}>
                <h3 style={{ fontSize: "14px", fontWeight: 700 }}>Accuracy Trend</h3>
                <p style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "2px" }}>4-week average</p>
              </div>
              <ResponsiveContainer width="100%" height={120}>
                <LineChart data={ACCURACY_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.05)" />
                  <XAxis dataKey="week" tick={{ fill: "var(--text-muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis domain={[95, 100]} tick={{ fill: "var(--text-muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Line type="monotone" dataKey="score" name="%" stroke="#10b981" strokeWidth={2.5} dot={{ fill: "#10b981", r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
              <div style={{ marginTop: "16px" }}>
                <UsageBar label="Generations" used={247} total={500} color="linear-gradient(90deg, #6366f1, #d946ef)" />
                <UsageBar label="Storage" used={2.4} total={10} color="linear-gradient(90deg, #f59e0b, #10b981)" />
                <UsageBar label="API Calls" used={1240} total={5000} color="linear-gradient(90deg, #06b6d4, #6366f1)" />
              </div>
            </div>
          </div>

          {/* ── Recent Projects ── */}
          <div className="glass-card" style={{ borderRadius: "var(--radius-lg)", overflow: "hidden" }}>
            <div style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              padding: "16px 20px", borderBottom: "1px solid var(--border-1)"
            }}>
              <div>
                <h3 style={{ fontSize: "14px", fontWeight: 700 }}>Recent Projects</h3>
                <p style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "2px" }}>Your latest generations</p>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <button className="btn btn-ghost btn-sm" style={{ gap: "6px", padding: "6px 10px" }}>
                  <Filter size={13} /> Filter
                </button>
                <button className="btn btn-primary btn-sm" onClick={() => setIsCreateModalOpen(true)}>
                  <Plus size={13} /> New
                </button>
              </div>
            </div>
            {RECENT_PROJECTS.length > 0 ? (
              RECENT_PROJECTS.map(project => (
                <ProjectRow key={project.id} project={project} />
              ))
            ) : (
              <div style={{ padding: "48px 24px", textAlign: "center" }}>
                <div style={{
                  width: "64px", height: "64px", borderRadius: "16px",
                  background: "var(--surface-3)", display: "flex", alignItems: "center", justifyContent: "center",
                  margin: "0 auto 16px", border: "1px dashed var(--border-3)"
                }}>
                  <Upload size={28} color="var(--text-muted)" />
                </div>
                <h3 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "8px" }}>No projects yet</h3>
                <p style={{ fontSize: "13px", color: "var(--text-secondary)", marginBottom: "20px" }}>Generate your first UI component from a design.</p>
                <button className="btn btn-primary" onClick={() => setIsCreateModalOpen(true)}>Create Project</button>
              </div>
            )}
            <div style={{ padding: "12px 20px", display: "flex", justifyContent: "center" }}>
              <Link href="/dashboard" style={{
                fontSize: "13px", color: "var(--brand-400)", textDecoration: "none",
                display: "flex", alignItems: "center", gap: "4px"
              }}>
                View all projects <ChevronRight size={13} />
              </Link>
            </div>
          </div>

        </div>
      </main>

      {/* CREATE MODAL */}
      {isCreateModalOpen && (
        <div style={{
          position: "fixed", inset: 0, background: "rgba(0,0,0,0.8)", backdropFilter: "blur(4px)",
          display: "flex", alignItems: "center", justifyContent: "center", zIndex: 9999
        }}>
          <div className="glass-card animate-scale-in" style={{
            width: "480px", borderRadius: "20px", overflow: "hidden",
            border: "1px solid var(--border-2)"
          }}>
            <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--border-1)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h2 style={{ fontSize: "16px", fontWeight: 700 }}>Create New Project</h2>
              <button onClick={() => setIsCreateModalOpen(false)} style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer" }}>
                <LogOut size={16} style={{ transform: "rotate(180deg)" }} />
              </button>
            </div>
            <div style={{ padding: "24px" }}>
              <div style={{ display: "grid", gap: "12px" }}>
                <Link href="/upload" style={{
                  display: "flex", alignItems: "flex-start", gap: "16px",
                  padding: "16px", background: "var(--surface-2)", border: "1px solid var(--border-2)",
                  borderRadius: "12px", textDecoration: "none", transition: "all 0.2s",
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--brand-400)"; e.currentTarget.style.background = "rgba(99,102,241,0.05)" }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border-2)"; e.currentTarget.style.background = "var(--surface-2)" }}
                >
                  <div style={{ width: "40px", height: "40px", borderRadius: "10px", background: "rgba(99,102,241,0.1)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Upload size={20} color="#6366f1" />
                  </div>
                  <div>
                    <h3 style={{ fontSize: "14px", fontWeight: 700, color: "var(--text-primary)", marginBottom: "4px" }}>Upload Design</h3>
                    <p style={{ fontSize: "12px", color: "var(--text-secondary)" }}>Convert Figma, screenshots, or sketches to code using AI.</p>
                  </div>
                </Link>
                <div style={{
                  display: "flex", alignItems: "flex-start", gap: "16px",
                  padding: "16px", background: "var(--surface-2)", border: "1px solid var(--border-2)",
                  borderRadius: "12px", opacity: 0.6, cursor: "not-allowed"
                }}>
                  <div style={{ width: "40px", height: "40px", borderRadius: "10px", background: "rgba(245,158,11,0.1)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Code2 size={20} color="#f59e0b" />
                  </div>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                      <h3 style={{ fontSize: "14px", fontWeight: 700, color: "var(--text-primary)" }}>Blank Project</h3>
                      <span className="badge badge-accent" style={{ fontSize: "10px", padding: "2px 6px" }}>Soon</span>
                    </div>
                    <p style={{ fontSize: "12px", color: "var(--text-secondary)" }}>Start from scratch in the code editor.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
