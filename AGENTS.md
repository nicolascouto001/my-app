# Nícolas.couto.ai — AI Assistant (Electron)

## Project Overview
A desktop AI chat application built with **Electron Forge** (v8.1.2, Electron 45.8.2). Features a custom macOS-style titlebar, PIN-lock authentication, local chat persistence, file/image attachments, and streaming responses from any OpenAI-compatible API endpoint.

**Product Name:** `my-app`  
**Author:** Nícolas Couto <nicolascouto910@gmail.com>  
**License:** MIT

---

## Architecture

### Process Model
```
┌─────────────────────────────────────────────────────────────┐
│                      MAIN PROCESS (index.js)                │
│  • BrowserWindow creation (hidden titlebar, 1160×760)       │
│  • IPC handlers: chats, attachments, AI streaming, window   │
│  • File storage: ~/AppData/.../userData/{chats.json,        │
│    attachments/}                                            │
└──────────────────────────┬──────────────────────────────────┘
                           │ contextBridge (preload.js)
           ┌───────────────┼───────────────┐
           ▼               ▼               ▼
      window.chats    window.chat      window.attachments
           │               │               │
           ▼               ▼               ▼
┌─────────────────────────────────────────────────────────────┐
│                    RENDERER (renderer.js)                   │
│  • Auth view (PIN entry, full-screen hero)                  │
│  • App view: sidebar (chat list) + chat area + composer     │
│  • Settings modal (API config, presets, system prompt)      │
│  • State management: chats[], activeId, pendingAttachments  │
│  • Streaming UI with cursor animation                       │
└─────────────────────────────────────────────────────────────┘
```

### Key Files
| File | Purpose |
|------|---------|
| `src/index.js` | Main process: window, IPC, chat/attachment storage, AI streaming |
| `src/preload.js` | Context bridge exposing `window.chats`, `window.chat`, `window.attachments`, `window.win` |
| `src/renderer.js` | All UI logic: auth, chat, sidebar, composer, streaming, settings |
| `src/index.html` | App shell: custom titlebar, auth view, app view, settings modal |
| `src/styles/*.css` | Design system (variables, base, components, layout, titlebar) |
| `forge.config.js` | Electron Forge config: makers, ASAR, Fuses (security hardening) |

---

## Features

### 1. Custom Titlebar (macOS-style)
- **File:** `src/styles/titlebar.css`, `src/index.html#L18-27`
- Glass effect: `backdrop-filter: blur(20px) saturate(140%)`
- Traffic-light buttons (red/yellow/green) with hover tooltips
- Draggable region: `-webkit-app-region: drag`
- IPC: `window:close`, `window:minimize`, `window:maximize`

### 2. PIN Authentication
- **Default PIN:** `0000` (stored in `localStorage.ai_pin`)
- Full-screen auth view with hero image (`assets/auth-aside.webp`)
- Lock button in sidebar returns to auth view
- **Configurable in Settings → App → Security**: 4-digit PIN, leave empty to disable

### 3. Chat Persistence
- **Storage:** `%APPDATA%/my-app/chats.json`
- Schema: `{ activeId, chats: [{ id, title, createdAt, updatedAt, messages[] }] }`
- Auto-save debounced (300ms) + immediate save on critical actions
- Auto-title from first user message (categorized: "Ajuda de código", "Pergunta de matemática", etc.)

### 4. Attachments
- **Dir:** `%APPDATA%/my-app/attachments/`
- File picker (`attachments:pick`), drag-drop, paste large text (>5KB)
- Images: base64 inline (max 15MB, PNG/JPEG/WebP/GIF)
- Text files: inlined (max 100KB, extensões em `TEXT_EXTENSIONS`)
- Binary/oversized: placeholder note in message

### 5. AI Streaming (OpenAI-compatible)
- **Endpoint builder:** normalizes base URL → `/v1/chat/completions`
- Streaming via `fetch` + `ReadableStream` (SSE `data:` lines)
- IPC: `chat:send` (returns `{ok, content, aborted, error}`), `chat:cancel`
- Renderer: `window.chat.onStream(callback)` for token-by-token UI update
- Config: `baseUrl`, `apiKey`, `model`, `systemPrompt` (from localStorage)

### 6. Settings & Presets (Tabbed Modal)
**API Tab:**
- Presets: OpenAI, OpenRouter, Groq, Ollama
- Base URL, API Key, Model inputs
- Validation: baseUrl + model required

**App Tab:**
- **Security**: PIN (4 digits, leave empty to disable)
- **Appearance**: Theme (Dark / Light / System), Accent Color (Default, Emerald, Violet, Amber, Rose, Blue)

### 7. Collapsible Sidebar
- Toggle button in brand area + expand button in chat header
- State persisted in `localStorage.ui_sidebarCollapsed`
- Grid layout switches: `268px 1fr` ↔ `0px 1fr`

---

## Design System (CSS Variables)

```css
/* src/styles/variables.css */
--color-bg: #040b0d;
--color-bg-glow: #081c22;
--color-surface: #081316;
--color-surface-2: #0e1f24;
--color-surface-3: #163038;
--color-border: #1e404b;
--color-border-light: #2d6070;

--color-text: #eefcfb;
--color-text-muted: #93b7ba;
--color-text-dim: #5c8085;

--gradient-primary: linear-gradient(90deg, #06b6d4, #10b981, #84cc16);
--gradient-border: linear-gradient(135deg, #22d3ee, #10b981, #a3e635, #f59e0b, #38bdf8);

--color-primary: #06b6d4;      /* Cyan */
--color-accent: #34d399;       /* Emerald */
--color-danger: #f87171;
--color-success: #4ade80;

--radius-sm: 6px; --radius-md: 10px; --radius-lg: 14px;
--sidebar-width: 268px;
--font-sans: "Inter", system-ui, sans-serif;
--font-mono: "JetBrains Mono", monospace;
```

**Theme support:** `[data-theme="light"]` overrides in `variables.css` for light mode  
**Accent colors:** Runtime-applied via `applyAccent()` in renderer.js (6 presets)  
**Component styles:** `button.css` (`.btn`, `.btn-gradient`, `.btn-ghost`), `card.css`, `form.css`  
**Layout styles:** `app.css` (all UI components), `titlebar.css`, `layout.css` (empty)

---

## IPC Contract

### Main → Renderer (contextBridge)
```js
// preload.js
window.chats = { load: () => Promise, save: (data) => Promise }
window.chat  = { send: (payload) => Promise, cancel: (id) => Promise, onStream: (cb) => cleanupFn }
window.attachments = { pick: () => Promise<AttMeta[]>, attachPaths: (paths[]) => Promise, saveText: (text,name) => Promise, getPathForFile: (file) => string|null }
window.win = { close: (), minimize: (), toggleMaximize: () }
```

### Renderer → Main (ipcMain)
| Channel | Payload | Response |
|---------|---------|----------|
| `chats:load` | — | `{activeId, chats[]}` |
| `chats:save` | `{activeId, chats[]}` | `{ok:true}` |
| `attachments:pick` | — | `AttMeta[]` |
| `attachments:attachPaths` | `string[]` | `AttMeta[]` |
| `attachments:saveText` | `{text,name}` | `AttMeta` |
| `chat:send` | `{requestId, messages[], config{baseUrl,apiKey,model,systemPrompt}}` | `{ok,content,aborted,error}` |
| `chat:stream` (event) | `{requestId, delta}` | — |
| `chat:cancel` | `requestId` | `{ok:true}` |
| `window:close/minimize/maximize` | — | — |

**Attachment metadata (`AttMeta`):**
```ts
{ id: string, name: string, size: number, ext: string, storedName: string }
```

**App Settings (localStorage):**
| Key | Default | Description |
|-----|---------|-------------|
| `ai_pin` | `0000` | 4-digit PIN, empty string disables lock |
| `ai_theme` | `dark` | `dark`, `light`, or `system` |
| `ai_accent` | `default` | `default`, `emerald`, `violet`, `amber`, `rose`, `blue` |

---

## Data Flow: Sending a Message

```
User submits chat-form
    │
    ├─► Validate settings (baseUrl, model)
    ├─► Build user message {role:'user', content, attachments[]}
    ├─► Append to chat.messages, render bubble
    ├─► Append empty assistant message, render streaming bubble
    ├─► window.chat.send({requestId, messages[:-1], config})
    │       │
    │       └─► MAIN: buildApiMessage() for each (reads attachments from disk)
    │           ├─► Images → base64 data URLs
    │           ├─► Text files → inline content
    │           └─► POST /v1/chat/completions (stream=true)
    │
    ├─► window.chat.onStream → append delta to last message, update UI
    ├─► On complete/error/abort: finalize message, update chat.updatedAt
    ├─► Auto-title if first message
    └─► persistChatsNow()
```

---

## Security (Fuses)
`forge.config.js` enables:
- `RunAsNode: false`
- `EnableCookieEncryption: true`
- `EnableNodeOptionsEnvironmentVariable: false`
- `EnableNodeCliInspectArguments: false`
- `EnableEmbeddedAsarIntegrityValidation: true`
- `OnlyLoadAppFromAsar: true`

**ASAR:** Enabled (`packagerConfig.asar: true`)

---

## Scripts
```json
"start": "electron-forge start",
"package": "electron-forge package",
"make": "electron-forge make",
"release": "electron-forge make"
```

---

## Assets
| Path | Use |
|------|-----|
| `src/assets/cpu-ai.svg` | Brand icon (sidebar, titlebar, avatar) |
| `src/assets/auth-aside.webp` | Hero background (auth view) |
| `src/assets/favicon_io/*` | Window icon (favicon.ico) |

---

## Common Extension Points

### Add a new AI preset
```js
// renderer.js PRESETS object
const PRESETS = {
  // ...existing
  myprovider: { baseUrl: 'https://api.myprovider.com/v1', model: 'best-model' },
};
// Add button in index.html: <button data-preset="myprovider">MyProvider</button>
```

### Add attachment type support
- Extend `TEXT_EXTENSIONS` in `index.js`
- Add MIME to `IMAGE_MIMES` for new image formats
- Adjust `MAX_INLINE_BYTES` / `MAX_IMAGE_BYTES`

### Customize titlebar
- Variables in `src/styles/titlebar.css`: `--titlebar-height`, `--titlebar-glass-blur`, `--titlebar-glass-sat`
- Button colors: `.window-control.close/minimize/maximize { background }`

### Theme & Accent (App Settings)
- **Theme**: `applyTheme('dark'|'light'|'system')` — sets `[data-theme]` on `<html>`
- **Accent**: `applyAccent('default'|'emerald'|'violet'|'amber'|'rose'|'blue')` — updates CSS custom properties at runtime
- Persisted in `localStorage.ai_theme` / `localStorage.ai_accent`

### Add keyboard shortcuts
- In `index.js`: `globalShortcut.register()` in `app.whenReady()`
- Or in `renderer.js`: `document.addEventListener('keydown', ...)`

---

## Debugging Tips

1. **DevTools:** `mainWindow.webContents.openDevTools()` in `createWindow()`
2. **IPC logging:** Add `console.log` in `ipcMain.handle` / `ipcMain.on`
3. **Attachment issues:** Check `%APPDATA%/my-app/attachments/` for stored files
4. **Chat storage:** Inspect `%APPDATA%/my-app/chats.json`
5. **Stream not working:** Verify `response.body.getReader()` and SSE parsing in `chat:send`
6. **Titlebar not draggable:** Ensure `-webkit-app-region: drag` on `.titlebar` and `no-drag` on buttons

---

## Known Limitations / Ponytail Comments

- **Single window only** — no multi-window support
- **No markdown rendering** — messages are plain text (`textContent`)
- **No code highlighting** — would need a lib (e.g., `highlight.js`) in renderer
- **PIN stored in localStorage** — not encrypted; fine for local-only app
- **No conversation branching** — linear message array per chat
- **System prompt not sent per-message** — only once at start of request
- **No token counting / context window management** — sends full history
- **Layout CSS empty** — all layout in `app.css`; consider splitting

---

## Quick Start for New Agents

1. Run `npm start` to launch dev mode
2. Enter PIN `0000` (or check `localStorage.ai_pin`)
3. Open Settings (⚙️) → **API tab** → pick preset (e.g., Ollama `http://localhost:11434/v1`, model `llama3.2`)
4. **App tab** → customize PIN, Theme (Dark/Light/System), Accent Color
5. New chat (+) → send message → observe streaming
6. Attach files via 📎 button, drag-drop, or paste large text

---

*Generated for agent context. Update when architecture changes.*