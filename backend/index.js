import { app, BrowserWindow } from 'electron'
import backend from './src/backend.js'
import path from 'path'

const createWindow = async () => {
  await backend.start()

  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(process.cwd(), 'backend/preload.cjs')
    }
  })

  await win.loadFile('../frontend/index.html')
}

app.whenReady().then(() => {
  createWindow().catch(console.error)
}).catch(console.error)
