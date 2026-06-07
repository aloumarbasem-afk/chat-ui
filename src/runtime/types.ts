export type PanelId = "tools" | "mcp" | "runs" | "artifacts";

export type CapabilityStatus = "connected" | "local" | "offline" | "pending" | "approved" | "done";

export type Workspace = {
  id: string;
  name: string;
  short: string;
  active?: boolean;
};

export type ToolCapability = {
  name: string;
  detail: string;
  status: CapabilityStatus;
};

export type McpServer = {
  name: string;
  scope: "local" | "cloud" | "remote";
  status: CapabilityStatus;
  tools: number;
};

export type RunItem = {
  name: string;
  detail: string;
  status: CapabilityStatus;
  time: string;
};

export type Artifact = {
  name: string;
  detail: string;
  delta: string;
};

export type TimelineItem = {
  label: string;
  detail: string;
  status: CapabilityStatus;
};
