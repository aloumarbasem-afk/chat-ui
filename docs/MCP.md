# MCP Integration Plan

Chat UI keeps MCP as a product-level concept instead of hiding it inside settings.

## Runtime Contract

Each MCP server should normalize to:

```ts
type McpServer = {
  id: string;
  name: string;
  scope: "local" | "cloud" | "remote";
  status: "connected" | "local" | "offline" | "needs-auth";
  tools: string[];
  lastSeen: string;
};
```

## UX Contract

- The command strip shows aggregate health.
- The MCP drawer lists server status and available tools.
- The composer can attach enabled MCP servers to the next request.
- Tool results are displayed inline in the assistant execution timeline.
- Sensitive tool runs should create approval rows before execution.

## Adapter Slots

- `src/server/mcp`: server discovery, auth, health checks, and tool schema loading.
- `src/server/tools`: normalized tool invocation and audit trail.
- `src/server/approvals`: approval queue and policy.
- `src/server/artifacts`: files, patches, diffs, and generated outputs.
