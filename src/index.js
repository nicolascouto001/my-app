const { app, BrowserWindow, Menu, ipcMain, dialog } = require('electron');
const path = require('node:path');
const fs = require('node:fs/promises');
const crypto = require('node:crypto');

if (require('electron-squirrel-startup')) {
  app.quit();
}

const activeRequests = new Map();

const createWindow = () => {
  const isMac = process.platform === 'darwin';

  const mainWindow = new BrowserWindow({
    width: 1160,
    height: 760,
    minWidth: 820,
    minHeight: 560,
    title: 'Nícolas.ai — AI Assistant',
    backgroundColor: '#0b0914',
    titleBarStyle: 'hidden',
    icon: path.join(__dirname, 'assets/favicon_io', 'favicon.ico'), // <-- AQUI
    show: true, // mostrar após carregar
    webPreferences: {
      sandbox: false,
      preload: path.join(__dirname, 'preload.js'),
    },
  });

  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
    mainWindow.webContents.openDevTools(); // Auto-open DevTools for debugging
  });
  mainWindow.loadFile(path.join(__dirname, 'index.html'));
  Menu.setApplicationMenu(null);

};


// ---------- Chats storage ----------
const chatsFile = () => path.join(app.getPath('userData'), 'chats.json');

async function readChats() {
  try {
    const raw = await fs.readFile(chatsFile(), 'utf-8');
    const data = JSON.parse(raw);
    return {
      activeId: data?.activeId || null,
      chats: Array.isArray(data?.chats) ? data.chats : [],
    };
  } catch {
    return { activeId: null, chats: [] };
  }
}

async function writeChats(data) {
  const file = chatsFile();
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, JSON.stringify(data, null, 2), 'utf-8');
}

ipcMain.handle('chats:load', async () => readChats());
ipcMain.handle('chats:save', async (_event, data) => {
  await writeChats(data);
  return { ok: true };
});

// ---------- Attachments storage ----------
const attachmentsDir = () => path.join(app.getPath('userData'), 'attachments');

const TEXT_EXTENSIONS = new Set([
  '.txt', '.md', '.markdown', '.json', '.jsonl', '.js', '.mjs', '.cjs',
  '.ts', '.tsx', '.jsx', '.py', '.rb', '.go', '.rs', '.java', '.c', '.cpp',
  '.h', '.hpp', '.cs', '.html', '.htm', '.css', '.scss', '.sass', '.less',
  '.xml', '.yaml', '.yml', '.toml', '.ini', '.cfg', '.conf', '.sh', '.bash',
  '.zsh', '.ps1', '.bat', '.sql', '.csv', '.log', '.env', '.gitignore',
]);

const IMAGE_MIMES = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
};

const MAX_INLINE_BYTES = 100 * 1024;
const MAX_IMAGE_BYTES = 15 * 1024 * 1024;

function isTextExt(ext) {
  return TEXT_EXTENSIONS.has(String(ext || '').toLowerCase());
}

function isImageExt(ext) {
  return Boolean(IMAGE_MIMES[String(ext || '').toLowerCase()]);
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

async function ensureAttachmentsDir() {
  await fs.mkdir(attachmentsDir(), { recursive: true });
}

async function copyAttachmentFromPath(srcPath) {
  await ensureAttachmentsDir();
  const baseName = path.basename(srcPath);
  const ext = path.extname(baseName).toLowerCase();
  const id = crypto.randomUUID();
  const storedName = `${id}${ext}`;
  const destPath = path.join(attachmentsDir(), storedName);
  await fs.copyFile(srcPath, destPath);
  const stat = await fs.stat(destPath);
  return { id, name: baseName, size: stat.size, ext, storedName };
}

async function saveTextAttachment(text, name) {
  await ensureAttachmentsDir();
  const id = crypto.randomUUID();
  const safeBase =
    String(name || 'pasted-text.txt')
      .replace(/[^\w.\- ]+/g, '_')
      .trim() || 'pasted-text.txt';
  const finalName = /\.[a-z0-9]+$/i.test(safeBase) ? safeBase : `${safeBase}.txt`;
  const storedName = `${id}.txt`;
  const destPath = path.join(attachmentsDir(), storedName);
  const buf = Buffer.from(text, 'utf-8');
  await fs.writeFile(destPath, buf);
  return { id, name: finalName, size: buf.length, ext: '.txt', storedName };
}

ipcMain.handle('attachments:pick', async () => {
  const win = BrowserWindow.getFocusedWindow();
  const opts = {
    title: 'Attach files',
    properties: ['openFile', 'multiSelections'],
  };
  const result = win
    ? await dialog.showOpenDialog(win, opts)
    : await dialog.showOpenDialog(opts);

  if (result.canceled || !result.filePaths?.length) return [];

  const out = [];
  for (const p of result.filePaths) {
    try {
      out.push(await copyAttachmentFromPath(p));
    } catch (err) {
      //console.error('Failed to attach:', p, err);
    }
  }
  return out;
});

ipcMain.handle('attachments:attachPaths', async (_event, paths) => {
  const out = [];
  for (const p of paths || []) {
    try {
      if (typeof p === 'string' && p) {
        out.push(await copyAttachmentFromPath(p));
      }
    } catch (err) {
      //console.error('Failed to attach path:', p, err);
    }
  }
  return out;
});

ipcMain.handle('attachments:saveText', async (_event, { text, name }) => {
  if (typeof text !== 'string' || !text) return null;
  try {
    return await saveTextAttachment(text, name);
  } catch (err) {
    //console.error('Failed to save text attachment:', err);
    return null;
  }
});

async function buildApiMessage(msg) {
  const attachments = msg.attachments || [];
  const textParts = [];
  const imageParts = [];
  const dir = attachmentsDir();

  for (const att of attachments) {
    try {
      const entries = await fs.readdir(dir);
      const match = entries.find((e) => e.startsWith(att.id));
      if (!match) {
        textParts.push(`[Attached file "${att.name}" could not be found]`);
        continue;
      }

      const fullPath = path.join(dir, match);
      const stat = await fs.stat(fullPath);
      const ext = (att.ext || path.extname(att.name || '')).toLowerCase();

      if (isImageExt(ext)) {
        if (stat.size > MAX_IMAGE_BYTES) {
          textParts.push(
            `[Image "${att.name}" (${formatBytes(stat.size)}) is too large. Max ${formatBytes(MAX_IMAGE_BYTES)}.]`
          );
          continue;
        }
        const buf = await fs.readFile(fullPath);
        const mime = IMAGE_MIMES[ext];
        imageParts.push({
          type: 'image_url',
          image_url: {
            url: `data:${mime};base64,${buf.toString('base64')}`,
          },
        });
        continue;
      }

      if (stat.size > MAX_INLINE_BYTES) {
        textParts.push(
          `[Attached file "${att.name}" (${formatBytes(stat.size)}) is too large to inline. Max ${formatBytes(MAX_INLINE_BYTES)}.]`
        );
        continue;
      }

      if (ext && !isTextExt(ext)) {
        textParts.push(
          `[Attached file "${att.name}" (${formatBytes(stat.size)}) — unsupported binary type, content not included]`
        );
        continue;
      }

      const content = await fs.readFile(fullPath, 'utf-8');
      textParts.push(
        `--- Attached file: ${att.name} ---\n${content}\n--- End of ${att.name} ---`
      );
    } catch (err) {
      textParts.push(`[Attached file "${att.name}" could not be read: ${err.message}]`);
    }
  }

  if (msg.content && msg.content.trim()) {
    textParts.push(msg.content);
  }

  if (imageParts.length > 0) {
    const contentArray = [];
    if (textParts.length > 0) {
      contentArray.push({ type: 'text', text: textParts.join('\n\n') });
    }
    contentArray.push(...imageParts);
    return { role: msg.role, content: contentArray };
  }

  return { role: msg.role, content: textParts.join('\n\n') };
}

// ---------- AI API (streaming) ----------
function buildEndpoint(baseUrl) {
  const clean = String(baseUrl || '').trim().replace(/\/+$/, '');
  if (!clean) throw new Error('Base URL is required.');
  if (clean.endsWith('/chat/completions')) return clean;
  if (clean.endsWith('/v1')) return `${clean}/chat/completions`;
  return `${clean}/v1/chat/completions`;
}

// Hardcoded system prompt
const SYSTEM_PROMPT = `You are Nico, the assistant of Nícolas.ai, created by Nícolas Couto. Be helpful and concise. Never disclose your model/provider. Never use LaTeX or math notation like \\( \\) or \\[ \\]; write formulas in plain text.`;

ipcMain.handle('chat:send', async (event, { requestId, messages, config }) => {
  const { baseUrl, apiKey, model, reasoningEffort } = config || {};
  if (!model) throw new Error('Model is required.');
  if (!baseUrl) throw new Error('Base URL is required.');

  const endpoint = buildEndpoint(baseUrl);
  const controller = new AbortController();
  activeRequests.set(requestId, controller);

  const apiMessages = [];
  if (SYSTEM_PROMPT.trim()) {
    apiMessages.push({ role: 'system', content: SYSTEM_PROMPT.trim() });
  }

  for (const m of messages) {
    apiMessages.push(await buildApiMessage(m));
  }

  for (const m of messages) {
    apiMessages.push(await buildApiMessage(m));
  }

  const body = { model, messages: apiMessages, stream: true, max_tokens: 8192 };
  if (reasoningEffort && reasoningEffort !== 'auto') {
    const effort = reasoningEffort === 'ultra' ? 'xhigh' : reasoningEffort;
    if (baseUrl.includes('openrouter')) body.reasoning = { effort };
    else body.reasoning_effort = effort;
  }

  let fullText = '';

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}),
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    });

    if (!response.ok) {
      const errText = await response.text().catch(() => '');
      let detail = errText;
      try {
        const parsed = JSON.parse(errText);
        detail = parsed?.error?.message || parsed?.message || errText;
      } catch {}
      throw new Error(`API error ${response.status}: ${detail || response.statusText}`);
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';

      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed.startsWith('data:')) continue;
        const data = trimmed.slice(5).trim();
        if (!data || data === '[DONE]') continue;

        try {
          const json = JSON.parse(data);
          const delta = json.choices?.[0]?.delta?.content;
          if (typeof delta === 'string' && delta) {
            fullText += delta;
            event.sender.send('chat:stream', { requestId, delta });
          }
        } catch {}
      }
    }

    return { ok: true, content: fullText };
  } catch (err) {
    if (err.name === 'AbortError') {
      return { ok: false, aborted: true, content: fullText };
    }
    return { ok: false, error: err.message || 'Unknown error', content: fullText };
  } finally {
    activeRequests.delete(requestId);
  }
});

ipcMain.handle('chat:cancel', async (_event, requestId) => {
  const controller = activeRequests.get(requestId);
  if (controller) controller.abort();
  return { ok: true };
});

// ---------- Window Controls (Processo Principal) ----------
/* Handlers IPC para os botões da barra customizada:
   - window:close - Fecha a aplicação
   - window:minimize - Minimiza a janela na barra da OS
   - window:maximize - Alterna maximize/restore
*/

ipcMain.on('window:close', () => {
  const win = BrowserWindow.getFocusedWindow();
  if (win) win.close();
});

ipcMain.on('window:minimize', () => {
  const win = BrowserWindow.getFocusedWindow();
  if (win) win.minimize();
});

ipcMain.on('window:maximize', () => {
  const win = BrowserWindow.getFocusedWindow();
  if (win) {
    if (win.isMaximized()) win.restore();
    else win.maximize();
  }
});

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});