# Chat UI

A minimal but powerful agent chat workspace for tools, MCP servers, approvals, and artifacts.

This branch turns the Hugging Face Chat UI fork into Bas' own product direction: chat-first, calmer by default, and ready for real tool adapters.

## Product Decision

- Keep the main screen as a focused chat canvas.
- Move tools, MCP servers, runs, approvals, and artifacts into a compact command center.
- Show tool execution inline as a quiet timeline.
- Keep artifacts expandable instead of flooding the default view with code previews.
- Make the demo shell open without backend credentials, then wire real adapters behind the same surface.

## Run

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Google Stitch

Google Stitch can be used as an external design generator and DESIGN.md workflow source. I did not have an authenticated Stitch connector in this Codex session, so this repo includes a Stitch-ready `DESIGN.md` that captures the system and can be imported or reused later.
