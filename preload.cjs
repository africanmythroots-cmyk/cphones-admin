const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  getSystemInfo: () => ipcRenderer.invoke('get-system-info'),
  onNewOrderNotification: (callback) => ipcRenderer.on('new-order', (event, value) => callback(value))
});
