const { contextBridge, ipcRenderer, webUtils, webFrame } = require('electron');

//console.log('[Preload] Loading preload script...');

// ---------- APIs do app (chat, persistência, anexos) ----------
contextBridge.exposeInMainWorld('chats', {
  load: () => ipcRenderer.invoke('chats:load'),
  save: (data) => ipcRenderer.invoke('chats:save', data),
});

contextBridge.exposeInMainWorld('chat', {
  send: (payload) => ipcRenderer.invoke('chat:send', payload),
  cancel: (requestId) => ipcRenderer.invoke('chat:cancel', requestId),
  onStream: (callback) => {
    const listener = (_event, data) => callback(data);
    ipcRenderer.on('chat:stream', listener);
    return () => ipcRenderer.removeListener('chat:stream', listener);
  },
});

contextBridge.exposeInMainWorld('attachments', {
  pick: () => ipcRenderer.invoke('attachments:pick'),
  attachPaths: (paths) => ipcRenderer.invoke('attachments:attachPaths', paths),
  saveText: (text, name) => ipcRenderer.invoke('attachments:saveText', { text, name }),
  getPathForFile: (file) => {
    try {
      return webUtils.getPathForFile(file);
    } catch {
      return null;
    }
  },
});

// ---------- Controles da barra customizada ----------
const winAPI = {
  close: () => ipcRenderer.send('window:close'),
  minimize: () => ipcRenderer.send('window:minimize'),
  toggleMaximize: () => ipcRenderer.send('window:maximize'),
};

contextBridge.exposeInMainWorld('win', winAPI);

contextBridge.exposeInMainWorld('zoom', {
  set: (factor) => webFrame.setZoomFactor(factor),
  get: () => webFrame.getZoomFactor(),
});

//console.log('[Preload] API exposed:', Object.keys(winAPI));
