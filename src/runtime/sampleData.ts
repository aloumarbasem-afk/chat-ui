import type { Artifact, McpServer, RunItem, TimelineItem, ToolCapability, Workspace } from "./types";

export const workspaces: Workspace[] = [
  { id: "acme", name: "Acme Platform", short: "A", active: true },
  { id: "web", name: "Web App", short: "W" },
  { id: "api", name: "API", short: "P" },
  { id: "data", name: "Data", short: "D" }
];

export const tools: ToolCapability[] = [
  { name: "Browser", detail: "Research, inspect, automate", status: "local" },
  { name: "GitHub", detail: "Repos, issues, pull requests", status: "connected" },
  { name: "Shell", detail: "Commands behind approval gates", status: "local" },
  { name: "File Search", detail: "Read and search project context", status: "connected" },
  { name: "Vercel", detail: "Deployments, logs, domains", status: "connected" },
  { name: "Supabase", detail: "Auth, SQL, tables", status: "connected" }
];

export const mcpServers: McpServer[] = [
  { name: "Filesystem", scope: "local", status: "connected", tools: 12 },
  { name: "GitHub", scope: "cloud", status: "connected", tools: 18 },
  { name: "Postgres", scope: "cloud", status: "connected", tools: 8 },
  { name: "MCP Registry", scope: "remote", status: "local", tools: 4 },
  { name: "Redis", scope: "cloud", status: "offline", tools: 0 }
];

export const runs: RunItem[] = [
  { name: "Create migration", detail: "profiles.sql", status: "pending", time: "10:21" },
  { name: "Update config", detail: "supabase/config.toml", status: "approved", time: "10:22" },
  { name: "Run tests", detail: "npm run test", status: "done", time: "10:23" }
];

export const artifacts: Artifact[] = [
  { name: "auth.ts", detail: "src/lib/auth.ts", delta: "+142 -0" },
  { name: "profiles.sql", detail: "supabase/migrations", delta: "+38 -0" },
  { name: "README.md", detail: "setup notes", delta: "+12 -2" }
];

export const timeline: TimelineItem[] = [
  { label: "Plan created", detail: "4 steps", status: "done" },
  { label: "Docs searched", detail: "supabase auth", status: "done" },
  { label: "Migration drafted", detail: "profiles.sql", status: "approved" },
  { label: "Auth flow ready", detail: "pending run", status: "pending" }
];
