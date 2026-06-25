"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Zap, LayoutDashboard, Upload, Code2, BarChart3,
  Settings, User, Key, CreditCard, Bell, Shield,
  Copy, Check, Trash2, Plus, Eye, EyeOff,
  Globe, Package, LogOut, HelpCircle, Crown, Layers,
  ChevronRight, AlertTriangle, RefreshCw, Download,
  Smartphone, Monitor, Moon, Sun
} from "lucide-react";

/* ─── NAV ─── */
const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: Upload, label: "New Project", href: "/upload" },
  { icon: Layers, label: "Projects", href: "/dashboard" },
  { icon: Code2, label: "Code Editor", href: "/editor" },
  { icon: BarChart3, label: "Analytics", href: "/analytics" },
  { icon: Package, label: "Components", href: "/components" },
];

const BOTTOM_NAV = [
  { icon: HelpCircle, label: "Help & Docs", href: "/docs" },
  { icon: Settings, label: "Settings", href: "/settings", active: true },
];

const SETTINGS_TABS = [
  { id: "profile", icon: User, label: "Profile" },
  { id: "api", icon: Key, label: "API Keys" },
  { id: "billing", icon: CreditCard, label: "Billing & Plan" },
  { id: "notifications", icon: Bell, label: "Notifications" },
  { id: "security", icon: Shield, label: "Security" },
];

const MOCK_API_KEYS = [
  { id: "k1", name: "Production API Key", prefix: "d2c_prod_a1b2", perms: ["read", "generate", "deploy"], lastUsed: "2 hours ago", calls: 1247, active: true },
  { id: "k2", name: "CI/CD Pipeline", prefix: "d2c_ci_c3d4", perms: ["read", "generate"], lastUsed: "1 day ago", calls: 488, active: true },
  { id: "k3", name: "Dev Testing", prefix: "d2c_dev_e5f6", perms: ["read"], lastUsed: "5 days ago", calls: 32, active: false },
];

const FRAMEWORK_OPTIONS = ["React", "Next.js", "Vue 3", "Angular", "Flutter", "HTML/CSS"];
const THEME_OPTIONS = ["dark", "light", "auto"] as const;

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
              padding: "9px 12px", borderRadius: "8px", textDecoration: "none",
              marginBottom: "2px", color: "var(--text-tertiary)",
              fontSize: "13px", fontWeight: 500, transition: "all 0.2s ease",
              border: "1px solid transparent",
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
        <p style={{ fontSize: "11px", color: "var(--text-tertiary)", marginBottom: "10px", lineHeight: 1.5 }}>
          Unlock unlimited generations & all frameworks
        </p>
        <Link href="/pricing" className="btn btn-primary btn-sm" style={{ width: "100%", justifyContent: "center" }}>
          Upgrade — $49/mo
        </Link>
      </div>

      <div style={{ padding: "8px", borderTop: "1px solid var(--border-1)" }}>
        {BOTTOM_NAV.map(item => {
          const Icon = item.icon;
          return (
            <Link key={item.label} href={item.href} style={{
              display: "flex", alignItems: "center", gap: "10px",
              padding: "9px 12px", borderRadius: "8px", textDecoration: "none",
              color: item.active ? "var(--brand-300)" : "var(--text-tertiary)",
              background: item.active ? "rgba(99,102,241,0.1)" : "transparent",
              fontSize: "13px", transition: "all 0.2s ease",
            }}>
              <Icon size={16} /> {item.label}
            </Link>
          );
        })}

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

/* ─── API KEY CARD ─── */
function ApiKeyCard({ keyData, onRevoke }: { keyData: typeof MOCK_API_KEYS[0]; onRevoke: (id: string) => void }) {
  const [copied, setCopied] = useState(false);
  const [visible, setVisible] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(keyData.prefix + "••••••••••••••••");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{
      padding: "16px 20px", borderRadius: "12px",
      background: "var(--surface-2)", border: `1px solid ${keyData.active ? "var(--border-2)" : "rgba(239,68,68,0.2)"}`,
    }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "12px" }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
            <span style={{ fontSize: "14px", fontWeight: 600 }}>{keyData.name}</span>
            <span style={{
              fontSize: "10px", padding: "2px 8px", borderRadius: "999px",
              background: keyData.active ? "rgba(16,185,129,0.1)" : "rgba(239,68,68,0.1)",
              color: keyData.active ? "#10b981" : "#ef4444",
              border: `1px solid ${keyData.active ? "rgba(16,185,129,0.2)" : "rgba(239,68,68,0.2)"}`,
              fontWeight: 600,
            }}>
              {keyData.active ? "Active" : "Inactive"}
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
            <code style={{ fontSize: "12px", fontFamily: "JetBrains Mono, monospace", color: "var(--text-tertiary)", background: "var(--surface-3)", padding: "3px 8px", borderRadius: "5px" }}>
              {visible ? keyData.prefix + "_sk_1234567890abcdef" : keyData.prefix + "••••••••••••••••"}
            </code>
            <button onClick={() => setVisible(!visible)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)", padding: "2px" }}>
              {visible ? <EyeOff size={13} /> : <Eye size={13} />}
            </button>
            <button onClick={handleCopy} style={{ background: "none", border: "none", cursor: "pointer", color: copied ? "#10b981" : "var(--text-muted)", padding: "2px" }}>
              {copied ? <Check size={13} /> : <Copy size={13} />}
            </button>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "8px" }}>
            {keyData.perms.map(p => (
              <span key={p} style={{ fontSize: "10px", padding: "2px 8px", borderRadius: "999px", background: "rgba(99,102,241,0.1)", color: "#818cf8", border: "1px solid rgba(99,102,241,0.2)", fontWeight: 600 }}>
                {p}
              </span>
            ))}
          </div>

          <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>
            Last used {keyData.lastUsed} · {keyData.calls.toLocaleString()} total calls
          </div>
        </div>

        <button
          onClick={() => onRevoke(keyData.id)}
          style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)", color: "#ef4444", padding: "6px 10px", borderRadius: "7px", cursor: "pointer", fontSize: "11px", fontWeight: 600, display: "flex", alignItems: "center", gap: "4px", flexShrink: 0 }}
        >
          <Trash2 size={11} /> Revoke
        </button>
      </div>
    </div>
  );
}

/* ─── MAIN ─── */
export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");
  const [apiKeys, setApiKeys] = useState(MOCK_API_KEYS);
  const [defaultFramework, setDefaultFramework] = useState("React");
  const [defaultTheme, setDefaultTheme] = useState<typeof THEME_OPTIONS[number]>("dark");
  const [notifications, setNotifications] = useState({
    generationComplete: true,
    weeklyDigest: true,
    productUpdates: false,
    marketing: false,
  });
  const [profile, setProfile] = useState({ name: "Jane Doe", email: "jane@acme.com", company: "Acme Inc.", role: "Lead Designer" });
  const [saved, setSaved] = useState(false);

  const handleRevoke = (id: string) => {
    setApiKeys(prev => prev.filter(k => k.id !== id));
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-content" style={{ background: "var(--surface-0)" }}>
        {/* Header */}
        <div style={{ padding: "24px 28px", borderBottom: "1px solid var(--border-1)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <h1 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "2px" }}>Settings</h1>
            <p style={{ fontSize: "13px", color: "var(--text-tertiary)" }}>Manage your account, API keys, and preferences</p>
          </div>
          <button
            onClick={handleSave}
            style={{
              display: "flex", alignItems: "center", gap: "6px",
              padding: "9px 18px", borderRadius: "9px",
              background: saved ? "rgba(16,185,129,0.12)" : "var(--gradient-brand)",
              border: saved ? "1px solid rgba(16,185,129,0.3)" : "none",
              color: saved ? "#10b981" : "white",
              fontSize: "13px", fontWeight: 600, cursor: "pointer",
              transition: "all 0.3s",
            }}
          >
            {saved ? <><Check size={14} /> Saved!</> : <>Save Changes</>}
          </button>
        </div>

        <div style={{ display: "flex", height: "calc(100vh - 89px)" }}>
          {/* Tabs sidebar */}
          <div style={{ width: "200px", borderRight: "1px solid var(--border-1)", padding: "16px 12px", flexShrink: 0 }}>
            {SETTINGS_TABS.map(tab => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    display: "flex", alignItems: "center", gap: "9px",
                    width: "100%", padding: "9px 12px", borderRadius: "8px",
                    border: active ? "1px solid rgba(99,102,241,0.25)" : "1px solid transparent",
                    background: active ? "rgba(99,102,241,0.1)" : "transparent",
                    color: active ? "var(--brand-300)" : "var(--text-tertiary)",
                    fontSize: "13px", fontWeight: active ? 600 : 500,
                    cursor: "pointer", textAlign: "left", marginBottom: "2px",
                    transition: "all 0.2s",
                  }}
                >
                  <Icon size={15} /> {tab.label}
                </button>
              );
            })}
          </div>

          {/* Panel */}
          <div style={{ flex: 1, overflow: "auto", padding: "28px" }}>

            {/* ── Profile ── */}
            {activeTab === "profile" && (
              <div style={{ maxWidth: "560px" }}>
                <h2 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "20px" }}>Profile Information</h2>

                {/* Avatar */}
                <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "28px" }}>
                  <div style={{ width: "64px", height: "64px", borderRadius: "50%", background: "var(--gradient-brand)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px", fontWeight: 700, color: "white", flexShrink: 0 }}>
                    {profile.name.charAt(0)}
                  </div>
                  <div>
                    <button style={{ padding: "7px 14px", borderRadius: "7px", background: "var(--surface-3)", border: "1px solid var(--border-2)", color: "var(--text-secondary)", fontSize: "12px", fontWeight: 600, cursor: "pointer", marginRight: "8px" }}>
                      Upload Photo
                    </button>
                    <button style={{ padding: "7px 14px", borderRadius: "7px", background: "none", border: "1px solid transparent", color: "var(--text-muted)", fontSize: "12px", cursor: "pointer" }}>
                      Remove
                    </button>
                    <p style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "6px" }}>JPG, GIF or PNG. Max 2MB.</p>
                  </div>
                </div>

                {/* Fields */}
                {[
                  { label: "Full Name", key: "name" as const, type: "text" },
                  { label: "Email Address", key: "email" as const, type: "email" },
                  { label: "Company", key: "company" as const, type: "text" },
                  { label: "Role", key: "role" as const, type: "text" },
                ].map(field => (
                  <div key={field.key} style={{ marginBottom: "16px" }}>
                    <label style={{ display: "block", fontSize: "12px", fontWeight: 600, color: "var(--text-secondary)", marginBottom: "6px" }}>
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      value={profile[field.key]}
                      onChange={e => setProfile(prev => ({ ...prev, [field.key]: e.target.value }))}
                      style={{
                        width: "100%", padding: "10px 14px", borderRadius: "8px",
                        background: "var(--surface-2)", border: "1px solid var(--border-2)",
                        color: "var(--text-primary)", fontSize: "14px", outline: "none",
                      }}
                    />
                  </div>
                ))}

                <div style={{ marginTop: "24px", padding: "16px", borderRadius: "10px", background: "var(--surface-2)", border: "1px solid var(--border-2)" }}>
                  <h3 style={{ fontSize: "13px", fontWeight: 600, marginBottom: "12px" }}>Default Generation Preferences</h3>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "11px", color: "var(--text-tertiary)", marginBottom: "6px" }}>Default Framework</label>
                      <select
                        value={defaultFramework}
                        onChange={e => setDefaultFramework(e.target.value)}
                        style={{ width: "100%", padding: "8px 12px", borderRadius: "7px", background: "var(--surface-3)", border: "1px solid var(--border-2)", color: "var(--text-primary)", fontSize: "13px", outline: "none" }}
                      >
                        {FRAMEWORK_OPTIONS.map(f => <option key={f} value={f}>{f}</option>)}
                      </select>
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "11px", color: "var(--text-tertiary)", marginBottom: "6px" }}>UI Theme</label>
                      <select
                        value={defaultTheme}
                        onChange={e => setDefaultTheme(e.target.value as typeof THEME_OPTIONS[number])}
                        style={{ width: "100%", padding: "8px 12px", borderRadius: "7px", background: "var(--surface-3)", border: "1px solid var(--border-2)", color: "var(--text-primary)", fontSize: "13px", outline: "none" }}
                      >
                        {THEME_OPTIONS.map(t => <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ── API Keys ── */}
            {activeTab === "api" && (
              <div style={{ maxWidth: "620px" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
                  <div>
                    <h2 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "4px" }}>API Keys</h2>
                    <p style={{ fontSize: "13px", color: "var(--text-tertiary)" }}>Manage keys for programmatic access to the Design2Code API.</p>
                  </div>
                  <button style={{ display: "flex", alignItems: "center", gap: "6px", padding: "9px 16px", borderRadius: "8px", background: "var(--gradient-brand)", border: "none", color: "white", fontSize: "12px", fontWeight: 600, cursor: "pointer" }}>
                    <Plus size={13} /> Create Key
                  </button>
                </div>

                <div style={{ padding: "12px 16px", borderRadius: "10px", background: "rgba(245,158,11,0.06)", border: "1px solid rgba(245,158,11,0.2)", marginBottom: "20px", display: "flex", gap: "10px", alignItems: "flex-start" }}>
                  <AlertTriangle size={14} color="#f59e0b" style={{ flexShrink: 0, marginTop: "2px" }} />
                  <p style={{ fontSize: "12px", color: "var(--text-secondary)", lineHeight: 1.6 }}>
                    API keys grant full access to your account. Never expose them in client-side code or public repositories. Store them securely in environment variables.
                  </p>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  {apiKeys.map(k => <ApiKeyCard key={k.id} keyData={k} onRevoke={handleRevoke} />)}
                </div>

                <div style={{ marginTop: "24px", padding: "16px", borderRadius: "10px", background: "var(--surface-2)", border: "1px solid var(--border-2)" }}>
                  <h3 style={{ fontSize: "13px", fontWeight: 600, marginBottom: "8px" }}>Usage this billing period</h3>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "6px" }}>
                    <span style={{ fontSize: "12px", color: "var(--text-tertiary)" }}>API Calls Used</span>
                    <span style={{ fontSize: "12px", fontWeight: 600 }}>1,767 / 1,000</span>
                  </div>
                  <div style={{ height: "6px", borderRadius: "999px", background: "var(--surface-4)", overflow: "hidden" }}>
                    <div style={{ height: "100%", width: "100%", background: "linear-gradient(90deg, #6366f1, #ef4444)", borderRadius: "999px" }} />
                  </div>
                  <p style={{ fontSize: "11px", color: "#ef4444", marginTop: "6px" }}>Limit exceeded — <Link href="/pricing" style={{ color: "#818cf8" }}>Upgrade to Pro</Link> for unlimited API calls</p>
                </div>
              </div>
            )}

            {/* ── Billing ── */}
            {activeTab === "billing" && (
              <div style={{ maxWidth: "560px" }}>
                <h2 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "20px" }}>Billing & Plan</h2>

                {/* Current plan */}
                <div style={{ padding: "20px", borderRadius: "14px", background: "rgba(99,102,241,0.08)", border: "1px solid rgba(99,102,241,0.25)", marginBottom: "20px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
                    <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "rgba(99,102,241,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Zap size={15} color="#818cf8" />
                    </div>
                    <div>
                      <div style={{ fontSize: "14px", fontWeight: 700 }}>Starter Plan</div>
                      <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>Free forever</div>
                    </div>
                    <Link href="/pricing" style={{ marginLeft: "auto", padding: "7px 14px", borderRadius: "7px", background: "var(--gradient-brand)", color: "white", textDecoration: "none", fontSize: "12px", fontWeight: 600 }}>
                      Upgrade to Pro
                    </Link>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                    {[
                      { label: "Generations Used", value: "3 / 5" },
                      { label: "Storage Used", value: "240 MB / 1 GB" },
                    ].map(({ label, value }) => (
                      <div key={label} style={{ padding: "10px 14px", borderRadius: "8px", background: "var(--surface-2)" }}>
                        <div style={{ fontSize: "11px", color: "var(--text-muted)", marginBottom: "4px" }}>{label}</div>
                        <div style={{ fontSize: "13px", fontWeight: 600 }}>{value}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ padding: "16px 20px", borderRadius: "12px", background: "var(--surface-2)", border: "1px solid var(--border-2)" }}>
                  <h3 style={{ fontSize: "13px", fontWeight: 600, marginBottom: "12px", color: "var(--text-tertiary)" }}>Billing History</h3>
                  <p style={{ fontSize: "13px", color: "var(--text-muted)", textAlign: "center", padding: "20px 0" }}>No invoices yet — you're on the free plan.</p>
                </div>
              </div>
            )}

            {/* ── Notifications ── */}
            {activeTab === "notifications" && (
              <div style={{ maxWidth: "480px" }}>
                <h2 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "20px" }}>Notification Preferences</h2>
                {[
                  { key: "generationComplete" as const, label: "Generation Complete", desc: "Get notified when your AI pipeline finishes" },
                  { key: "weeklyDigest" as const, label: "Weekly Digest", desc: "Summary of your activity and usage every Monday" },
                  { key: "productUpdates" as const, label: "Product Updates", desc: "New features, improvements, and release notes" },
                  { key: "marketing" as const, label: "Marketing & Promotions", desc: "Special offers, discounts, and tips" },
                ].map(({ key, label, desc }) => (
                  <div key={key} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 0", borderBottom: "1px solid var(--border-1)" }}>
                    <div>
                      <div style={{ fontSize: "14px", fontWeight: 600, marginBottom: "3px" }}>{label}</div>
                      <div style={{ fontSize: "12px", color: "var(--text-tertiary)" }}>{desc}</div>
                    </div>
                    <button
                      onClick={() => setNotifications(prev => ({ ...prev, [key]: !prev[key] }))}
                      style={{
                        width: "40px", height: "22px", borderRadius: "999px",
                        background: notifications[key] ? "var(--brand-500)" : "var(--surface-4)",
                        border: "none", cursor: "pointer", position: "relative",
                        transition: "background 0.2s", flexShrink: 0,
                      }}
                    >
                      <div style={{
                        width: "16px", height: "16px", borderRadius: "50%", background: "white",
                        position: "absolute", top: "3px",
                        left: notifications[key] ? "21px" : "3px",
                        transition: "left 0.2s",
                      }} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* ── Security ── */}
            {activeTab === "security" && (
              <div style={{ maxWidth: "480px" }}>
                <h2 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "20px" }}>Security</h2>

                {[
                  { label: "Change Password", desc: "Update your account password", btn: "Change Password", icon: Shield },
                  { label: "Two-Factor Authentication", desc: "Add an extra layer of security to your account", btn: "Enable 2FA", icon: Smartphone },
                  { label: "Active Sessions", desc: "Manage where you're signed in", btn: "View Sessions", icon: Monitor },
                ].map(({ label, desc, btn, icon: Icon }) => (
                  <div key={label} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 20px", borderRadius: "12px", background: "var(--surface-2)", border: "1px solid var(--border-2)", marginBottom: "10px", gap: "12px" }}>
                    <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                      <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "rgba(99,102,241,0.12)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <Icon size={14} color="#818cf8" />
                      </div>
                      <div>
                        <div style={{ fontSize: "13px", fontWeight: 600, marginBottom: "2px" }}>{label}</div>
                        <div style={{ fontSize: "12px", color: "var(--text-tertiary)" }}>{desc}</div>
                      </div>
                    </div>
                    <button style={{ padding: "7px 14px", borderRadius: "7px", background: "var(--surface-3)", border: "1px solid var(--border-2)", color: "var(--text-secondary)", fontSize: "12px", fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap" }}>
                      {btn}
                    </button>
                  </div>
                ))}

                <div style={{ marginTop: "32px", padding: "16px 20px", borderRadius: "12px", background: "rgba(239,68,68,0.05)", border: "1px solid rgba(239,68,68,0.2)" }}>
                  <h3 style={{ fontSize: "13px", fontWeight: 700, color: "#ef4444", marginBottom: "6px" }}>Danger Zone</h3>
                  <p style={{ fontSize: "12px", color: "var(--text-tertiary)", marginBottom: "14px", lineHeight: 1.6 }}>
                    Permanently delete your account and all associated data. This action cannot be undone.
                  </p>
                  <button style={{ padding: "8px 16px", borderRadius: "7px", background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", color: "#ef4444", fontSize: "12px", fontWeight: 600, cursor: "pointer" }}>
                    Delete Account
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
