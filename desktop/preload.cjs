const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('ryadomDesktop', Object.freeze({
  isDesktop: true,
  microphoneShortcut: 'Ctrl+Alt+F8',

  openCallWindow() {
    return ipcRenderer.invoke('ryadom:open-call-window');
  },

    sendCallState(state) {
    ipcRenderer.send('ryadom:call-state', state);
  },

  onCallState(callback) {
    if (typeof callback !== 'function') return () => {};
    const listener = (_, state) => callback(state);
    ipcRenderer.on('ryadom:call-state', listener);
    return () => ipcRenderer.removeListener('ryadom:call-state', listener);
  },

  sendCallAction(action) {
    ipcRenderer.send('ryadom:call-action', action);
  },

  onCallAction(callback) {
    if (typeof callback !== 'function') return () => {};
    const listener = (_, action) => callback(action);
    ipcRenderer.on('ryadom:call-action', listener);
    return () => ipcRenderer.removeListener('ryadom:call-action', listener);
  },
  
  onToggleMicrophone(callback) {
    if (typeof callback !== 'function') return () => {};
    const listener = () => callback();
    ipcRenderer.on('ryadom:toggle-microphone', listener);
    return () => ipcRenderer.removeListener('ryadom:toggle-microphone', listener);
  },

  detectCurrentGame() {
    return ipcRenderer.invoke('ryadom:detect-current-game');
  },

  flashTaskbar() {
    ipcRenderer.send('ryadom:flash-taskbar');
  },

    copyText(text) {
    return ipcRenderer.invoke('ryadom:copy-text', text);
  },

  onUpdateAvailable(callback) {
    if (typeof callback !== 'function') return () => {};
    const listener = (_, info) => callback(info);
    ipcRenderer.on('ryadom:update-available', listener);
    return () => ipcRenderer.removeListener('ryadom:update-available', listener);
  },

  onUpdateDownloaded(callback) {
    if (typeof callback !== 'function') return () => {};
    const listener = (_, info) => callback(info);
    ipcRenderer.on('ryadom:update-downloaded', listener);
    return () => ipcRenderer.removeListener('ryadom:update-downloaded', listener);
  },

  downloadUpdate() {
    return ipcRenderer.invoke('ryadom:download-update');
  },

  installUpdate() {
    return ipcRenderer.invoke('ryadom:install-update');
  }
}));