# Chat UI Design Rules

This file is intentionally compatible with the DESIGN.md workflow now used by Google Stitch and other AI design tools.

## Product Shape

Chat UI is a calm agent workspace. The default screen is chat-first. Tools, MCP servers, approvals, and artifacts stay available through a compact command center instead of permanent admin sidebars.

## Layout

- Left rail: 64 px icon rail for spaces, local status, and user account.
- Main canvas: chat thread, execution timeline, and composer.
- Right rail: 56 px command strip with Tools, MCP, Runs, and Artifacts.
- Command drawer: opens over the right side only when needed; it should never feel like a full second dashboard.
- Mobile: left rail collapses into top status, command drawer becomes a bottom sheet.

## Visual System

- Background: `#f7f9fb`
- Surface: `#ffffff`
- Raised surface: `#fbfcfd`
- Text: `#172026`
- Muted text: `#66737d`
- Border: `#dfe6ec`
- Accent: `#089f9a`
- Positive: `#16a34a`
- Warning: `#b7791f`
- Radius: 8 px maximum for controls and panels.
- Shadow: use only one soft shadow for overlays, never for every row.

## UX Rules

- Do not show every capability by default.
- Keep the composer powerful: model, attachments, tools, MCP, approval mode, send.
- Prefer chips and short status rows over large cards.
- Tool calls should appear as a quiet execution timeline inside the assistant message.
- Artifacts should appear as expandable rows, not code previews by default.
- Approval states are first-class, but should not interrupt reading unless action is required.

## Stitch Note

Google Stitch is useful here as an external UI design generator and DESIGN.md importer/exporter. This session does not expose an authenticated Stitch MCP connector, so the repo carries the Stitch-ready design rules directly in this file.
