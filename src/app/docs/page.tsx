"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Zap, Code2, Copy, Check, ChevronRight, ChevronDown,
  Search, ExternalLink, Book, Terminal, Webhook, Shield,
  Package, Cpu, Globe, ArrowRight, Play, FileCode,
  LayoutDashboard, Upload, BarChart3, Settings, Layers, HelpCircle, LogOut, Crown, Plus
} from "lucide-react";

/* ─── DATA ─── */
const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: Upload, label: "New Project", href: "/upload" },
  { icon: Layers, label: "Projects", href: "/dashboard" },
  { icon: Code2, label: "Code Editor", href: "/editor" },
  { icon: BarChart3, label: "Analytics", href: "/analytics" },
  { icon: Package, label: "Components", href: "/components" },
];

const DOC_SECTIONS = [
  {
    id: "getting-started",
    icon: Play,
    label: "Getting Started",
    items: ["Introduction", "Quick Start", "Authentication", "Your First Generation"],
  },
  {
    id: "api",
    icon: Webhook,
    label: "API Reference",
    items: ["Overview", "Projects", "Upload", "Generate", "Generations", "Components", "Deployments", "API Keys", "Billing", "Analytics"],
  },
  {
    id: "frameworks",
    icon: Code2,
    label: "Frameworks",
    items: ["React", "Next.js", "Vue 3", "Angular", "Flutter", "HTML/CSS"],
  },
  {
    id: "pipeline",
    icon: Cpu,
    label: "AI Pipeline",
    items: ["Vision Analysis", "Token Extraction", "Component Detection", "Code Generation", "Visual Validation"],
  },
  {
    id: "integrations",
    icon: Globe,
    label: "Integrations",
    items: ["Figma Plugin", "GitHub Actions", "VS Code Extension", "Vercel Deploy", "Netlify Deploy"],
  },
  {
    id: "security",
    icon: Shield,
    label: "Security",
    items: ["Data Privacy", "API Key Management", "Rate Limiting", "SSO / SAML"],
  },
];

const CODE_SAMPLES = {
  curl: `curl -X POST https://api.design2code.ai/v1/generate \\
  -H "Authorization: Bearer d2c_your_api_key" \\
  -H "Content-Type: application/json" \\
  -d '{
    "projectId": "proj_abc123",
    "framework": "react",
    "imageUrl": "https://s3.amazonaws.com/d2c/design.png",
    "options": {
      "accessibility": true,
      "responsive": true,
      "typescript": true,
      "tailwind": true
    }
  }'`,
  js: `import { Design2CodeClient } from '@design2code/sdk';

const client = new Design2CodeClient({
  apiKey: process.env.D2C_API_KEY,
});

// Upload an image and start generation
const { generationId } = await client.generate({
  projectId: 'proj_abc123',
  framework: 'react',
  imageUrl: 'https://s3.amazonaws.com/d2c/design.png',
  options: {
    accessibility: true,
    responsive: true,
    typescript: true,
    tailwind: true,
  },
});

// Stream pipeline progress
for await (const event of client.stream(generationId)) {
  if (event.type === 'step_complete') {
    console.log(\`✓ \${event.step} — \${event.durationMs}ms\`);
  }
  if (event.type === 'generation_complete') {
    console.log(\`🎉 Done! Accuracy: \${event.accuracy}%\`);
  }
}`,
  python: `from design2code import Design2CodeClient

client = Design2CodeClient(api_key="d2c_your_api_key")

# Start generation
result = client.generate(
    project_id="proj_abc123",
    framework="react",
    image_url="https://s3.amazonaws.com/d2c/design.png",
    options={
        "accessibility": True,
        "responsive": True,
        "typescript": True,
        "tailwind": True,
    }
)

# Poll for completion
gen = client.wait_for_completion(result.generation_id)
print(f"Accuracy: {gen.validation.overall_accuracy}%")
print(f"Files: {len(gen.generated_files)}")

# Download generated code
client.download_zip(gen.id, "output.zip")`,
};

type LangKey = keyof typeof CODE_SAMPLES;

/* ─── INLINE CODE ─── */
function CodeBlock({ lang, code }: { lang: string; code: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div style={{ borderRadius: "12px", border: "1px solid var(--border-2)", overflow: "hidden", marginBottom: "20px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 16px", background: "var(--surface-3)", borderBottom: "1px solid var(--border-1)" }}>
        <span style={{ fontSize: "11px", fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.5px" }}>{lang}</span>
        <button
          onClick={() => { navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
          style={{ display: "flex", alignItems: "center", gap: "4px", background: "none", border: "none", cursor: "pointer", color: copied ? "#10b981" : "var(--text-muted)", fontSize: "11px", fontWeight: 600 }}
        >
          {copied ? <><Check size={11} /> Copied</> : <><Copy size={11} /> Copy</>}
        </button>
      </div>
      <pre style={{ padding: "16px", margin: 0, fontSize: "12px", fontFamily: "JetBrains Mono, monospace", overflowX: "auto", background: "var(--surface-2)", color: "var(--text-secondary)", lineHeight: 1.7 }}>
        {code}
      </pre>
    </div>
  );
}

/* ─── SIDEBAR ─── */
function AppSidebar() {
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
            <Link key={item.label} href={item.href} style={{ display: "flex", alignItems: "center", gap: "10px", padding: "9px 12px", borderRadius: "8px", textDecoration: "none", marginBottom: "2px", color: "var(--text-tertiary)", fontSize: "13px", fontWeight: 500, transition: "all 0.2s ease", border: "1px solid transparent" }}>
              <Icon size={16} /> {item.label}
            </Link>
          );
        })}
      </nav>
      <div style={{ padding: "8px", borderTop: "1px solid var(--border-1)" }}>
        <Link href="/docs" style={{ display: "flex", alignItems: "center", gap: "10px", padding: "9px 12px", borderRadius: "8px", textDecoration: "none", color: "var(--brand-300)", background: "rgba(99,102,241,0.1)", fontSize: "13px", fontWeight: 600, border: "1px solid rgba(99,102,241,0.2)", marginBottom: "2px" }}>
          <HelpCircle size={16} /> Help & Docs
        </Link>
        <Link href="/settings" style={{ display: "flex", alignItems: "center", gap: "10px", padding: "9px 12px", borderRadius: "8px", textDecoration: "none", color: "var(--text-tertiary)", fontSize: "13px" }}>
          <Settings size={16} /> Settings
        </Link>
      </div>
    </aside>
  );
}

/* ─── DOCS SIDEBAR ─── */
function DocsSidebar({ activeSection, setActiveSection }: { activeSection: string; setActiveSection: (s: string) => void }) {
  const [expanded, setExpanded] = useState<string[]>(["getting-started", "api"]);

  const toggle = (id: string) => {
    setExpanded(prev => prev.includes(id) ? prev.filter(e => e !== id) : [...prev, id]);
  };

  return (
    <div style={{ width: "220px", borderRight: "1px solid var(--border-1)", padding: "16px 0", overflowY: "auto", flexShrink: 0 }}>
      <div style={{ padding: "0 12px 12px", borderBottom: "1px solid var(--border-1)", marginBottom: "8px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "7px", padding: "7px 10px", borderRadius: "7px", background: "var(--surface-2)", border: "1px solid var(--border-2)" }}>
          <Search size={12} color="var(--text-muted)" />
          <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>Search docs...</span>
        </div>
      </div>
      {DOC_SECTIONS.map(section => {
        const Icon = section.icon;
        const isExpanded = expanded.includes(section.id);
        return (
          <div key={section.id} style={{ marginBottom: "2px", padding: "0 8px" }}>
            <button
              onClick={() => toggle(section.id)}
              style={{ width: "100%", display: "flex", alignItems: "center", gap: "8px", padding: "7px 8px", borderRadius: "7px", background: "none", border: "none", color: "var(--text-secondary)", fontSize: "12px", fontWeight: 600, cursor: "pointer", textAlign: "left" }}
            >
              <Icon size={13} color="var(--text-muted)" />
              <span style={{ flex: 1 }}>{section.label}</span>
              {isExpanded ? <ChevronDown size={11} /> : <ChevronRight size={11} />}
            </button>
            {isExpanded && (
              <div style={{ paddingLeft: "12px", paddingBottom: "4px" }}>
                {section.items.map(item => (
                  <button
                    key={item}
                    onClick={() => setActiveSection(`${section.id}/${item}`)}
                    style={{
                      width: "100%", display: "block", padding: "5px 8px", borderRadius: "5px",
                      background: activeSection === `${section.id}/${item}` ? "rgba(99,102,241,0.1)" : "transparent",
                      border: "none", cursor: "pointer", fontSize: "12px", textAlign: "left",
                      color: activeSection === `${section.id}/${item}` ? "var(--brand-300)" : "var(--text-tertiary)",
                      fontWeight: activeSection === `${section.id}/${item}` ? 600 : 400,
                      transition: "all 0.15s",
                    }}
                  >
                    {item}
                  </button>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ─── MAIN ─── */
export default function DocsPage() {
  const [activeSection, setActiveSection] = useState("getting-started/Quick Start");
  const [activeCodeLang, setActiveCodeLang] = useState<LangKey>("js");

  return (
    <div className="app-shell">
      <AppSidebar />
      <main className="main-content" style={{ background: "var(--surface-0)", display: "flex", flexDirection: "column" }}>
        {/* Top bar */}
        <div style={{ padding: "16px 24px", borderBottom: "1px solid var(--border-1)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", color: "var(--text-muted)" }}>
            <Book size={13} />
            <span>Documentation</span>
            <ChevronRight size={11} />
            <span style={{ color: "var(--text-secondary)" }}>{activeSection.split("/").join(" → ")}</span>
          </div>
          <a href="https://github.com/design2code" target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "5px", fontSize: "12px", color: "var(--text-tertiary)", textDecoration: "none" }}>
            <ExternalLink size={11} /> View on GitHub
          </a>
        </div>

        <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
          <DocsSidebar activeSection={activeSection} setActiveSection={setActiveSection} />

          {/* Content */}
          <div style={{ flex: 1, overflowY: "auto", padding: "36px 40px", maxWidth: "820px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "11px", color: "var(--text-muted)", marginBottom: "20px" }}>
              {activeSection.split("/").map((part, i, arr) => (
                <span key={part} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  {part}{i < arr.length - 1 && <ChevronRight size={10} />}
                </span>
              ))}
            </div>

            <h1 style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 800, marginBottom: "12px" }}>
              Quick Start
            </h1>
            <p style={{ fontSize: "15px", color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: "28px" }}>
              Get your first design converted to code in under 2 minutes. This guide walks you through uploading a design, triggering the AI pipeline, and downloading your generated code.
            </p>

            {/* Prerequisites */}
            <div style={{ padding: "16px 20px", borderRadius: "10px", background: "rgba(99,102,241,0.06)", border: "1px solid rgba(99,102,241,0.2)", marginBottom: "28px" }}>
              <h3 style={{ fontSize: "13px", fontWeight: 700, color: "#818cf8", marginBottom: "8px" }}>Prerequisites</h3>
              {["A Design2Code account (free at design2code.ai)", "An API key from Settings → API Keys", "A design file (PNG, JPG, Figma URL, or sketch)"].map(item => (
                <div key={item} style={{ display: "flex", gap: "8px", marginBottom: "5px", fontSize: "13px", color: "var(--text-secondary)" }}>
                  <Check size={13} color="#818cf8" style={{ flexShrink: 0, marginTop: "2px" }} />
                  {item}
                </div>
              ))}
            </div>

            {/* Steps */}
            {[
              {
                step: "1", title: "Install the SDK",
                desc: "Install the official Design2Code SDK for your runtime:",
                code: "npm install @design2code/sdk\n# or\nyarn add @design2code/sdk\n# or\npip install design2code  # Python",
                lang: "bash",
              },
              {
                step: "2", title: "Set your API key",
                desc: "Add your API key to your environment variables:",
                code: "# .env.local\nD2C_API_KEY=d2c_your_key_here",
                lang: "bash",
              },
            ].map(({ step, title, desc, code, lang }) => (
              <div key={step} style={{ marginBottom: "28px" }}>
                <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                  <div style={{ width: "26px", height: "26px", borderRadius: "50%", background: "rgba(99,102,241,0.15)", border: "1px solid rgba(99,102,241,0.3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: 700, color: "#818cf8", flexShrink: 0, marginTop: "2px" }}>{step}</div>
                  <div style={{ flex: 1 }}>
                    <h2 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "6px" }}>{title}</h2>
                    <p style={{ fontSize: "13px", color: "var(--text-secondary)", marginBottom: "12px" }}>{desc}</p>
                    <CodeBlock lang={lang} code={code} />
                  </div>
                </div>
              </div>
            ))}

            {/* Step 3 - multi-lang */}
            <div style={{ marginBottom: "36px" }}>
              <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                <div style={{ width: "26px", height: "26px", borderRadius: "50%", background: "rgba(99,102,241,0.15)", border: "1px solid rgba(99,102,241,0.3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: 700, color: "#818cf8", flexShrink: 0, marginTop: "2px" }}>3</div>
                <div style={{ flex: 1 }}>
                  <h2 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "6px" }}>Run your first generation</h2>
                  <p style={{ fontSize: "13px", color: "var(--text-secondary)", marginBottom: "12px" }}>
                    Use the API to upload a design and start the generation pipeline:
                  </p>
                  {/* Language tabs */}
                  <div style={{ display: "flex", gap: "2px", marginBottom: "0", background: "var(--surface-3)", borderRadius: "8px 8px 0 0", padding: "6px 6px 0", borderBottom: "none", border: "1px solid var(--border-2)", borderBottomColor: "transparent" }}>
                    {(["curl", "js", "python"] as LangKey[]).map(lang => (
                      <button
                        key={lang}
                        onClick={() => setActiveCodeLang(lang)}
                        style={{
                          padding: "6px 14px", borderRadius: "6px 6px 0 0", border: "none",
                          cursor: "pointer", fontSize: "11px", fontWeight: 600,
                          background: activeCodeLang === lang ? "var(--surface-2)" : "transparent",
                          color: activeCodeLang === lang ? "var(--text-primary)" : "var(--text-muted)",
                          transition: "all 0.15s",
                        }}
                      >
                        {lang === "js" ? "JavaScript" : lang === "curl" ? "cURL" : "Python"}
                      </button>
                    ))}
                  </div>
                  <div style={{ borderRadius: "0 8px 8px 8px", border: "1px solid var(--border-2)", overflow: "hidden" }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", padding: "8px 14px", background: "var(--surface-3)", borderBottom: "1px solid var(--border-1)" }}>
                      <button
                        onClick={() => navigator.clipboard.writeText(CODE_SAMPLES[activeCodeLang])}
                        style={{ display: "flex", alignItems: "center", gap: "4px", background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)", fontSize: "11px" }}
                      >
                        <Copy size={11} /> Copy
                      </button>
                    </div>
                    <pre style={{ padding: "16px", margin: 0, fontSize: "12px", fontFamily: "JetBrains Mono, monospace", overflowX: "auto", background: "var(--surface-2)", color: "var(--text-secondary)", lineHeight: 1.7 }}>
                      {CODE_SAMPLES[activeCodeLang]}
                    </pre>
                  </div>
                </div>
              </div>
            </div>

            {/* Response */}
            <h2 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "10px" }}>API Response</h2>
            <CodeBlock lang="json" code={`{
  "success": true,
  "data": {
    "_id": "gen_abc123",
    "status": "completed",
    "framework": "react",
    "validation": {
      "overallAccuracy": 98.7,
      "pixelDiffScore": 99.2,
      "layoutScore": 98.1,
      "colorScore": 99.4,
      "passed": true,
      "attempts": 1
    },
    "generatedFiles": [
      { "name": "App.tsx", "path": "/src/App.tsx", "linesOfCode": 47, "sizeBytes": 1280 },
      { "name": "Navbar.tsx", "path": "/src/components/Navbar.tsx", "linesOfCode": 142 },
      { "name": "HeroSection.tsx", "path": "/src/components/HeroSection.tsx", "linesOfCode": 88 }
    ],
    "exportUrl": "https://s3.amazonaws.com/d2c/exports/gen_abc123.zip"
  },
  "requestId": "req_xyz789",
  "timestamp": "2024-01-15T10:30:00.000Z"
}`} />

            {/* Next steps */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px", marginTop: "12px" }}>
              {[
                { title: "API Reference", desc: "Full endpoint documentation", icon: Webhook, href: "#api" },
                { title: "Framework Guides", desc: "React, Vue, Flutter & more", icon: Code2, href: "#frameworks" },
                { title: "Integrations", desc: "CI/CD, Figma, VS Code", icon: Globe, href: "#integrations" },
              ].map(({ title, desc, icon: Icon, href }) => (
                <button
                  key={title}
                  onClick={() => setActiveSection(`api/${title}`)}
                  style={{ display: "flex", gap: "10px", padding: "14px", borderRadius: "10px", background: "var(--surface-1)", border: "1px solid var(--border-2)", cursor: "pointer", textAlign: "left", transition: "border-color 0.2s" }}
                >
                  <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "rgba(99,102,241,0.1)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Icon size={14} color="#818cf8" />
                  </div>
                  <div>
                    <div style={{ fontSize: "12px", fontWeight: 600, color: "var(--text-primary)", marginBottom: "2px" }}>{title}</div>
                    <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>{desc}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
