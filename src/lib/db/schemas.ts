/**
 * Design2Code AI — MongoDB Schemas
 * Full database model definitions using Mongoose-style schemas
 */

// ═══════════════════════════════════════════════════════
// USER SCHEMA
// ═══════════════════════════════════════════════════════
export interface IUser {
  _id: string;
  clerkId: string;           // Clerk auth provider ID
  email: string;
  name: string;
  avatarUrl?: string;
  plan: "free" | "pro" | "enterprise";
  stripeCustomerId?: string;
  stripeSubscriptionId?: string;
  usage: {
    generationsUsed: number;    // this billing period
    generationsLimit: number;   // 5 (free), unlimited (pro)
    storageUsedBytes: number;
    storageLimitBytes: number;  // 1GB (free), 10GB (pro), 100GB (enterprise)
    apiCallsUsed: number;
    apiCallsLimit: number;
  };
  settings: {
    defaultFramework: "react" | "nextjs" | "vue" | "angular" | "flutter" | "html";
    defaultTheme: "dark" | "light" | "auto";
    emailNotifications: boolean;
  };
  createdAt: Date;
  updatedAt: Date;
}

// ═══════════════════════════════════════════════════════
// PROJECT SCHEMA
// ═══════════════════════════════════════════════════════
export type ProjectSource = "figma_url" | "figma_export" | "screenshot" | "mobile_screenshot" | "wireframe" | "sketch" | "canva" | "mockup";
export type ProjectStatus = "pending" | "analyzing" | "generating" | "validating" | "completed" | "failed";

export interface IProject {
  _id: string;
  userId: string;              // ref: User
  name: string;
  description?: string;
  source: ProjectSource;
  sourceUrl?: string;          // Figma URL if applicable
  originalImageUrl: string;    // S3 URL of uploaded design
  thumbnailUrl?: string;       // S3 URL of generated thumbnail
  status: ProjectStatus;
  framework: string;
  tags: string[];
  isPublic: boolean;
  generationIds: string[];     // ref: Generation[]
  latestGenerationId?: string;
  analytics: {
    viewCount: number;
    exportCount: number;
    cloneCount: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

// ═══════════════════════════════════════════════════════
// GENERATION SCHEMA
// ═══════════════════════════════════════════════════════
export interface IPipelineStep {
  name: string;
  status: "pending" | "running" | "completed" | "failed";
  startedAt?: Date;
  completedAt?: Date;
  durationMs?: number;
  output?: Record<string, unknown>;
  error?: string;
  logs: string[];
}

export interface IDesignTokens {
  colors: Array<{ name: string; hex: string; usage: string }>;
  typography: {
    fonts: string[];
    sizes: string[];
    weights: number[];
    lineHeights: string[];
  };
  spacing: string[];
  borderRadius: string[];
  shadows: string[];
  breakpoints: { mobile: number; tablet: number; desktop: number };
}

export interface IDetectedComponent {
  id: string;
  type: "navbar" | "hero" | "card" | "button" | "form" | "input" | "modal" | "sidebar" | "footer" | "section" | "icon" | "image" | "text" | "other";
  name: string;
  bounds: { x: number; y: number; width: number; height: number };
  children: string[];          // component IDs
  props: Record<string, unknown>;
  confidence: number;          // 0-1
}

export interface IGeneratedFile {
  name: string;
  path: string;
  language: "tsx" | "ts" | "css" | "json" | "html" | "vue" | "dart";
  content: string;
  linesOfCode: number;
  sizeBytes: number;
}

export interface IGeneration {
  _id: string;
  projectId: string;           // ref: Project
  userId: string;              // ref: User
  version: number;             // increments on regeneration
  framework: "react" | "nextjs" | "vue" | "angular" | "flutter" | "html";
  aiModel: "gpt-4o" | "gemini-pro-vision" | "claude-3-5-sonnet";
  pipeline: {
    steps: IPipelineStep[];
    startedAt: Date;
    completedAt?: Date;
    totalDurationMs?: number;
  };
  designTokens?: IDesignTokens;
  detectedComponents?: IDetectedComponent[];
  generatedFiles: IGeneratedFile[];
  validation: {
    renderedScreenshotUrl?: string;
    pixelDiffScore?: number;         // 0-100 (100 = identical)
    layoutScore?: number;
    colorScore?: number;
    spacingScore?: number;
    overallAccuracy?: number;
    passed: boolean;
    attempts: number;
  };
  exportUrl?: string;                // S3 URL of exported ZIP
  status: "pending" | "running" | "completed" | "failed";
  error?: string;
  createdAt: Date;
  updatedAt: Date;
}

// ═══════════════════════════════════════════════════════
// COMPONENT SCHEMA (Reusable component library)
// ═══════════════════════════════════════════════════════
export interface IComponent {
  _id: string;
  userId: string;
  generationId: string;
  name: string;
  type: IDetectedComponent["type"];
  description?: string;
  previewImageUrl?: string;
  code: string;
  language: string;
  framework: string;
  props: Array<{
    name: string;
    type: string;
    required: boolean;
    defaultValue?: unknown;
  }>;
  tags: string[];
  isPublic: boolean;
  usageCount: number;
  stars: number;
  createdAt: Date;
  updatedAt: Date;
}

// ═══════════════════════════════════════════════════════
// DEPLOYMENT SCHEMA
// ═══════════════════════════════════════════════════════
export type DeploymentProvider = "vercel" | "netlify";
export type DeploymentStatus = "pending" | "building" | "deployed" | "failed";

export interface IDeployment {
  _id: string;
  userId: string;
  projectId: string;
  generationId: string;
  provider: DeploymentProvider;
  status: DeploymentStatus;
  deploymentUrl?: string;
  deploymentId?: string;      // Vercel/Netlify deployment ID
  buildLogs: string[];
  error?: string;
  createdAt: Date;
  updatedAt: Date;
}

// ═══════════════════════════════════════════════════════
// API KEY SCHEMA
// ═══════════════════════════════════════════════════════
export interface IApiKey {
  _id: string;
  userId: string;
  name: string;
  keyHash: string;             // bcrypt hash of the key
  prefix: string;              // first 8 chars for display (e.g., "d2c_abc1")
  permissions: Array<"read" | "generate" | "deploy">;
  lastUsedAt?: Date;
  callCount: number;
  isActive: boolean;
  expiresAt?: Date;
  createdAt: Date;
}

// ═══════════════════════════════════════════════════════
// ANALYTICS EVENT SCHEMA
// ═══════════════════════════════════════════════════════
export interface IAnalyticsEvent {
  _id: string;
  userId?: string;
  sessionId: string;
  event: "page_view" | "upload" | "generation_start" | "generation_complete" | "export" | "deploy" | "signup" | "upgrade";
  properties: Record<string, unknown>;
  userAgent: string;
  ip: string;
  timestamp: Date;
}
