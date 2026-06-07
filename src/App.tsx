import { FormEvent, useMemo, useState } from "react";
import { artifacts, mcpServers, runs, timeline, tools, workspaces } from "./runtime/sampleData";
import type { CapabilityStatus, PanelId } from "./runtime/types";

const panelLabels: Record<PanelId, string> = {
  tools: "Tools",
  mcp: "MCP servers",
  runs: "Runs and approvals",
  artifacts: "Artifacts"
};

const panelDescriptions: Record<PanelId, string> = {
  tools: "Run capabilities without making the chat feel like an admin console.",
  mcp: "Attach live context servers to the next agent request.",
  runs: "Approve sensitive actions and inspect completed work.",
  artifacts: "Open files, diffs, notes, and generated outputs only when needed."
};

function cx(...classes: Array<string | false | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function StatusPill({ status }: { status: CapabilityStatus | string }) {
  return <span className={cx("status-pill", `is-${status}`)}>{status.replace("-", " ")}</span>;
}

function Icon({ name }: { name: string }) {
  return (
    <span className="icon" aria-hidden="true">
      {name}
    </span>
  );
}

function App() {
  const [activePanel, setActivePanel] = useState<PanelId>("tools");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [approvalMode, setApprovalMode] = useState(true);
  const [model, setModel] = useState("gpt-4o");
  const [draft, setDraft] = useState(
    "Run the migration, create a test user, and tell me exactly what changed."
  );
  const [sent, setSent] = useState<string[]>([]);

  const panels = useMemo(
    () => [
      { id: "tools" as const, label: "Tools", count: tools.length, icon: "T" },
      { id: "mcp" as const, label: "MCP", count: mcpServers.length, icon: "M" },
      { id: "runs" as const, label: "Runs", count: runs.length, icon: "R" },
      { id: "artifacts" as const, label: "Files", count: artifacts.length, icon: "F" }
    ],
    []
  );

  function togglePanel(panel: PanelId) {
    if (drawerOpen && activePanel === panel) {
      setDrawerOpen(false);
      return;
    }
    setActivePanel(panel);
    setDrawerOpen(true);
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    const value = draft.trim();
    if (!value) return;
    setSent((items) => [...items, value]);
    setDraft("");
  }

  return (
    <main className="app-shell">
      <aside className="space-rail" aria-label="Workspaces">
        <a className="brand" href="/" aria-label="Chat UI home">
          <span>Chat UI</span>
        </a>

        <nav className="space-list" aria-label="Workspace list">
          {workspaces.map((space) => (
            <button key={space.id} className={cx(space.active && "is-active")} title={space.name}>
              {space.short}
            </button>
          ))}
        </nav>

        <div className="rail-bottom">
          <span className="connection-dot" title="Local runtime connected" />
          <button className="avatar-button" title="Account">JD</button>
        </div>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div className="thread-title">
            <p>Acme Platform</p>
            <strong># implement-user-auth</strong>
          </div>

          <label className="command-input">
            <span>Cmd K</span>
            <input placeholder="Search or run a command..." />
          </label>

          <div className="runtime-controls" aria-label="Runtime controls">
            <button><span className="connection-dot" />Local</button>
            <button>Cloud</button>
            <button>Settings</button>
          </div>
        </header>

        <section className="chat-canvas" aria-label="Conversation">
          <div className="thread">
            <article className="message user-message">
              <div className="avatar">JD</div>
              <div className="bubble">
                <div className="meta"><strong>You</strong><span>10:21 AM</span></div>
                <p>
                  Add email/password auth with magic link option. Use Supabase for auth and store
                  profiles in Postgres.
                </p>
              </div>
            </article>

            <article className="message assistant-message">
              <div className="avatar assistant-avatar">C</div>
              <div className="bubble assistant-bubble">
                <div className="meta"><strong>Assistant</strong><span>10:21 AM</span></div>
                <p>
                  I will add Supabase auth, create the profile migration, update config, and run the
                  test path before handing it back.
                </p>

                <div className="timeline" aria-label="Tool timeline">
                  {timeline.map((item) => (
                    <div className="timeline-row" key={item.label}>
                      <span className={cx("status-ring", item.status === "pending" && "is-pending")} />
                      <span>{item.label}</span>
                      <small>{item.detail}</small>
                    </div>
                  ))}
                </div>

                <div className="quiet-result">
                  <div>
                    <strong>Auth shell ready</strong>
                    <span>3 files changed, 1 approval pending</span>
                  </div>
                  <button onClick={() => togglePanel("artifacts")}>Open artifacts</button>
                </div>
              </div>
            </article>

            <article className="message user-message">
              <div className="avatar">JD</div>
              <div className="bubble">
                <div className="meta"><strong>You</strong><span>10:23 AM</span></div>
                <p>Looks good. Run the migration and create a test user.</p>
              </div>
            </article>

            {sent.map((item, index) => (
              <article className="message user-message" key={`${item}-${index}`}>
                <div className="avatar">JD</div>
                <div className="bubble">
                  <div className="meta"><strong>You</strong><span>Now</span></div>
                  <p>{item}</p>
                </div>
              </article>
            ))}
          </div>

          <form className="composer" aria-label="Message composer" onSubmit={submit}>
            <textarea
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              aria-label="Message Assistant"
              placeholder="Message Assistant..."
            />

            <div className="composer-actions">
              <div className="left-actions">
                <select value={model} onChange={(event) => setModel(event.target.value)} aria-label="Model">
                  <option value="gpt-4o">gpt-4o</option>
                  <option value="omni">Omni</option>
                  <option value="local">Local</option>
                </select>
                <button type="button"><Icon name="+" />Attach</button>
                <button type="button" onClick={() => togglePanel("tools")}><Icon name="T" />Tools</button>
                <button type="button" onClick={() => togglePanel("mcp")}><Icon name="M" />MCP</button>
              </div>

              <div className="right-actions">
                <label className="approval-toggle">
                  <input
                    type="checkbox"
                    checked={approvalMode}
                    onChange={(event) => setApprovalMode(event.target.checked)}
                  />
                  <span>Approve gates</span>
                </label>
                <button className="send-button" type="submit"><Icon name=">" />Send</button>
              </div>
            </div>
          </form>
        </section>
      </section>

      <aside className="command-strip" aria-label="Command center">
        {panels.map((panel) => (
          <button
            key={panel.id}
            className={cx(drawerOpen && activePanel === panel.id && "is-active")}
            aria-pressed={drawerOpen && activePanel === panel.id}
            onClick={() => togglePanel(panel.id)}
            title={panel.label}
          >
            <span>{panel.icon}</span>
            <small>{panel.count}</small>
          </button>
        ))}
      </aside>

      {drawerOpen && (
        <section className="command-drawer" aria-label={panelLabels[activePanel]}>
          <header>
            <div>
              <p>Command Center</p>
              <h2>{panelLabels[activePanel]}</h2>
              <span>{panelDescriptions[activePanel]}</span>
            </div>
            <button onClick={() => setDrawerOpen(false)}>Close</button>
          </header>

          {activePanel === "tools" && (
            <div className="drawer-list">
              {tools.map((tool) => (
                <div className="drawer-row" key={tool.name}>
                  <div><strong>{tool.name}</strong><span>{tool.detail}</span></div>
                  <StatusPill status={tool.status} />
                </div>
              ))}
            </div>
          )}

          {activePanel === "mcp" && (
            <div className="drawer-list">
              {mcpServers.map((server) => (
                <div className="drawer-row" key={server.name}>
                  <div><strong>{server.name}</strong><span>{server.scope} / {server.tools} tools</span></div>
                  <StatusPill status={server.status} />
                </div>
              ))}
            </div>
          )}

          {activePanel === "runs" && (
            <div className="drawer-list">
              {runs.map((run) => (
                <div className="drawer-row" key={run.name}>
                  <div><strong>{run.name}</strong><span>{run.detail}</span></div>
                  <StatusPill status={run.status} />
                  <small>{run.time}</small>
                </div>
              ))}
            </div>
          )}

          {activePanel === "artifacts" && (
            <div className="drawer-list">
              {artifacts.map((artifact) => (
                <div className="drawer-row" key={artifact.name}>
                  <div><strong>{artifact.name}</strong><span>{artifact.detail}</span></div>
                  <StatusPill status="connected" />
                  <small>{artifact.delta}</small>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </main>
  );
}

export default App;
