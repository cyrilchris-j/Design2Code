/**
 * Design2Code AI — API Architecture
 * Express REST API routes, middleware, and service layer
 */

// ═══════════════════════════════════════════════════════
// BASE URL: https://api.design2code.ai/v1
// ═══════════════════════════════════════════════════════

// ─── AUTHENTICATION ───
// All protected routes require: Authorization: Bearer <clerk_jwt>
// API key routes require: X-API-Key: <d2c_key>

export const API_ROUTES = {
  // ── Auth / Users ──
  "GET  /auth/me":                    "Get current user profile",
  "PUT  /auth/me":                    "Update user profile",
  "GET  /auth/usage":                 "Get usage stats for current period",

  // ── Projects ──
  "GET  /projects":                   "List user projects (paginated)",
  "POST /projects":                   "Create new project",
  "GET  /projects/:id":               "Get project details",
  "PUT  /projects/:id":               "Update project name/tags",
  "DELETE /projects/:id":             "Delete project + all generations",

  // ── Upload ──
  "POST /upload/presign":             "Get S3 presigned upload URL",
  "POST /upload/figma":               "Import from Figma URL (triggers analysis)",

  // ── AI Pipeline ──
  "POST /generate":                   "Start AI generation pipeline",
  "GET  /generate/:generationId":     "Get generation status + logs (SSE)",
  "POST /generate/:generationId/retry": "Retry failed generation",

  // ── Generations ──
  "GET  /projects/:id/generations":   "List all generations for a project",
  "GET  /generations/:id":            "Get generation details + files",
  "GET  /generations/:id/files":      "Get all generated files",
  "GET  /generations/:id/export":     "Download ZIP of generated code",
  "GET  /generations/:id/diff":       "Get visual diff report",

  // ── Design Tokens ──
  "GET  /generations/:id/tokens":     "Get extracted design tokens",

  // ── Components ──
  "GET  /components":                 "List user's component library",
  "GET  /components/:id":             "Get component code",
  "POST /components/:id/fork":        "Fork a public component",
  "PUT  /components/:id":             "Update component metadata",
  "DELETE /components/:id":           "Delete component",

  // ── Deployments ──
  "POST /deployments":                "Deploy to Vercel/Netlify",
  "GET  /deployments/:id":            "Get deployment status",
  "GET  /projects/:id/deployments":   "List project deployments",

  // ── API Keys ──
  "GET  /api-keys":                   "List user API keys",
  "POST /api-keys":                   "Create new API key",
  "DELETE /api-keys/:id":             "Revoke API key",

  // ── Billing ──
  "GET  /billing/plans":              "Get all pricing plans",
  "POST /billing/checkout":           "Create Stripe checkout session",
  "POST /billing/portal":             "Get Stripe customer portal URL",
  "POST /billing/webhook":            "Stripe webhook endpoint (public)",

  // ── Analytics ──
  "GET  /analytics/overview":         "Get overview metrics",
  "GET  /analytics/generations":      "Generations over time",
  "GET  /analytics/accuracy":         "Accuracy trend",
  "GET  /analytics/frameworks":       "Framework distribution",

  // ── Admin ──
  "GET  /admin/users":                "List all users (admin only)",
  "GET  /admin/stats":                "Platform-wide stats",
} as const;

// ─── MIDDLEWARE STACK ───
export const MIDDLEWARE = [
  "helmet()                // Security headers",
  "cors(corsOptions)       // CORS with allowlist",
  "rateLimit(limits)       // Redis-backed rate limiting",
  "compression()           // Gzip responses",
  "express.json()          // JSON body parsing",
  "requestLogger()         // Winston + correlation ID",
  "clerkMiddleware()       // JWT verification",
  "usageLimiter()          // Enforce plan limits",
] as const;

// ─── RATE LIMITS ───
export const RATE_LIMITS = {
  free: {
    global: "100 req/15min",
    generate: "5 req/hour",
    upload: "10 req/hour",
  },
  pro: {
    global: "1000 req/15min",
    generate: "60 req/hour",
    upload: "100 req/hour",
  },
  enterprise: {
    global: "10000 req/15min",
    generate: "unlimited",
    upload: "unlimited",
  },
} as const;

// ─── AI PIPELINE SERVICE ───
export interface GenerationRequest {
  projectId: string;
  framework: "react" | "nextjs" | "vue" | "angular" | "flutter" | "html";
  imageUrl: string;          // S3 URL
  figmaUrl?: string;
  options: {
    accessibility: boolean;
    responsive: boolean;
    darkMode: boolean;
    typescript: boolean;
    tailwind: boolean;
  };
}

// Pipeline execution order
export const PIPELINE_STAGES = [
  {
    id: "vision_analysis",
    name: "Computer Vision Analysis",
    models: ["gpt-4o-vision", "gemini-pro-vision"],
    timeout: 30_000,
    retries: 2,
  },
  {
    id: "token_extraction",
    name: "Design Token Extraction",
    models: ["claude-3-5-sonnet"],
    timeout: 20_000,
    retries: 1,
  },
  {
    id: "component_detection",
    name: "Component Detection",
    models: ["gpt-4o"],
    timeout: 25_000,
    retries: 2,
  },
  {
    id: "design_system_gen",
    name: "Design System Generation",
    models: ["claude-3-5-sonnet"],
    timeout: 15_000,
    retries: 1,
  },
  {
    id: "code_generation",
    name: "Code Generation",
    models: ["gpt-4o", "claude-3-5-sonnet"],
    timeout: 60_000,
    retries: 3,
  },
  {
    id: "visual_validation",
    name: "Visual Validation",
    engine: "puppeteer + pixelmatch",
    targetAccuracy: 98,
    maxAttempts: 5,
    timeout: 45_000,
  },
] as const;

// ─── ERROR CODES ───
export const ERROR_CODES = {
  // Auth
  UNAUTHORIZED: { code: 401, message: "Authentication required" },
  FORBIDDEN: { code: 403, message: "Insufficient permissions" },
  API_KEY_INVALID: { code: 401, message: "Invalid or expired API key" },

  // Resource
  NOT_FOUND: { code: 404, message: "Resource not found" },
  CONFLICT: { code: 409, message: "Resource already exists" },

  // Validation
  VALIDATION_ERROR: { code: 422, message: "Invalid request data" },
  FILE_TOO_LARGE: { code: 413, message: "File exceeds 25MB limit" },
  UNSUPPORTED_FORMAT: { code: 415, message: "Unsupported file format" },

  // Plan limits
  GENERATION_LIMIT_EXCEEDED: { code: 429, message: "Monthly generation limit reached. Upgrade to Pro." },
  STORAGE_LIMIT_EXCEEDED: { code: 429, message: "Storage limit reached. Upgrade to increase." },

  // Pipeline
  PIPELINE_TIMEOUT: { code: 504, message: "AI pipeline timed out. Please retry." },
  PIPELINE_FAILED: { code: 500, message: "Generation failed. Our team has been notified." },
  LOW_ACCURACY: { code: 422, message: "Could not achieve 98%+ accuracy. Design may be too complex." },

  // AI
  AI_QUOTA_EXCEEDED: { code: 503, message: "AI service temporarily unavailable. Please retry." },
  FIGMA_ACCESS_DENIED: { code: 403, message: "Cannot access Figma file. Check sharing permissions." },
} as const;

// ─── RESPONSE ENVELOPE ───
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: unknown;
  };
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
    cursor?: string;
  };
  requestId: string;
  timestamp: string;
}

// ─── SSE EVENTS (Generation streaming) ───
export type SSEEvent =
  | { type: "step_start"; step: string; message: string }
  | { type: "step_log"; step: string; log: string }
  | { type: "step_complete"; step: string; durationMs: number }
  | { type: "step_error"; step: string; error: string }
  | { type: "generation_complete"; accuracy: number; fileCount: number }
  | { type: "generation_failed"; error: string }
  | { type: "heartbeat" };
