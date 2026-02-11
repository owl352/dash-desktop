const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('api', {
  saveWalletFromMnemonic: async (mnemonic, network) => ipcRenderer.invoke('saveWalletFromMnemonic', mnemonic, network),
  getWalletsByNetwork: async (network) => ipcRenderer.invoke('getWalletsByNetwork', network),
  getIdentifierFromWalletByIndex: async (walletId, identityIndex, keyIndex) => ipcRenderer.invoke('getIdentifierFromWalletByIndex', walletId, identityIndex, keyIndex)
})
