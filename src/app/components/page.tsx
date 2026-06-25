"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Zap, LayoutDashboard, Upload, Code2, BarChart3,
  Settings, Package, Plus, Search, Star, Copy, Check,
  Eye, GitFork, Filter, Grid3x3, List, ChevronRight,
  HelpCircle, LogOut, Crown, Layers, SlidersHorizontal,
  Tag, TrendingUp, Users, ArrowUpRight
} from "lucide-react";

/* ─── DATA ─── */
const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: Upload, label: "New Project", href: "/upload" },
  { icon: Layers, label: "Projects", href: "/dashboard" },
  { icon: Code2, label: "Code Editor", href: "/editor" },
  { icon: BarChart3, label: "Analytics", href: "/analytics" },
  { icon: Package, label: "Components", href: "/components", active: true },
];

const COMPONENT_TYPES = ["All", "Navbar", "Hero", "Card", "Button", "Form", "Modal", "Footer", "Sidebar", "Pricing", "Chart", "Badge"];

const COMPONENTS = [
  {
    id: "c1", name: "GlassNavbar", type: "Navbar", framework: "React",
    desc: "Frosted glass navigation bar with responsive mobile menu, dropdown and sticky scroll behavior.",
    lines: 142, stars: 384, forks: 91, views: 2840,
    tags: ["glassmorphism", "responsive", "mobile"], isPublic: true,
    color: "#6366f1", preview: "🧭",
  },
  {
    id: "c2", name: "HeroSection", type: "Hero", framework: "Next.js",
    desc: "Animated hero section with gradient headline, CTA buttons, and particle background.",
    lines: 98, stars: 271, forks: 64, views: 1920,
    tags: ["animated", "gradient", "cta"], isPublic: true,
    color: "#d946ef", preview: "🚀",
  },
  {
    id: "c3", name: "PricingCards", type: "Pricing", framework: "React",
    desc: "Three-column pricing section with monthly/yearly toggle, feature checklist, and highlighted popular plan.",
    lines: 215, stars: 512, forks: 138, views: 4100,
    tags: ["pricing", "toggle", "dark"], isPublic: true,
    color: "#10b981", preview: "💳",
  },
  {
    id: "c4", name: "DataTable", type: "Card", framework: "React",
    desc: "Sortable, filterable data table with pagination, row selection, and export support.",
    lines: 334, stars: 229, forks: 78, views: 3200,
    tags: ["table", "pagination", "filter"], isPublic: true,
    color: "#f59e0b", preview: "📊",
  },
  {
    id: "c5", name: "AuthModal", type: "Modal", framework: "Next.js",
    desc: "Sign-in / sign-up modal with OAuth buttons, form validation, and animated transitions.",
    lines: 178, stars: 193, forks: 55, views: 2100,
    tags: ["auth", "modal", "oauth"], isPublic: true,
    color: "#06b6d4", preview: "🔐",
  },
  {
    id: "c6", name: "SidebarDashboard", type: "Sidebar", framework: "React",
    desc: "Collapsible sidebar with navigation links, user avatar, upgrade prompt, and active state highlighting.",
    lines: 161, stars: 445, forks: 102, views: 3800,
    tags: ["sidebar", "collapsible", "dashboard"], isPublic: true,
    color: "#8b5cf6", preview: "⚡",
  },
  {
    id: "c7", name: "StatsCard", type: "Card", framework: "React",
    desc: "Metric card with trend sparkline, percentage change indicator, and icon badge.",
    lines: 54, stars: 167, forks: 43, views: 1450,
    tags: ["metric", "sparkline", "stats"], isPublic: true,
    color: "#ef4444", preview: "📈",
  },
  {
    id: "c8", name: "FileUploadZone", type: "Form", framework: "React",
    desc: "Drag-and-drop file upload zone with preview, progress bar, and multi-file support.",
    lines: 122, stars: 298, forks: 76, views: 2500,
    tags: ["upload", "drag-drop", "progress"], isPublic: true,
    color: "#f97316", preview: "📂",
  },
  {
    id: "c9", name: "MegaFooter", type: "Footer", framework: "Next.js",
    desc: "Multi-column footer with brand logo, newsletter signup, social links, and legal links.",
    lines: 88, stars: 134, forks: 39, views: 1100,
    tags: ["footer", "newsletter", "links"], isPublic: true,
    color: "#0ea5e9", preview: "🌐",
  },
  {
    id: "c10", name: "ToastNotification", type: "Badge", framework: "React",
    desc: "Animated toast notification system with success, error, warning, and info variants.",
    lines: 76, stars: 203, forks: 58, views: 1700,
    tags: ["toast", "notification", "animated"], isPublic: false,
    color: "#84cc16", preview: "🔔",
  },
  {
    id: "c11", name: "CommandPalette", type: "Modal", framework: "React",
    desc: "⌘K command palette with fuzzy search, keyboard navigation, and grouped results.",
    lines: 192, stars: 621, forks: 165, views: 5400,
    tags: ["command", "search", "keyboard"], isPublic: true,
    color: "#a855f7", preview: "⌘",
  },
  {
    id: "c12", name: "LineChartWidget", type: "Chart", framework: "React",
    desc: "Responsive line chart with animated entry, custom tooltip, and legend using Recharts.",
    lines: 93, stars: 178, forks: 47, views: 1580,
    tags: ["chart", "recharts", "animated"], isPublic: true,
    color: "#14b8a6", preview: "📉",
  },
];

type ViewMode = "grid" | "list";

/* ─── SIDEBAR ─── */
function Sidebar() {
  return (
    <aside className="sidebar">
      <div style={{ padding: "20px 16px 16px", borderBottom: "1px solid var(--border-1)" }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
          <div style={{ width: "32px", height: "32px", borderRadius: "9px", background: "var(--gradient-brand)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Zap size={16} color="white" strokeWidth={2.5} />
          </div>
          <span style={{ fontSize: "15px", fontWeight: 700 }}>Design<span style={{ color: "var(--brand-400)" }}>2Code</span></span>
        </Link>
      </div>

      <div style={{ padding: "12px" }}>
        <Link href="/upload" className="btn btn-primary" style={{ width: "100%", justifyContent: "center", gap: "6px" }}>
          <Plus size={15} /> New Project
        </Link>
      </div>

      <nav style={{ flex: 1, padding: "8px" }}>
        {NAV_ITEMS.map(item => {
          const Icon = item.icon;
          return (
            <Link key={item.label} href={item.href} style={{
              display: "flex", alignItems: "center", gap: "10px",
              padding: "9px 12px", borderRadius: "8px", textDecoration: "none", marginBottom: "2px",
              background: item.active ? "rgba(99,102,241,0.12)" : "transparent",
              color: item.active ? "var(--brand-300)" : "var(--text-tertiary)",
              fontSize: "13px", fontWeight: item.active ? 600 : 500, transition: "all 0.2s ease",
              border: item.active ? "1px solid rgba(99,102,241,0.2)" : "1px solid transparent",
            }}>
              <Icon size={16} /> {item.label}
            </Link>
          );
        })}
      </nav>

      <div style={{ margin: "12px", padding: "14px", background: "rgba(99,102,241,0.1)", borderRadius: "10px", border: "1px solid rgba(99,102,241,0.2)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "6px" }}>
          <Crown size={13} color="#f59e0b" />
          <span style={{ fontSize: "11px", fontWeight: 700, color: "#f59e0b" }}>Upgrade to Pro</span>
        </div>
        <Link href="/pricing" className="btn btn-primary btn-sm" style={{ width: "100%", justifyContent: "center" }}>Upgrade — $49/mo</Link>
      </div>

      <div style={{ padding: "8px", borderTop: "1px solid var(--border-1)" }}>
        <Link href="/docs" style={{ display: "flex", alignItems: "center", gap: "10px", padding: "9px 12px", borderRadius: "8px", textDecoration: "none", color: "var(--text-tertiary)", fontSize: "13px" }}>
          <HelpCircle size={16} /> Help & Docs
        </Link>
        <Link href="/settings" style={{ display: "flex", alignItems: "center", gap: "10px", padding: "9px 12px", borderRadius: "8px", textDecoration: "none", color: "var(--text-tertiary)", fontSize: "13px" }}>
          <Settings size={16} /> Settings
        </Link>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px 12px", borderTop: "1px solid var(--border-1)", marginTop: "8px" }}>
          <div style={{ width: "28px", height: "28px", borderRadius: "50%", background: "var(--gradient-brand)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: 700, color: "white" }}>J</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: "12px", fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>Jane Doe</div>
            <div style={{ fontSize: "10px", color: "var(--text-muted)" }}>Free Plan</div>
          </div>
          <LogOut size={13} color="var(--text-muted)" />
        </div>
      </div>
    </aside>
  );
}

/* ─── COMPONENT CARD (Grid) ─── */
function ComponentCard({ comp }: { comp: typeof COMPONENTS[0] }) {
  const [copied, setCopied] = useState(false);
  const [starred, setStarred] = useState(false);

  return (
    <div style={{
      borderRadius: "14px", background: "var(--surface-1)",
      border: "1px solid var(--border-2)", overflow: "hidden",
      transition: "border-color 0.2s, transform 0.2s, box-shadow 0.2s",
    }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.borderColor = `${comp.color}50`;
        (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
        (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 32px ${comp.color}15`;
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.borderColor = "var(--border-2)";
        (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
        (e.currentTarget as HTMLElement).style.boxShadow = "none";
      }}
    >
      {/* Preview */}
      <div style={{
        height: "100px", background: `linear-gradient(135deg, ${comp.color}18 0%, ${comp.color}08 100%)`,
        display: "flex", alignItems: "center", justifyContent: "center",
        borderBottom: "1px solid var(--border-1)", position: "relative",
        fontSize: "40px",
      }}>
        {comp.preview}
        {!comp.isPublic && (
          <div style={{ position: "absolute", top: "8px", right: "8px", fontSize: "9px", padding: "2px 6px", borderRadius: "999px", background: "rgba(245,158,11,0.15)", color: "#f59e0b", border: "1px solid rgba(245,158,11,0.25)", fontWeight: 600 }}>
            Private
          </div>
        )}
      </div>

      {/* Info */}
      <div style={{ padding: "14px" }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "6px", marginBottom: "6px" }}>
          <div>
            <div style={{ fontSize: "13px", fontWeight: 700, marginBottom: "2px" }}>{comp.name}</div>
            <div style={{ display: "flex", gap: "5px" }}>
              <span style={{ fontSize: "9px", padding: "2px 6px", borderRadius: "999px", background: `${comp.color}15`, color: comp.color, border: `1px solid ${comp.color}30`, fontWeight: 600 }}>{comp.type}</span>
              <span style={{ fontSize: "9px", padding: "2px 6px", borderRadius: "999px", background: "var(--surface-3)", color: "var(--text-muted)", fontWeight: 600 }}>{comp.framework}</span>
            </div>
          </div>
          <button
            onClick={() => setStarred(!starred)}
            style={{ background: "none", border: "none", cursor: "pointer", color: starred ? "#f59e0b" : "var(--text-muted)", padding: "2px", flexShrink: 0 }}
          >
            <Star size={13} fill={starred ? "#f59e0b" : "none"} />
          </button>
        </div>

        <p style={{ fontSize: "11px", color: "var(--text-tertiary)", lineHeight: 1.5, marginBottom: "10px", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
          {comp.desc}
        </p>

        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px", fontSize: "11px", color: "var(--text-muted)" }}>
          <span style={{ display: "flex", alignItems: "center", gap: "3px" }}><Star size={10} /> {(comp.stars + (starred ? 1 : 0)).toLocaleString()}</span>
          <span style={{ display: "flex", alignItems: "center", gap: "3px" }}><GitFork size={10} /> {comp.forks}</span>
          <span style={{ display: "flex", alignItems: "center", gap: "3px" }}><Eye size={10} /> {comp.views.toLocaleString()}</span>
          <span style={{ marginLeft: "auto" }}>{comp.lines} lines</span>
        </div>

        <div style={{ display: "flex", gap: "6px" }}>
          <Link href="/editor" style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: "4px", padding: "7px 0", borderRadius: "7px", background: "var(--surface-3)", border: "1px solid var(--border-2)", color: "var(--text-secondary)", fontSize: "11px", fontWeight: 600, textDecoration: "none" }}>
            <Eye size={11} /> Preview
          </Link>
          <button
            onClick={() => { setCopied(true); setTimeout(() => setCopied(false), 2000); }}
            style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: "4px", padding: "7px 0", borderRadius: "7px", background: copied ? "rgba(16,185,129,0.1)" : "rgba(99,102,241,0.1)", border: `1px solid ${copied ? "rgba(16,185,129,0.25)" : "rgba(99,102,241,0.25)"}`, color: copied ? "#10b981" : "#818cf8", fontSize: "11px", fontWeight: 600, cursor: "pointer" }}
          >
            {copied ? <><Check size={11} /> Copied</> : <><Copy size={11} /> Copy Code</>}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── COMPONENT ROW (List) ─── */
function ComponentRow({ comp }: { comp: typeof COMPONENTS[0] }) {
  const [copied, setCopied] = useState(false);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 16px", borderRadius: "10px", background: "var(--surface-1)", border: "1px solid var(--border-2)", transition: "border-color 0.2s" }}>
      <div style={{ width: "36px", height: "36px", borderRadius: "8px", background: `${comp.color}15`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px", flexShrink: 0 }}>
        {comp.preview}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "2px" }}>
          <span style={{ fontSize: "13px", fontWeight: 600 }}>{comp.name}</span>
          <span style={{ fontSize: "9px", padding: "1px 5px", borderRadius: "4px", background: `${comp.color}15`, color: comp.color, fontWeight: 700 }}>{comp.type}</span>
          <span style={{ fontSize: "9px", padding: "1px 5px", borderRadius: "4px", background: "var(--surface-3)", color: "var(--text-muted)", fontWeight: 600 }}>{comp.framework}</span>
        </div>
        <p style={{ fontSize: "11px", color: "var(--text-muted)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{comp.desc}</p>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "14px", flexShrink: 0 }}>
        <span style={{ fontSize: "11px", color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "3px" }}><Star size={10} /> {comp.stars}</span>
        <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>{comp.lines} lines</span>
        <button
          onClick={() => { setCopied(true); setTimeout(() => setCopied(false), 2000); }}
          style={{ display: "flex", alignItems: "center", gap: "4px", padding: "6px 12px", borderRadius: "6px", background: copied ? "rgba(16,185,129,0.1)" : "var(--surface-3)", border: `1px solid ${copied ? "rgba(16,185,129,0.25)" : "var(--border-2)"}`, color: copied ? "#10b981" : "var(--text-secondary)", fontSize: "11px", fontWeight: 600, cursor: "pointer" }}
        >
          {copied ? <><Check size={11} /> Copied</> : <><Copy size={11} /> Copy</>}
        </button>
      </div>
    </div>
  );
}

/* ─── MAIN ─── */
export default function ComponentsPage() {
  const [search, setSearch] = useState("");
  const [activeType, setActiveType] = useState("All");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [sortBy, setSortBy] = useState("stars");

  const filtered = COMPONENTS
    .filter(c => activeType === "All" || c.type === activeType)
    .filter(c =>
      search === "" ||
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.desc.toLowerCase().includes(search.toLowerCase()) ||
      c.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))
    )
    .sort((a, b) => {
      if (sortBy === "stars") return b.stars - a.stars;
      if (sortBy === "views") return b.views - a.views;
      if (sortBy === "lines") return a.lines - b.lines;
      return 0;
    });

  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-content" style={{ background: "var(--surface-0)" }}>
        {/* Header */}
        <div style={{ padding: "24px 28px", borderBottom: "1px solid var(--border-1)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", flexWrap: "wrap" }}>
          <div>
            <h1 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "2px" }}>Component Library</h1>
            <p style={{ fontSize: "13px", color: "var(--text-tertiary)" }}>{COMPONENTS.length} components · Browse, copy, and fork community components</p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", background: "var(--surface-2)", borderRadius: "8px", padding: "7px 12px", border: "1px solid var(--border-2)" }}>
              <Search size={13} color="var(--text-muted)" />
              <input
                type="text"
                placeholder="Search components..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                style={{ background: "none", border: "none", outline: "none", fontSize: "13px", color: "var(--text-primary)", width: "180px" }}
              />
            </div>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              style={{ padding: "7px 12px", borderRadius: "8px", background: "var(--surface-2)", border: "1px solid var(--border-2)", color: "var(--text-secondary)", fontSize: "12px", outline: "none", cursor: "pointer" }}
            >
              <option value="stars">Most Stars</option>
              <option value="views">Most Views</option>
              <option value="lines">Fewest Lines</option>
            </select>
            <div style={{ display: "flex", background: "var(--surface-2)", borderRadius: "8px", border: "1px solid var(--border-2)", overflow: "hidden" }}>
              {([["grid", Grid3x3], ["list", List]] as const).map(([mode, Icon]) => (
                <button key={mode} onClick={() => setViewMode(mode as ViewMode)} style={{ padding: "7px 10px", background: viewMode === mode ? "var(--surface-4)" : "transparent", border: "none", cursor: "pointer", color: viewMode === mode ? "var(--text-primary)" : "var(--text-muted)", transition: "all 0.15s" }}>
                  <Icon size={14} />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Type filter */}
        <div style={{ padding: "12px 28px", borderBottom: "1px solid var(--border-1)", display: "flex", gap: "6px", overflowX: "auto" }}>
          {COMPONENT_TYPES.map(type => (
            <button
              key={type}
              onClick={() => setActiveType(type)}
              style={{
                padding: "5px 12px", borderRadius: "999px", border: `1px solid ${activeType === type ? "rgba(99,102,241,0.4)" : "var(--border-2)"}`,
                background: activeType === type ? "rgba(99,102,241,0.12)" : "transparent",
                color: activeType === type ? "var(--brand-300)" : "var(--text-tertiary)",
                fontSize: "12px", fontWeight: activeType === type ? 600 : 500,
                cursor: "pointer", whiteSpace: "nowrap", transition: "all 0.15s",
              }}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Grid / List */}
        <div style={{ padding: "24px 28px", overflowY: "auto", flex: 1 }}>
          {filtered.length === 0 ? (
            <div style={{ textAlign: "center", padding: "64px 0", color: "var(--text-muted)" }}>
              <Package size={36} style={{ margin: "0 auto 12px", opacity: 0.4 }} />
              <p style={{ fontSize: "15px", marginBottom: "6px" }}>No components found</p>
              <p style={{ fontSize: "13px" }}>Try adjusting your search or filter</p>
            </div>
          ) : viewMode === "grid" ? (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "16px" }}>
              {filtered.map(c => <ComponentCard key={c.id} comp={c} />)}
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {filtered.map(c => <ComponentRow key={c.id} comp={c} />)}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
