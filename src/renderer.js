// ---------- Assets (src/assets/) ----------
// Ajuste os nomes/extensões conforme os arquivos que estão na sua pasta src/assets
const ASSETS = {
  icon: 'assets/cpu-ai.svg',
  image: 'assets/auth-aside.webp',
};

// ---------- SVG Icons ----------
const ICONS = {
  brand: `<img src="${ASSETS.icon}" alt="Nícolas.ai" class="brand-img" draggable="false" />`,
  plus: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>`,
  panel: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/></svg>`,
  panelOpen: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="M13 8h4"/></svg>`,
  history: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  settings: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>`,
  lock: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
  x: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
  refresh: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>`,
  paperclip: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>`,
  send: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>`,
  stop: `<svg class="icon" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>`,
  file: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>`,
  bolt: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>`,
  upload: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>`,
  shield: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg>`,
  defaultImageHero: `<img class="auth-image-img" src="assets/auth-aside-default.webp" alt="">`,
  lightImageHero: `<img class="auth-image-img" src="assets/auth-aside-light.webp" alt="">`,
  amberImageHero: `<img class="auth-image-img" src="assets/auth-aside-amber.webp" alt="">`,
  copy: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`,
  search: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
  delete: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>`,
  dots: `<svg class="icon" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>`,
  pin: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 17v5"/><path d="M9 3h6l1 7 3 3H5l3-3z"/></svg>`,
  edit: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>`,
  check: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`,
  regenerate: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>`,

};

let audioCtx = null;
function playSound(type) {
  if (localStorage.getItem('ai_sound') === 'off') return;
  if (type === 'done' && localStorage.getItem('ai_sound_done') === 'off') return;
  if (type === 'error' && localStorage.getItem('ai_sound_error') === 'off') return;
  try {
    audioCtx = audioCtx || new AudioContext();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const notes = type === 'error' ? [220, 160] : [880, 1320];
    notes.forEach((freq, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type === 'error' ? 'triangle' : 'sine';
      osc.frequency.value = freq;
      const start = audioCtx.currentTime + i * 0.09;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.05, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.18);
      osc.connect(gain).connect(audioCtx.destination);
      osc.start(start);
      osc.stop(start + 0.2);
    });
  } catch {}
}


// ---------- Inject static icons ----------
document.getElementById('auth-brand-icon').innerHTML = ICONS.brand;
document.getElementById('brand-icon').innerHTML = ICONS.brand;
document.getElementById('icon-plus').innerHTML = ICONS.plus;
document.getElementById('icon-sidebar-collapse').innerHTML = ICONS.panel;
document.getElementById('icon-sidebar-expand').innerHTML = ICONS.panelOpen;
document.getElementById('icon-settings').innerHTML = ICONS.settings;
document.getElementById('icon-lock').innerHTML = ICONS.lock;
document.getElementById('icon-send').innerHTML = ICONS.send;
document.getElementById('icon-stop').innerHTML = ICONS.stop;
document.getElementById('attach-btn').innerHTML = ICONS.paperclip;
document.getElementById('close-settings-btn').innerHTML = ICONS.x;
document.getElementById('icon-search').innerHTML = ICONS.search;


// Hero do captcha (tela cheia)
function updateCaptchaHero(theme) {
  const captchaImage = document.getElementById('captcha-image');
  if (!captchaImage) return;

  const heroMap = {
    default: ICONS.defaultImageHero,
    light: ICONS.lightImageHero,
    amber: ICONS.amberImageHero,
  };

  captchaImage.innerHTML = heroMap[theme] || ICONS.defaultImageHero;
}

const initialTheme = getAppSettings().theme;
applyTheme(initialTheme);



const featBolt = document.getElementById('feat-bolt');
if (featBolt) featBolt.innerHTML = ICONS.bolt;
const featUpload = document.getElementById('feat-upload');
if (featUpload) featUpload.innerHTML = ICONS.upload;
const featShield = document.getElementById('feat-shield');
if (featShield) featShield.innerHTML = ICONS.shield;

// ---------- Refs ----------
const authView = document.getElementById('auth-view');
const appView = document.getElementById('app-view');

const captchaForm = document.getElementById('captcha-form');
const captchaAnswer = document.getElementById('captcha-answer');
const captchaMessage = document.getElementById('captcha-message');

//console.log('DOM refs loaded:', { captchaForm: !!captchaForm, captchaAnswer: !!captchaAnswer, captchaMessage: !!captchaMessage });
//console.log('window.win available:', !!window.win, window.win);

const chatList = document.getElementById('chat-list');
const newChatBtn = document.getElementById('new-chat-btn');
const settingsBtn = document.getElementById('settings-btn');
const lockBtn = document.getElementById('lock-btn');
const chatTitle = document.getElementById('chat-title');
const modelBadge = document.getElementById('model-badge');
const toggleSidebarBtn = document.getElementById('toggle-sidebar-btn');
const openSidebarBtn = document.getElementById('open-sidebar-btn');

const messagesEl = document.getElementById('messages');
const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');
const sendBtn = document.getElementById('send-btn');
const stopBtn = document.getElementById('stop-btn');
const effortBtn = document.getElementById('effort-btn');
const effortPopup = document.getElementById('effort-popup');
let reasoningEffort = localStorage.getItem('ai_effort') || 'auto';
const attachBtn = document.getElementById('attach-btn');
const pendingAttachmentsEl = document.getElementById('pending-attachments');


// History menu refs
const chatHistoryMenu = document.getElementById('chat-history-menu');
const chatSearchInput = document.getElementById('chat-search-input');

const announcementModal = document.getElementById('announcement-modal');
const announcementBackdrop = document.getElementById('announcement-backdrop');
const announcementCloseBtn = document.getElementById('announcement-close-btn');
const ANNOUNCEMENT_VERSION = 'v1';

const settingsModal = document.getElementById('settings-modal');
const modalBackdrop = document.getElementById('modal-backdrop');
const closeSettingsBtn = document.getElementById('close-settings-btn');
const cancelSettingsBtn = document.getElementById('cancel-settings-btn');
const settingsForm = document.getElementById('settings-form');
const settingsMessage = document.getElementById('settings-message');
const baseUrlInput = document.getElementById('base-url');
const apiKeyInput = document.getElementById('api-key');
const modelInput = document.getElementById('model');

// App settings refs
const tabApi = document.getElementById('tab-api');
const tabApp = document.getElementById('tab-app');
const panelApi = document.getElementById('panel-api');
const panelApp = document.getElementById('panel-app');
const appSettingsForm = document.getElementById('app-settings-form');
const appSettingsMessage = document.getElementById('app-settings-message');
const cancelAppSettingsBtn = document.getElementById('cancel-app-settings-btn');
const tabKeys = document.getElementById('tab-keys');
const panelKeys = document.getElementById('panel-keys');
const appPinInput = document.getElementById('app-pin');
const appPinConfirmInput = document.getElementById('app-pin-confirm');
const pinMessage = document.getElementById('pin-message');
const exportFormatJson = document.getElementById('export-format-json');
const exportFormatMd = document.getElementById('export-format-md');

const captchaRefresh = document.getElementById('captcha-refresh');
if (captchaRefresh) captchaRefresh.innerHTML = ICONS.refresh;

// ---------- State ----------
const state = {
  chats: [],
  activeId: null,
  isGenerating: false,
  currentRequestId: null,
  pendingAttachments: [],
  searchQuery: '',
};

const PASTE_THRESHOLD = 5000;

const PRESETS = {
  openai: { baseUrl: 'https://api.openai.com/v1', model: 'gpt-4o-mini' },
  openrouter: { baseUrl: 'https://openrouter.ai/api/v1', model: 'openai/gpt-4o-mini' },
  groq: { baseUrl: 'https://api.groq.com/openai/v1', model: 'openai/gpt-oss-20b' },
  ollama: { baseUrl: 'http://localhost:11434/v1', model: 'llama3.2' },
};

const QUICK_PROMPTS = [
  'Explain how neural networks work in simple terms',
  'Summarize the file I attach',
  'Help me debug a piece of code',
  'Brainstorm ideas for my next project',
];

// ---------- Helpers ----------
function uuid() {
  if (crypto && crypto.randomUUID) return crypto.randomUUID();
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

function makePastedName(text) {
  const firstLine = (text.trim().split('\n')[0] || 'pasted-text')
    .replace(/[^\w\s\-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 30);
  return `${firstLine || 'pasted-text'}.txt`;
}

function getActiveChat() {
  return state.chats.find((c) => c.id === state.activeId) || null;
}

function showView(view) {
  const isApp = view === 'app';
  authView.classList.toggle('hidden', isApp);
  appView.classList.toggle('hidden', !isApp);
  if (isApp) maybeShowAnnouncement();
}

function maybeShowAnnouncement() {
  //localStorage.removeItem('announcement_seen'); // DEBUG
  if (localStorage.getItem('announcement_seen') === ANNOUNCEMENT_VERSION) return;
  announcementModal.classList.remove('hidden');
}

function closeAnnouncement() {
  announcementModal.classList.add('hidden');
  localStorage.setItem('announcement_seen', ANNOUNCEMENT_VERSION);
}

announcementCloseBtn.addEventListener('click', closeAnnouncement);
announcementBackdrop.addEventListener('click', closeAnnouncement);

// ---------- Sidebar toggle ----------
function setSidebarCollapsed(collapsed) {
  const sidebar = appView.querySelector('.sidebar');
  if (!sidebar) return;
  sidebar.classList.toggle('collapsed', collapsed);
  appView.classList.toggle('sidebar-collapsed', collapsed);
  if (openSidebarBtn) openSidebarBtn.classList.toggle('hidden', !collapsed);
  toggleSidebarBtn?.setAttribute('aria-label', collapsed ? 'Expand sidebar' : 'Collapse sidebar');
  localStorage.setItem('ui_sidebarCollapsed', collapsed ? '1' : '0');
}

if (toggleSidebarBtn) {
  toggleSidebarBtn.addEventListener('click', () => setSidebarCollapsed(true));
}

if (openSidebarBtn) {
  openSidebarBtn.addEventListener('click', () => setSidebarCollapsed(false));
}

// Restaura estado persistido ao entrar no app
function restoreSidebarState() {
  setSidebarCollapsed(localStorage.getItem('ui_sidebarCollapsed') === '1');
}

// ---------- Auto-title por categoria ----------


function chatDisplayName(chat, index) {
  const label = chat.title || 'Novo chat';
  return `${index + 1}: ${label}`;
}

// ---------- PIN ----------
const PIN = '0000'; // PIN padrão local; use getPin() para validar
function getPin() {
  return localStorage.getItem('ai_pin') || PIN;
}

function generateCaptcha() {
  captchaAnswer.value = '';
  captchaMessage.textContent = '';
}

if (captchaForm) {
    captchaForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const answer = captchaAnswer?.value?.trim() || '';
      const expectedPin = getPin();

    //console.log('PIN attempt:', { answer, answerLength: answer.length, expectedPin });

    if (answer.length < 4) {
      if (captchaMessage) captchaMessage.textContent = 'Enter the 4-digit PIN.';
      return;
    }

    if (answer !== expectedPin) {
      if (captchaMessage) captchaMessage.textContent = `Wrong PIN. Default password: 0000`;
      return;
    }

    enterApp();
  });
  //console.log('PIN form submit listener attached');
} else {
  console.error('captchaForm element not found!');
}

async function enterApp() {
  showView('app');
  await loadChatsFromDisk();

  if (!getActiveChat()) {
    if (state.chats.length > 0) {
      state.activeId = state.chats[0].id;
    } else {
      const chat = {
        id: uuid(),
        title: 'New Chat',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        messages: [],
      };
      state.chats.push(chat);
      state.activeId = chat.id;
      await persistChatsNow();
    }
  }

  renderSidebar();
  renderActiveChat();
  renderPendingAttachments();
  updateModelBadge();
  restoreSidebarState();

  // Apply saved theme (themes fully defined in CSS)
  const as = getAppSettings();
  applyTheme(as.theme);

  if (!getSettings().baseUrl || !getSettings().model) {
    openSettings();
  }

  chatInput.focus();
}

// ---------- Window Controls (Barra de Título) ----------
/* Funções da barra customizada:
   - Close (vermelho): Fecha a aplicação
   - Minimize (amarelo): Minimiza a janela na barra da OS
   - Maximize (verde): Alterna entre tela cheia vs restaurar
*/

function setupWindowControls() {
  const winAPI = window.win;
  if (!winAPI) {
    console.error('window.win API not available - preload may not have loaded');
    return;
  }

  const closeBtn = document.getElementById('titlebar-close');
  const minimizeBtn = document.getElementById('titlebar-minimize');
  const maximizeBtn = document.getElementById('titlebar-maximize');

  closeBtn?.addEventListener('click', () => {
    try { winAPI.close(); } catch (e) { console.error('Close failed:', e); }
  });

  minimizeBtn?.addEventListener('click', () => {
    try { winAPI.minimize(); } catch (e) { console.error('Minimize failed:', e); }
  });

  maximizeBtn?.addEventListener('click', () => {
    try { winAPI.toggleMaximize(); } catch (e) { console.error('Maximize failed:', e); }
  });

  // Sync maximize/restore button state
  const updateMaximizeBtn = () => {
    // Could add visual state for maximize/restore if needed
  };
}

// Initialize window controls after DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', setupWindowControls);
} else {
  setupWindowControls();
}

// ---------- Settings ----------
function getSettings() {
  return {
    baseUrl: localStorage.getItem('ai_baseUrl') || '',
    apiKey: localStorage.getItem('ai_apiKey') || '',
    model: localStorage.getItem('ai_model') || '',
  };
}

function saveSettings(s) {
  localStorage.setItem('ai_baseUrl', s.baseUrl || '');
  localStorage.setItem('ai_apiKey', s.apiKey || '');
  localStorage.setItem('ai_model', s.model || '');
  updateModelBadge();
}

function getAppSettings() {
  return {
    pin: localStorage.getItem('ai_pin') || '0000',
    theme: localStorage.getItem('ai_theme') || 'default',
    sound: localStorage.getItem('ai_sound') !== 'off',
    soundDone: localStorage.getItem('ai_sound_done') !== 'off',
    soundError: localStorage.getItem('ai_sound_error') !== 'off',
  };
}

function saveAppSettings(s) {
  if (s.pin !== undefined) localStorage.setItem('ai_pin', s.pin || '0000');
  if (s.theme) localStorage.setItem('ai_theme', s.theme);
  applyTheme(s.theme);
  if (s.sound !== undefined) localStorage.setItem('ai_sound', s.sound ? 'on' : 'off');
  if (s.soundDone !== undefined) localStorage.setItem('ai_sound_done', s.soundDone ? 'on' : 'off');
  if (s.soundError !== undefined) localStorage.setItem('ai_sound_error', s.soundError ? 'on' : 'off');
}

function applyTheme(theme) {
  const root = document.documentElement;
  // Themes are fully defined in CSS via [data-theme="..."] selectors
  root.setAttribute('data-theme', theme);
  updateCaptchaHero(theme);
}

function updateModelBadge() {
  const { model, baseUrl } = getSettings();
  modelBadge.textContent = model && baseUrl ? model : 'Not configured';
  modelBadge.classList.toggle('badge-warn', !(model && baseUrl));
}

function switchTab(tab) {
  const tabs = { api: [tabApi, panelApi], app: [tabApp, panelApp], keys: [tabKeys, panelKeys] };
  for (const [name, [btn, panel]] of Object.entries(tabs)) {
    btn.classList.toggle('active', name === tab);
    btn.setAttribute('aria-selected', name === tab);
    panel.classList.toggle('hidden', name !== tab);
  }
}

function openSettings() {
  const s = getSettings();
  baseUrlInput.value = s.baseUrl;
  apiKeyInput.value = s.apiKey;
  modelInput.value = s.model;
  settingsMessage.textContent = '';

  // Load app settings - don't pre-fill PIN fields (standard UX: empty = no change)
  const as = getAppSettings();
  appPinInput.value = '';
  appPinConfirmInput.value = '';
  const themeRadio = document.querySelector(`input[name="theme"][value="${as.theme}"]`);
  if (themeRadio) themeRadio.checked = true;
  document.getElementById('sound-toggle').checked = as.sound;
  document.getElementById('sound-done-toggle').checked = as.soundDone;
  document.getElementById('sound-error-toggle').checked = as.soundError;
  [soundDoneToggle, soundErrorToggle].forEach((t) => { t.disabled = !as.sound; });
  pinMessage.textContent = '';
  pinMessage.textContent = '';
  appSettingsMessage.textContent = '';

  // Default to API tab
  switchTab('api');
  settingsModal.classList.remove('hidden');
}

function closeSettings() {
  settingsModal.classList.add('hidden');
  // Reset to API tab on close
  switchTab('api');
}

settingsBtn.addEventListener('click', openSettings);
const soundToggle = document.getElementById('sound-toggle');
const soundDoneToggle = document.getElementById('sound-done-toggle');
const soundErrorToggle = document.getElementById('sound-error-toggle');

function syncSoundToggles() {
  [soundDoneToggle, soundErrorToggle].forEach((t) => {
    t.checked = soundToggle.checked;
    t.disabled = !soundToggle.checked;
  });
}
soundToggle.addEventListener('change', syncSoundToggles);

closeSettingsBtn.addEventListener('click', closeSettings);
cancelSettingsBtn.addEventListener('click', closeSettings);
modalBackdrop.addEventListener('click', closeSettings);

// Tab switching
tabApi.addEventListener('click', () => switchTab('api'));
tabApp.addEventListener('click', () => switchTab('app'));
tabKeys.addEventListener('click', () => switchTab('keys'));

document.querySelectorAll('[data-preset]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const p = PRESETS[btn.dataset.preset];
    if (!p) return;
    baseUrlInput.value = p.baseUrl;
    modelInput.value = p.model;
  });
});

settingsForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const baseUrl = baseUrlInput.value.trim();
  const apiKey = apiKeyInput.value.trim();
  const model = modelInput.value.trim();

  if (!baseUrl) return (settingsMessage.textContent = 'Base URL is required.');
  if (!model) return (settingsMessage.textContent = 'Model is required.');

  saveSettings({ baseUrl, apiKey, model });
  settingsMessage.textContent = 'Saved!';
  settingsMessage.style.color = 'var(--color-success)';
  setTimeout(closeSettings, 300);
});

// App settings form
appSettingsForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const pin = appPinInput.value.trim();
  const pinConfirm = appPinConfirmInput.value.trim();
  const theme = document.querySelector('input[name="theme"]:checked')?.value || 'default';

  const settingsToSave = {
    theme,
    sound: document.getElementById('sound-toggle').checked,
    soundDone: document.getElementById('sound-done-toggle').checked,
    soundError: document.getElementById('sound-error-toggle').checked,
  };

  // Only update PIN if user entered a new one
  if (pin) {
    if (pin.length !== 4 || !/^\d{4}$/.test(pin)) {
      return (pinMessage.textContent = 'PIN must be 4 digits.');
    }
    if (pin !== pinConfirm) {
      return (pinMessage.textContent = 'PINs do not match.');
    }
    settingsToSave.pin = pin;
  }
  // If pin is empty, don't change the existing PIN

  saveAppSettings(settingsToSave);
  appSettingsMessage.textContent = 'Saved!';
  appSettingsMessage.style.color = 'var(--color-success)';
  setTimeout(closeSettings, 300);
});

cancelAppSettingsBtn.addEventListener('click', closeSettings);

// ---------- Lock ----------
lockBtn.addEventListener('click', () => {
  if (state.isGenerating) return;
  applyTheme(getAppSettings().theme);
  showView('auth');
  generateCaptcha();
  captchaAnswer.focus();
});

// ---------- Persistence ----------
async function loadChatsFromDisk() {
  try {
    const data = await window.chats.load();
    state.chats = data.chats || [];
    state.activeId = data.activeId || null;
  } catch (err) {
    console.error(err);
    state.chats = [];
    state.activeId = null;
  }
}

let saveTimer = null;
function persistChats() {
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(async () => {
    try {
      await window.chats.save({ activeId: state.activeId, chats: state.chats });
    } catch (err) {
      console.error(err);
    }
  }, 300);
}

async function persistChatsNow() {
  if (saveTimer) {
    clearTimeout(saveTimer);
    saveTimer = null;
  }
  try {
    await window.chats.save({ activeId: state.activeId, chats: state.chats });
  } catch (err) {
    console.error(err);
  }
}

// ---------- Copy ----------

async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    console.error('Copy failed:', err);
    return false;
  }
}

// ---------- Sidebar ----------
function matchesSearch(chat) {
  const q = state.searchQuery.trim().toLowerCase();
  if (!q) return true;
  if (chat.title && chat.title.toLowerCase().includes(q)) return true;
  for (const m of chat.messages || []) {
    if (m.content && m.content.toLowerCase().includes(q)) return true;
  }
  return false;
}

function renderSidebar() {
  chatList.innerHTML = '';

  if (state.chats.length === 0) {
    const empty = document.createElement('li');
    empty.className = 'chat-list-empty';
    empty.textContent = 'No chats yet';
    chatList.appendChild(empty);
    return;
  }

  const sorted = [...state.chats].sort((a, b) => {
    if (!!a.pinned !== !!b.pinned) return a.pinned ? -1 : 1;
    const ta = new Date(a.updatedAt || 0).getTime();
    const tb = new Date(b.updatedAt || 0).getTime();
    return tb - ta;
  });

  const filtered = state.searchQuery.trim() ? sorted.filter(matchesSearch) : sorted;

  if (filtered.length === 0) {
    const empty = document.createElement('li');
    empty.className = 'chat-list-empty';
    empty.textContent = 'No chats found';
    chatList.appendChild(empty);
    return;
  }

  for (let i = 0; i < filtered.length; i++) {
    const chat = filtered[i];
    const li = document.createElement('li');
    li.className = 'chat-item' + (chat.id === state.activeId ? ' active' : '');
    li.dataset.id = chat.id;

    const titleEl = document.createElement('span');
    titleEl.className = 'chat-item-title';
    titleEl.textContent = chat.title || 'Novo chat';

    const menuBtn = document.createElement('button');
    menuBtn.type = 'button';
    menuBtn.className = 'chat-item-delete';
    menuBtn.innerHTML = ICONS.dots;
    menuBtn.setAttribute('aria-label', 'Opções do chat');
    menuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openChatMenu(chat, menuBtn);
    });

    if (chat.pinned) {
      const pinEl = document.createElement('span');
      pinEl.className = 'chat-item-pin';
      pinEl.innerHTML = ICONS.pin;
      li.append(pinEl, titleEl, menuBtn);
    } else {
      li.append(titleEl, menuBtn);
    }

    li.addEventListener('click', () => {
      if (state.isGenerating) return;
      if (state.activeId === chat.id) return;
      switchChat(chat.id);
    });

    chatList.appendChild(li);
  }
}

let chatMenuEl = null;

function closeChatMenu() {
  chatMenuEl?.remove();
  chatMenuEl = null;
}

function openChatMenu(chat, btn) {
  const jaAberto = chatMenuEl?.dataset.id === chat.id;
  closeChatMenu();
  if (jaAberto) return;

  const menu = document.createElement('div');
  menu.className = 'chat-menu';
  menu.dataset.id = chat.id;
  menu.innerHTML = `
    <button data-action="rename">${ICONS.edit} Rename</button>
    <button data-action="pin">${ICONS.pin} ${chat.pinned ? 'Unpin' : 'Pin'}</button>
    <button data-action="delete" class="danger">${ICONS.delete} Delete</button>`;

  document.body.appendChild(menu);
  const r = btn.getBoundingClientRect();
  menu.style.top = Math.min(r.bottom + 4, innerHeight - menu.offsetHeight - 8) + 'px';
  menu.style.left = (r.right - menu.offsetWidth) + 'px';
  chatMenuEl = menu;

  menu.addEventListener('click', async (e) => {
    const action = e.target.closest('button')?.dataset.action;
    if (!action) return;
    closeChatMenu();
    if (action === 'delete') handleDeleteChat(chat.id);
    if (action === 'pin') {
      chat.pinned = !chat.pinned;
      await persistChatsNow();
      renderSidebar();
    }
    if (action === 'rename') startRenameChat(chat);
  });
}

function startRenameChat(chat) {
  const li = chatList.querySelector(`[data-id="${chat.id}"]`);
  const titleEl = li?.querySelector('.chat-item-title');
  if (!titleEl) return;

  const input = document.createElement('input');
  input.className = 'chat-item-rename';
  input.value = chat.title || '';
  titleEl.replaceWith(input);
  input.focus();
  input.select();

  let done = false;
  const finish = async (save) => {
    if (done) return;
    done = true;
    if (save && input.value.trim()) {
      chat.title = input.value.trim();
      await persistChatsNow();
    }
    renderSidebar();
    renderActiveChat();
  };

  input.addEventListener('click', (e) => e.stopPropagation());
  input.addEventListener('blur', () => finish(true));
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') finish(true);
    if (e.key === 'Escape') finish(false);
  });
}

document.addEventListener('click', (e) => {
  if (!e.target.closest('.chat-menu')) closeChatMenu();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeChatMenu();
});
chatList.addEventListener('scroll', closeChatMenu);

async function handleDeleteChat(id) {
  if (state.isGenerating) return;
  const wasActive = state.activeId === id;
  state.chats = state.chats.filter((c) => c.id !== id);

  if (wasActive) {
    if (state.chats.length === 0) {
      await createNewChat();
      return;
    }
    state.activeId = state.chats[0].id;
  }

  await persistChatsNow();
  renderSidebar();
  renderActiveChat();
}

function switchChat(id) {
  state.activeId = id;
  state.pendingAttachments = [];
  renderPendingAttachments();
  renderSidebar();
  renderActiveChat();
  persistChats();
}

async function createNewChat() {
  const chat = {
    id: uuid(),
    title: 'New Chat',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    messages: [],
  };
  state.chats.unshift(chat);
  state.activeId = chat.id;
  state.pendingAttachments = [];
  renderPendingAttachments();
  await persistChatsNow();
  renderSidebar();
  renderActiveChat();
  chatInput.focus();
}

newChatBtn.addEventListener('click', () => {
  if (state.isGenerating) return;
  const activeChat = getActiveChat();
  if (activeChat && activeChat.messages.length === 0) {
    // Current chat is empty, just focus input and use it
    chatInput.focus();
    return;
  }
  createNewChat();
});

// ---------- Chat Search ----------
if (chatSearchInput) {
  chatSearchInput.addEventListener('input', () => {
    state.searchQuery = chatSearchInput.value;
    renderSidebar();
  });

  chatSearchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      chatSearchInput.value = '';
      state.searchQuery = '';
      renderSidebar();
      chatSearchInput.blur();
    }
  });
}

// ---------- Shortcuts ----------
document.addEventListener('keydown', (e) => {
  if (e.key === 'F11') {
    e.preventDefault();
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen();
    return;
  }
  if (appView.classList.contains('hidden')) return; // tela de PIN
  const mod = e.ctrlKey || e.metaKey;
  const key = e.key.toLowerCase();



  if (e.key === 'Escape' && !settingsModal.classList.contains('hidden')) {
    closeSettings();
    return;
  }
  if (!mod) return;

  if (key === 'n') { e.preventDefault(); newChatBtn.click(); }
  else if (key === 'k') {
    e.preventDefault();
    setSidebarCollapsed(false);
    chatSearchInput?.focus();
    chatSearchInput?.select();
  }
  else if (key === 'b') {
    e.preventDefault();
    setSidebarCollapsed(!appView.classList.contains('sidebar-collapsed'));
  }
  else if (key === ',') { e.preventDefault(); openSettings(); }
  else if (key === 'u') { e.preventDefault(); attachBtn.click(); }
  else if (key === '.') { e.preventDefault(); if (state.isGenerating) stopBtn.click(); }
  else if (key === 'l') { e.preventDefault(); lockBtn.click(); }
  else if (key === '0') { e.preventDefault(); uiZoom = 1; applyZoom(); }
  else if (key === '=' || key === '+') { e.preventDefault(); uiZoom += 0.1; applyZoom(); }
  else if (key === '-') { e.preventDefault(); uiZoom -= 0.1; applyZoom(); }
    else if (key === 'e') {
    e.preventDefault();
    exportChat(exportFormatJson?.checked ? 'json' : 'md');
  }
  else if (/^[1-9]$/.test(key)) {
    const chat = state.chats[+key - 1];
    if (chat && !state.isGenerating && state.activeId !== chat.id) {
      e.preventDefault();
      switchChat(chat.id);
    }
  }
});

// ---------- Zoom (Ctrl + scroll) ----------
let uiZoom = parseFloat(localStorage.getItem('ui_zoom')) || 1;

function applyZoom() {
  uiZoom = Math.min(1, Math.max(0.7, Math.round(uiZoom * 10) / 10));
  window.zoom.set(uiZoom);
  const tb = document.getElementById('custom-titlebar');
  tb.style.zoom = 1 / uiZoom;
  tb.style.height = '38px';
  document.body.style.paddingTop = (32 / uiZoom) + 'px';
  localStorage.setItem('ui_zoom', uiZoom);
}
applyZoom();

document.addEventListener('wheel', (e) => {
  if (!e.ctrlKey) return;
  e.preventDefault();
  uiZoom += e.deltaY < 0 ? 0.1 : -0.1;
  applyZoom();
}, { passive: false });

// ---------- Attachments ----------
function addPendingAttachment(meta) {
  if (!meta || !meta.id) return;
  state.pendingAttachments.push({
    id: meta.id,
    name: meta.name || 'file',
    size: meta.size || 0,
    ext: meta.ext || '',
  });
  renderPendingAttachments();
}

function renderPendingAttachments() {
  if (state.pendingAttachments.length === 0) {
    pendingAttachmentsEl.classList.add('hidden');
    pendingAttachmentsEl.innerHTML = '';
    return;
  }

  pendingAttachmentsEl.classList.remove('hidden');
  pendingAttachmentsEl.innerHTML = '';

  for (const att of state.pendingAttachments) {
    const chip = document.createElement('div');
    chip.className = 'attachment-chip';

    const icon = document.createElement('span');
    icon.className = 'attachment-icon';
    icon.innerHTML = ICONS.file;

    const nameEl = document.createElement('span');
    nameEl.className = 'attachment-name';
    nameEl.textContent = att.name;
    nameEl.title = att.name;

    const sizeEl = document.createElement('span');
    sizeEl.className = 'attachment-size';
    sizeEl.textContent = formatBytes(att.size);

    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'attachment-remove';
    remove.innerHTML = ICONS.x;
    remove.setAttribute('aria-label', 'Remove attachment');
    remove.addEventListener('click', () => {
      state.pendingAttachments = state.pendingAttachments.filter((a) => a.id !== att.id);
      renderPendingAttachments();
    });

    chip.append(icon, nameEl, sizeEl, remove);
    pendingAttachmentsEl.appendChild(chip);
  }
}

attachBtn.addEventListener('click', async () => {
  if (state.isGenerating) return;
  try {
    const files = await window.attachments.pick();
    for (const f of files) addPendingAttachment(f);
  } catch (err) {
    console.error('Failed to pick files:', err);
  }
});

chatInput.addEventListener('paste', async (event) => {
  if (state.isGenerating) return;
  const cd = event.clipboardData || window.clipboardData;
  const text = cd ? cd.getData('text') : '';
  if (!text || text.length <= PASTE_THRESHOLD) return;

  event.preventDefault();
  try {
    const name = makePastedName(text);
    const meta = await window.attachments.saveText(text, name);
    if (meta) addPendingAttachment(meta);
  } catch (err) {
    console.error('Failed to save pasted text:', err);
  }
});

['dragover', 'dragenter'].forEach((ev) => {
  chatForm.addEventListener(ev, (e) => {
    if (e.dataTransfer && [...e.dataTransfer.types].includes('Files')) {
      e.preventDefault();
      chatForm.classList.add('drag-over');
    }
  });
});

chatForm.addEventListener('dragleave', (e) => {
  if (!chatForm.contains(e.relatedTarget)) {
    chatForm.classList.remove('drag-over');
  }
});

chatForm.addEventListener('drop', async (e) => {
  e.preventDefault();
  chatForm.classList.remove('drag-over');
  if (state.isGenerating) return;

  const files = Array.from(e.dataTransfer?.files || []);
  if (files.length === 0) return;

  for (const file of files) {
    try {
      const filePath = window.attachments.getPathForFile(file);
      if (filePath) {
        const metas = await window.attachments.attachPaths([filePath]);
        for (const m of metas) addPendingAttachment(m);
      } else if (
        file.size <= 5 * 1024 * 1024 &&
        (file.type.startsWith('text/') ||
          /\.(txt|md|json|js|ts|py|css|html|xml|ya?ml)$/i.test(file.name))
      ) {
        const text = await file.text();
        const meta = await window.attachments.saveText(text, file.name);
        if (meta) addPendingAttachment(meta);
      }
    } catch (err) {
      console.error('Failed to drop attach:', file.name, err);
    }
  }
});

// ---------- Chat rendering ----------
function renderActiveChat() {
  const chat = getActiveChat();
  const idx = state.chats.findIndex((c) => c.id === state.activeId);
  chatTitle.textContent = chat ? chatDisplayName(chat, idx) : 'New Chat';
  renderMessages();
}

function createAttachmentChipReadonly(att) {
  const chip = document.createElement('div');
  chip.className = 'attachment-chip attachment-chip--readonly';

  const icon = document.createElement('span');
  icon.className = 'attachment-icon';
  icon.innerHTML = ICONS.file;

  const nameEl = document.createElement('span');
  nameEl.className = 'attachment-name';
  nameEl.textContent = att.name || 'file';

  chip.append(icon, nameEl);
  return chip;
}


////////////////////////////////////////////////////
const escapeHtml = (t='') => String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

function renderInline(text){
  const codes=[];
  let out=String(text).replace(/`([^`\n]+)`/g,(_,c)=>{codes.push(`<code>${escapeHtml(c)}</code>`);return `\u0000${codes.length-1}\u0000`;});
  out=escapeHtml(out);
  out=out.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,'<a href="$2" target="_blank" rel="noreferrer">$1</a>');
  out=out.replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/__([^_]+)__/g,'<strong>$1</strong>');
  out=out.replace(/~~([^~]+)~~/g,'<del>$1</del>');
  out=out.replace(/(^|[^*])\*([^*\n]+)\*/g,'$1<em>$2</em>').replace(/(^|[^_])_([^_\n]+)_/g,'$1<em>$2</em>');
  return out.replace(/\u0000(\d+)\u0000/g,(_,i)=>codes[+i]);
}

function renderMarkdown(src=''){
  src = String(src)
    .replace(/\\\[([\s\S]*?)\\\]/g, '$1')
    .replace(/\\\(([\s\S]*?)\\\)/g, '$1')
    .replace(/\\text\{([^}]*)\}/g, '$1')
    .replace(/\\binom\{([^}]*)\}\{([^}]*)\}/g, 'C($1, $2)')
    .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, '($1)/($2)')
    .replace(/\\ge/g, '≥').replace(/\\le/g, '≤')
    .replace(/\\times/g, '×').replace(/\\cdot/g, '·')
    .replace(/\\to/g, '→')
    .replace(/\\Rightarrow/g, '⇒').replace(/\\neq/g, '≠')
    .replace(/\\in/g, '∈').replace(/\\notin/g, '∉')
    .replace(/\\qquad|\\quad/g, ' ')
    .replace(/\\\{/g, '{').replace(/\\\}/g, '}')
    .replace(/\\[;,:!]/g, ' ')
    .replace(/\\rightarrow/g, '→').replace(/\\dots|\\ldots/g, '…')
    .replace(/\\([a-zA-Z]+)/g, '$1');
  const lines=src.replace(/\r\n?/g,'\n').split('\n');

  let html='', i=0;
  const isBlockStart=l=>/^\s*(```|#{1,6}\s|>\s?|[-*+]\s|\d+[.)]\s|---+\s*$|\*\*\*+\s*$)/.test(l);
  while(i<lines.length){
    const line=lines[i];
    if(!line.trim()){i++;continue;}
    const fence=line.match(/^\s*```([\w+-]*)\s*$/);
    if(fence){
      const buf=[]; i++;
      while(i<lines.length && !/^\s*```\s*$/.test(lines[i])) buf.push(lines[i++]);
      i++;
      const rows=buf.filter(l=>l.trim()).map(l=>l.split(',').map(c=>c.trim()));
      const isCsv=fence[1]==='csv' || (!fence[1] && rows.length>1 && rows[0].length>2 && rows.every(r=>r.length===rows[0].length));
      if(isCsv){
        html+=`<div class="code-block"><div class="code-header">csv</div><div class="csv-wrap"><table class="csv-table"><thead><tr>${rows[0].map(c=>`<th>${escapeHtml(c)}</th>`).join('')}</tr></thead><tbody>${rows.slice(1).map(r=>`<tr>${r.map(c=>`<td>${escapeHtml(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`;
      } else {
        html+=`<div class="code-block"><div class="code-header">${escapeHtml(fence[1]||'código')}</div><pre><code>${escapeHtml(buf.join('\n'))}</code></pre></div>`;
      }
      continue;
    }
    const h=line.match(/^(#{1,6})\s+(.*)$/);
    if(h){html+=`<h${h[1].length}>${renderInline(h[2])}</h${h[1].length}>`;i++;continue;}
    if(/^\s*(---+|\*\*\*+)\s*$/.test(line)){html+='<hr>';i++;continue;}
    if(/^\s*>\s?/.test(line)){
      const buf=[];
      while(i<lines.length && /^\s*>\s?/.test(lines[i])) buf.push(lines[i++].replace(/^\s*>\s?/,''));
      html+=`<blockquote>${renderMarkdown(buf.join('\n'))}</blockquote>`;continue;
    }
    if(line.includes('|') && /^\s*\|?[\s:|-]+\|?\s*$/.test(lines[i+1]||'') && (lines[i+1]||'').includes('-')){
      const cells=r=>r.trim().replace(/^\||\|$/g,'').split('|').map(c=>renderInline(c.trim()));
      html+=`<table><thead><tr>${cells(line).map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>`;i+=2;
      while(i<lines.length && lines[i].includes('|') && lines[i].trim()) html+=`<tr>${cells(lines[i++]).map(c=>`<td>${c}</td>`).join('')}</tr>`;
      html+='</tbody></table>';continue;
    }
    if(/^\s*([-*+]|\d+[.)])\s+/.test(line)){
      const items=[];
      while(i<lines.length){
        const m=lines[i].match(/^(\s*)([-*+]|\d+[.)])\s+(.*)$/);
        if(m){items.push({indent:m[1].replace(/\t/g,'  ').length,ordered:/\d/.test(m[2]),text:m[3]});i++;}
        else if(lines[i].trim() && /^\s{2,}\S/.test(lines[i]) && items.length){items[items.length-1].text+=' '+lines[i].trim();i++;}
        else break;
      }
      let pos=0;
      const build=(indent)=>{
        const tag=items[pos].ordered?'ol':'ul'; let out=`<${tag}>`;
        while(pos<items.length && items[pos].indent>=indent){
          if(items[pos].indent>indent){out+=build(items[pos].indent);continue;}
          out+=`<li>${renderInline(items[pos++].text)}`;
          if(pos<items.length && items[pos].indent>indent) out+=build(items[pos].indent);
          out+='</li>';
        }
        return out+`</${tag}>`;
      };
      html+=build(items[0].indent);continue;
    }
    const buf=[line.trim()]; i++;
    while(i<lines.length && lines[i].trim() && !isBlockStart(lines[i])) buf.push(lines[i++].trim());
    html+=`<p>${buf.map(renderInline).join('<br>')}</p>`;
  }
  return html;
}

function setMessageContent(el, content = '', role = 'assistant') {
  if (!el) return;
  el.innerHTML = renderMarkdown(content);
  if (!state.isGenerating) addCodeCopyButtons(el);
}

function highlightCode(code) {
  const pattern = /(<!--[\s\S]*?-->|\/\*[\s\S]*?\*\/|#[^\n]*|\/\/[^\n]*)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`[^`]*`)|(#[0-9a-fA-F]{3,8}\b|\b\d+(?:\.\d+)?(?:px|rem|em|%|vh|vw|dvh|ms|s)?\b)|\b(import|from|def|class(?!\s*=)|return|if|elif|else|for|while|try|except|finally|with|as|pass|break|continue|lambda|yield|raise|in|is|not|and|or|None|True|False|const|let|var|function|new|await|async|switch|case|default|typeof|instanceof|this|null|undefined|true|false|int|float|double|char|bool|public|private|static|void|include|using|namespace|struct|enum)\b|\b([A-Za-z_]\w*)(?=\s*\()|(<!DOCTYPE[^>]*>|<\/?[A-Za-z][\w-]*|\/?>)|\b([A-Za-z-]+)(?==)|(--[\w-]+|[a-z-]+)(?=\s*:)|(@[\w-]+)|(::[\w-]+|:(?:hover|focus|active|visited|root|first-child|last-child|nth-child|not|is|where|has|checked|disabled|enabled|empty|required|before|after)(?:\([^)]*\))?)|^(\s*(?:[.#:]?[\w-]+|\*)(?:[.#:][\w-]+)*(?:\s*[>+~]\s*(?:[.#:]?[\w-]+|\*))*(?:\s+[\w.#:-]+)*)(?=\s*\{)/gm;

  const text = code.textContent;
  let html = '';
  let last = 0;
  let m;

  while ((m = pattern.exec(text)) !== null) {
    html += escapeHtml(text.slice(last, m.index));

    const cls = m[1] ? 'tok-comment'
      : m[2] ? 'tok-string'
      : m[3] ? 'tok-number'
      : m[4] ? 'tok-keyword'
      : m[5] ? 'tok-function'
      : m[6] ? 'tok-tag'
      : m[7] ? 'tok-attr'
      : m[8] ? 'tok-property'
      : m[9] ? 'tok-keyword'
      : m[10] ? 'tok-selector'
      : 'tok-selector';

    html += `<span class="${cls}">${escapeHtml(m[0])}</span>`;
    last = m.index + m[0].length;
  }

  html += escapeHtml(text.slice(last));
  code.innerHTML = html;
}

function addCodeCopyButtons(el) {
  el.querySelectorAll('.code-block').forEach((block) => {
    const header = block.querySelector('.code-header');
    const code = block.querySelector('pre code');
    if (!header || !code || header.querySelector('.code-copy-btn')) return;
    highlightCode(code);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'code-copy-btn';
    btn.innerHTML = ICONS.copy;
    btn.title = 'Copy code';
    btn.setAttribute('aria-label', 'Copy code');

    btn.addEventListener('click', async () => {
      const ok = await copyToClipboard(code.textContent);
      if (!ok) return;
      btn.innerHTML = ICONS.check;
      btn.classList.add('copied');
      setTimeout(() => {
        btn.innerHTML = ICONS.copy;
        btn.classList.remove('copied');
      }, 1500);
    });

    header.appendChild(btn);

    const lang = header.textContent.trim().toLowerCase();
    const isHtml = lang === 'html' || /^\s*(<!doctype html|<html[\s>])/i.test(code.textContent);

    if (isHtml) {
      const pre = block.querySelector('pre');
      const frame = document.createElement('iframe');
      frame.className = 'code-preview-frame hidden';
      frame.setAttribute('sandbox', 'allow-scripts');
      block.appendChild(frame);

      const previewBtn = document.createElement('button');
      previewBtn.type = 'button';
      previewBtn.className = 'code-preview-btn';
      previewBtn.textContent = 'Preview';

      previewBtn.addEventListener('click', () => {
        const showing = !frame.classList.contains('hidden');
        if (showing) {
          frame.classList.add('hidden');
          pre.classList.remove('hidden');
          previewBtn.textContent = 'Preview';
        } else {
          frame.srcdoc = code.textContent;
          frame.classList.remove('hidden');
          pre.classList.add('hidden');
          previewBtn.textContent = 'Code';
        }
      });

      header.insertBefore(previewBtn, btn);
    }
    const downloadBtn = document.createElement('button');
    downloadBtn.type = 'button';
    downloadBtn.className = 'code-copy-btn';
    downloadBtn.innerHTML = document.querySelector('#export-btn .icon')?.innerHTML || 'Download';
    downloadBtn.title = 'Download';
    downloadBtn.setAttribute('aria-label', 'Download code');
    downloadBtn.style.marginRight = '6px';

    downloadBtn.addEventListener('click', () => {
      const extMap = {
        javascript: 'js',
        typescript: 'ts',
        python: 'py',
        'c++': 'cpp',
        'c#': 'cs',
        markdown: 'md',
        shell: 'sh',
        bash: 'sh',
      };
      const ext = extMap[lang] || lang || 'txt';
      const name = ext === 'html' ? 'index.html' : `code.${ext}`;

      const blob = new Blob([code.textContent], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = name;
      a.click();
      URL.revokeObjectURL(url);
    });

    header.insertBefore(downloadBtn, btn);
  });
}

function createMessageEl(role, content = '', attachments = [], msgIndex = -1) {
  const wrapper = document.createElement('div');
  wrapper.className = `message message-${role}`;
  wrapper.dataset.msgIndex = msgIndex;

  if (role === 'assistant') {
    const avatar = document.createElement('div');
    avatar.className = 'assistant-avatar';
    avatar.innerHTML = ICONS.brand;
    wrapper.appendChild(avatar);
  }

  const bubble = document.createElement('div');
  bubble.className = 'message-bubble';

  if (attachments && attachments.length > 0) {
    const attList = document.createElement('div');
    attList.className = 'message-attachments';
    for (const att of attachments) {
      attList.appendChild(createAttachmentChipReadonly(att));
    }
    bubble.appendChild(attList);
  }

  const textEl = document.createElement('div');
  textEl.className = 'message-text';
  // Format code blocks within the content
  setMessageContent(textEl, content, role);
  bubble.appendChild(textEl);

  wrapper.appendChild(bubble);

  const actions = document.createElement('div');
  actions.className = 'message-actions';

  const copyBtn = document.createElement('button');
  copyBtn.type = 'button';
  copyBtn.className = 'msg-action-btn';
  copyBtn.setAttribute('aria-label', 'Copy message');
  copyBtn.title = 'Copy';
  copyBtn.innerHTML = ICONS.copy;
  copyBtn.addEventListener('click', async () => {
    const chat = getActiveChat();
    if (!chat || state.isGenerating) return;
    const msg = chat.messages[parseInt(wrapper.dataset.msgIndex)];
    if (!msg) return;
    const ok = await copyToClipboard(msg.content || '');
    if (ok) {
      copyBtn.innerHTML = ICONS.check;
      copyBtn.classList.add('copied');
      setTimeout(() => {
        copyBtn.innerHTML = ICONS.copy;
        copyBtn.classList.remove('copied');
      }, 1500);
    }
  });
  actions.appendChild(copyBtn);
  if (role === 'assistant') {
    const regenBtn = document.createElement('button');
    regenBtn.type = 'button';
    regenBtn.className = 'msg-action-btn';
    regenBtn.setAttribute('aria-label', 'Regenerate message');
    regenBtn.title = 'Regenerate';
    regenBtn.innerHTML = ICONS.regenerate;
    regenBtn.addEventListener('click', async () => {
      const chat = getActiveChat();
      if (!chat || state.isGenerating) return;
      const msgIndex = parseInt(wrapper.dataset.msgIndex);

      let userIndex = msgIndex - 1;
      while (userIndex >= 0 && chat.messages[userIndex].role !== 'user') userIndex--;
      if (userIndex < 0) return;

      const hasAfter = msgIndex < chat.messages.length - 1;
      const ok = confirm(hasAfter
        ? 'Regenerar esta resposta? Ela e tudo que veio depois serão apagados.'
        : 'Regenerar esta resposta? A atual será substituída.');
      if (!ok) return;

      chat.messages.splice(userIndex + 1);
      chat.updatedAt = new Date().toISOString();
      await persistChatsNow();
      renderMessages();
      startStreamingFromIndex(userIndex, chat);
    });
    actions.appendChild(regenBtn);
  }

  if (role === 'user') {
    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'msg-action-btn';
    editBtn.setAttribute('aria-label', 'Edit message');
    editBtn.title = 'Edit';
    editBtn.innerHTML = ICONS.edit;
    editBtn.addEventListener('click', () => {
      const chat = getActiveChat();
      if (!chat || state.isGenerating) return;
      startInlineEdit(parseInt(wrapper.dataset.msgIndex), chat, wrapper);
    });
    actions.appendChild(editBtn);
  }

  wrapper.appendChild(actions);
  return { wrapper, bubble, textEl };
}

function renderMessages() {
  const chat = getActiveChat();
  const messages = chat?.messages || [];
  messagesEl.innerHTML = '';

  if (messages.length === 0) {
    appendChatHero();
    return;
  }

  messages.forEach((msg, i) => {
    const { wrapper } = createMessageEl(msg.role, msg.content, msg.attachments, i);
    messagesEl.appendChild(wrapper);
  });
  scrollToBottom();
}

function appendChatHero() {
  const hero = document.createElement('div');
  hero.id = 'chat-hero';
  hero.className = 'chat-hero';
  hero.innerHTML = `
    <span class="chat-hero-icon">${ICONS.brand}</span>
    <h2 class="chat-hero-title">How can I help you?</h2>
    <p class="chat-hero-sub">Start a conversation, attach a file, or ask anything.</p>
  `;
  messagesEl.appendChild(hero);
}

function appendMessageEl(role, content = '', attachments = []) {
  const hero = messagesEl.querySelector('.chat-hero');
  if (hero) hero.remove();

  const chat = getActiveChat();
  const idx = chat ? chat.messages.length - 1 : -1;
  const parts = createMessageEl(role, content, attachments, idx);
  messagesEl.appendChild(parts.wrapper);
  scrollToBottom();
  return parts;
}

function scrollToBottom() {
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function renderEffort() {
  effortBtn.textContent = reasoningEffort[0].toUpperCase() + reasoningEffort.slice(1);
  effortPopup.querySelectorAll('button').forEach((b) =>
    b.classList.toggle('active', b.dataset.effort === reasoningEffort));
  // Ultra só aparece em modelo que aceita xhigh
  document.getElementById('effort-ultra').classList.toggle('hidden',
    !/gpt-5|codex/i.test(getSettings().model));
}
effortBtn.addEventListener('click', () => { renderEffort(); effortPopup.classList.toggle('hidden'); });
effortPopup.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-effort]');
  if (!btn) return;
  reasoningEffort = btn.dataset.effort;
  localStorage.setItem('ai_effort', reasoningEffort);
  effortPopup.classList.add('hidden');
  renderEffort();
});
document.addEventListener('click', (e) => {
  if (!e.target.closest('.effort-wrap')) effortPopup.classList.add('hidden');
});
renderEffort();

function startInlineEdit(msgIndex, chat, wrapper) {
  const msg = chat.messages[msgIndex];
  if (!msg) return;

  const bubble = wrapper.querySelector('.message-bubble');
  const actions = wrapper.querySelector('.message-actions');
  wrapper.style.width = Math.max(bubble.offsetWidth, 320) + 'px';
  bubble.remove();
  actions.style.display = 'none';

  const editor = document.createElement('div');
  editor.className = 'inline-edit';

  const textarea = document.createElement('textarea');
  textarea.className = 'inline-edit-textarea';
  textarea.value = msg.content || '';
  textarea.rows = Math.max(2, (msg.content || '').split('\n').length);

  const editorActions = document.createElement('div');
  editorActions.className = 'inline-edit-actions';

  const cancelBtn = document.createElement('button');
  cancelBtn.type = 'button';
  cancelBtn.className = 'inline-edit-btn';
  cancelBtn.textContent = 'Cancel';
  cancelBtn.setAttribute('aria-label', 'Cancel edit');

  const sendBtnEdit = document.createElement('button');
  sendBtnEdit.type = 'button';
  sendBtnEdit.className = 'inline-edit-btn primary';
  sendBtnEdit.textContent = 'Send';
  sendBtnEdit.disabled = true;
  sendBtnEdit.setAttribute('aria-label', 'Send edited message');

  editorActions.append(cancelBtn, sendBtnEdit);
  editor.append(textarea, editorActions);
  wrapper.insertBefore(editor, actions);

  textarea.focus();

  cancelBtn.addEventListener('click', () => {
    cancelEdit(wrapper, msgIndex);
  });

  textarea.addEventListener('input', () => {
    sendBtnEdit.disabled =
      !textarea.value.trim() ||
      textarea.value.trim() === (msg.content || '').trim();

    const lines = Math.max(2, textarea.value.split('\n').length);
    textarea.rows = lines;
    textarea.style.height = 'auto';
    textarea.style.height = Math.min(textarea.scrollHeight, 300) + 'px';
  });

  sendBtnEdit.addEventListener('click', async () => {
    const newContent = textarea.value.trim();
    if (!newContent) return;
    chat.messages[msgIndex].content = newContent;
    chat.messages.splice(msgIndex + 1);
    chat.updatedAt = new Date().toISOString();
    await persistChatsNow();
    renderMessages();
    startStreamingFromIndex(msgIndex, chat);
  });

  textarea.addEventListener('input', () => {
    const lines = Math.max(2, textarea.value.split('\n').length);
    textarea.rows = lines;
    textarea.style.height = 'auto';
    textarea.style.height = Math.min(textarea.scrollHeight, 300) + 'px';
  });
}

function cancelEdit(wrapper, msgIndex) {
  const chat = getActiveChat();
  if (!chat) return;
  const msg = chat.messages[msgIndex];
  if (!msg) return;
  const editor = wrapper.querySelector('.inline-edit');
  if (editor) editor.remove();
  wrapper.style.width = '';
  const bubble = wrapper.querySelector('.message-bubble');
  if (!bubble) {
    const { bubble: newBubble, textEl } = createMessageEl(msg.role, msg.content, msg.attachments, msgIndex);
    const actions = wrapper.querySelector('.message-actions');
    if (actions) {
      actions.style.display = '';
      wrapper.insertBefore(newBubble, actions);
    } else {
      wrapper.appendChild(newBubble);
    }
  } else {
    wrapper.querySelector('.message-actions').style.display = '';
  }
  if (bubble) setMessageContent(bubble.querySelector('.message-text'), msg.content || '', msg.role);
}

async function startStreamingFromIndex(msgIndex, chat) {
  const settings = getSettings();
  if (!settings.baseUrl || !settings.model) {
    openSettings();
    return;
  }

  const payloadMessages = chat.messages.slice(0, msgIndex + 1);
  chat.messages.push({ role: 'assistant', content: '' });
  renderMessages();

  const bubbles = messagesEl.querySelectorAll('.message-assistant .message-bubble');
  const assistantBubble = bubbles[bubbles.length - 1];
  const assistantText = assistantBubble.querySelector('.message-text');
  assistantBubble.classList.add('is-streaming');

  const requestId = uuid();
  state.currentRequestId = requestId;
  setGenerating(true);

  try {
    const result = await window.chat.send({
      requestId,
      messages: payloadMessages,
      config: { ...settings, reasoningEffort },
    });

    const last = chat.messages[chat.messages.length - 1];

    if (result.aborted) {
      if (!last.content) last.content = '(stopped)';
      setMessageContent(assistantText, last.content);
    } else if (!result.ok) {
      last.content = `Error: ${result.error}`;
      setMessageContent(assistantText, last.content);
      assistantBubble.classList.add('message-error');
      playSound('error');
    } else {
      playSound('done');
      if (!last.content) last.content = result.content || '';
      setMessageContent(assistantText, last.content);
    }

    chat.updatedAt = new Date().toISOString();
    autoTitleFromChat(chat);
    renderSidebar();
    await persistChatsNow();
  } catch (err) {
    const last = chat.messages[chat.messages.length - 1];
    last.content = `Error: ${err.message || 'Unexpected error'}`;
    setMessageContent(assistantText, last.content);
    assistantBubble.classList.add('message-error');
  } finally {
    assistantBubble.classList.remove('is-streaming');
    state.currentRequestId = null;
    flushStream();
    setGenerating(false);
    addCodeCopyButtons(assistantText);
    renderMessages();
    chatInput.focus();
  }
}



let streamQueue = '';
let streamShown = '';
let streamTimer = null;

function pumpStream(textEl) {
  if (streamTimer) return;
  streamTimer = setInterval(() => {
    if (!streamQueue) {
      clearInterval(streamTimer);
      streamTimer = null;
      return;
    }
    streamShown += streamQueue.slice(0, 4);
    streamQueue = streamQueue.slice(4);
    setMessageContent(textEl, streamShown);
    scrollToBottom();
  }, 16);
}

function flushStream() {
  clearInterval(streamTimer);
  streamTimer = null;
  streamQueue = '';
  streamShown = '';
}

// ---------- Streaming ----------
window.chat.onStream(({ requestId, delta }) => {
  if (requestId !== state.currentRequestId) return;
  const chat = getActiveChat();
  if (!chat) return;

  const last = chat.messages[chat.messages.length - 1];
  if (!last || last.role !== 'assistant') return;

  last.content += delta;
  streamQueue += delta;

  const bubbles = messagesEl.querySelectorAll('.message-assistant .message-bubble');
  const currentBubble = bubbles[bubbles.length - 1];
  if (currentBubble) {
    const textEl = currentBubble.querySelector('.message-text');
    if (textEl) pumpStream(textEl);
  }
});

function setGenerating(generating) {
  state.isGenerating = generating;
  sendBtn.disabled = generating;
  sendBtn.classList.toggle('hidden', generating);
  stopBtn.classList.toggle('hidden', !generating);
  chatInput.disabled = generating;
  newChatBtn.disabled = generating;
  attachBtn.disabled = generating;
  document.querySelectorAll('.message-actions').forEach((el) => {
    el.style.display = generating ? 'none' : '';
  });
}

async function autoTitleFromChat(chat) {
  if (!chat || chat.title !== 'New Chat') return;

  const firstUser = chat.messages.find((m) => m.role === 'user');
  const firstAssistant = chat.messages.find((m) => m.role === 'assistant');
  if (!firstUser) return;

  const settings = getSettings();
  if (!settings.baseUrl || !settings.model) return;

  try {
    const result = await window.chat.send({
      requestId: uuid(),
      messages: [
        {
          role: 'system',
          content: 'Create a short chat title, maximum 5 words, in the same language as the user. Reply with only the title, no quotes, no period at the end.'
        },
        {
          role: 'user',
          content: `User: ${(firstUser.content || '').slice(0, 500)}\n\nAssistant: ${(firstAssistant?.content || '').slice(0, 500)}`
        }
      ],
      config: { ...settings, reasoningEffort },
    });

    const title = (result.content || '')
      .trim()
      .replace(/^["']|["'.]$/g, '')
      .slice(0, 50);

    if (!title || chat.title !== 'New Chat') return;

    chat.title = title;
    const idx = state.chats.findIndex((c) => c.id === chat.id);
    chatTitle.textContent = chatDisplayName(chat, idx);
    renderSidebar();
    await persistChatsNow();
  } catch {}
}

// ---------- Send ----------
chatForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (state.isGenerating) return;

  const text = chatInput.value.trim();
  const pending = [...state.pendingAttachments];
  if (!text && pending.length === 0) return;

  const settings = getSettings();
  if (!settings.baseUrl || !settings.model) {
    openSettings();
    return;
  }

  const chat = getActiveChat();
  if (!chat) return;

  const attachmentsForMessage = pending.map((a) => ({
    id: a.id,
    name: a.name,
    size: a.size,
    ext: a.ext,
  }));

  chat.messages.push({
    role: 'user',
    content: text,
    attachments: attachmentsForMessage,
  });
  appendMessageEl('user', text, attachmentsForMessage);

  chatInput.value = '';
  chatInput.style.height = 'auto';
  state.pendingAttachments = [];
  renderPendingAttachments();

  chat.messages.push({ role: 'assistant', content: '' });
  const { bubble: assistantBubble, textEl: assistantText } = appendMessageEl('assistant', '');
  assistantBubble.classList.add('is-streaming');

  const requestId = uuid();
  state.currentRequestId = requestId;
  setGenerating(true);

  try {
    const payloadMessages = chat.messages.slice(0, -1);
    const result = await window.chat.send({
      requestId,
      messages: payloadMessages,
      config: { ...settings, reasoningEffort },
    });

    const last = chat.messages[chat.messages.length - 1];

    if (result.aborted) {
      if (!last.content) last.content = '(stopped)';
      setMessageContent(assistantText, last.content);
    } else if (!result.ok) {
      last.content = `Error: ${result.error}`;
      setMessageContent(assistantText, last.content);
      assistantBubble.classList.add('message-error');
      playSound('error');
    } else {
      playSound('done');
      if (!last.content) last.content = result.content || '';
      setMessageContent(assistantText, last.content);
    }

    chat.updatedAt = new Date().toISOString();
    autoTitleFromChat(chat);
    renderSidebar();
    await persistChatsNow();
  } catch (err) {
    const last = chat.messages[chat.messages.length - 1];
    last.content = `Error: ${err.message || 'Unexpected error'}`;
    setMessageContent(assistantText, last.content);
    assistantBubble.classList.add('message-error');
  } finally {
    assistantBubble.classList.remove('is-streaming');
    state.currentRequestId = null;
    flushStream();
    setGenerating(false);
    addCodeCopyButtons(assistantText);
    chatInput.focus();
  }
});

stopBtn.addEventListener('click', async () => {
  if (state.currentRequestId) {
    await window.chat.cancel(state.currentRequestId);
  }
});

/** Export current chat as JSON or Markdown file */
function exportChat(format) {
  const chat = getActiveChat();
  if (!chat) return;

  const today = new Date().toISOString().split('T')[0];
  let content;

  if (format === 'json') {
    content = JSON.stringify(chat, null, 2);
  } else {
    // Markdown: simple header + messages
    const lines = [];
    lines.push(`# ${chat.title || 'Chat'}`);
    lines.push(`* Exported on ${new Date().toLocaleDateString()} *`);
    lines.push('');
    chat.messages.forEach((m, i) => {
      const role = m.role === 'user' ? '**Usuário**' : '**Assistente****';
      lines.push(`## Message ${i + 1}`);
      lines.push(`${role}: ${m.content || ''}`);
      lines.push('');
    });
    content = lines.join('\n');
  }

  const blob = new Blob([content], { type: format === 'json' ? 'application/json' : 'text/markdown' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${chat.title || 'chat'}-${today}.${format}`;
  a.click();
  URL.revokeObjectURL(url);
};

chatInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault();
    chatForm.requestSubmit();
  }
});

chatInput.addEventListener('input', () => {
  chatInput.style.height = 'auto';
  chatInput.style.height = Math.min(chatInput.scrollHeight, 160) + 'px';
});

// Close history menu when clicking outside
document.addEventListener('click', (e) => {
  if (chatHistoryMenu && !e.target.closest('#chat-history-menu')) {
    chatHistoryMenu.classList.add('hidden');
  }
});

// Export popup/menu
const exportBtn = document.getElementById('export-btn');
const exportPopup = document.getElementById('export-popup');

exportBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  exportPopup.classList.toggle('open');
});

// Close popup when clicking outside
document.addEventListener('click', (e) => {
  if (!e.target.closest('#export-popup') && !e.target.closest('#export-btn')) {
    exportPopup.classList.remove('open');
  }
});

// Export format handlers
const exportPopupItems = exportPopup.querySelectorAll('.export-popup-item');

exportPopupItems.forEach((item) => {
  item.addEventListener('click', (e) => {
    const format = item.dataset.format;
    if (item.disabled) return;
    exportPopup.classList.remove('open');
    exportChat(format);
  });
});

// Close popup when ESC is pressed
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && exportPopup.classList.contains('open')) {
    exportPopup.classList.remove('open');
  }
});

// ---------- Hide loading view ----------
function hideLoadingView() {
  const loading = document.getElementById('loading-view');
  if (!loading) return;
  loading.classList.add('loading-hide');
  setTimeout(() => loading.remove(), 350);
}

// ---------- Init (mostra tela de PIN primeiro) ----------

async function init() {
  await Promise.all([
    new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))),
    new Promise(r => setTimeout(r, 600)),
  ]);
  hideLoadingView();
  generateCaptcha();
  showView('auth');
  captchaAnswer.focus();
}

init()