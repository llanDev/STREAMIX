const { app, BrowserWindow, Menu, shell } = require('electron');
const path = require('node:path');

const SITE_URL = 'https://llandev.github.io/STREAMIX/';
const SITE_ORIGIN = new URL(SITE_URL).origin;

let mainWindow;

function openExternalSafely(rawUrl) {
  try {
    const url = new URL(rawUrl);
    if (url.protocol === 'https:' || url.protocol === 'mailto:') {
      return shell.openExternal(url.toString());
    }
  } catch (error) {
    console.warn('Link externo ignorado:', error.message);
  }
  return Promise.resolve();
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 900,
    minHeight: 620,
    show: false,
    title: 'STREAMIX',
    backgroundColor: '#080610',
    autoHideMenuBar: true,
    icon: path.join(__dirname, 'assets', 'icon.png'),
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
      webSecurity: true
    }
  });

  // O app abre a versão oficial do GitHub Pages. Assim, atualizações do site
  // aparecem no Desktop sem precisar gerar um novo instalador a cada mudança.
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    openExternalSafely(url);
    return { action: 'deny' };
  });

  mainWindow.webContents.on('will-navigate', (event, targetUrl) => {
    try {
      const target = new URL(targetUrl);
      if (target.origin !== SITE_ORIGIN) {
        event.preventDefault();
        openExternalSafely(targetUrl);
      }
    } catch {
      event.preventDefault();
    }
  });

  mainWindow.once('ready-to-show', () => mainWindow.show());
  mainWindow.on('closed', () => { mainWindow = null; });

  mainWindow.loadURL(SITE_URL).catch(async (error) => {
    console.error('Não foi possível abrir o STREAMIX:', error);
    if (mainWindow && !mainWindow.isDestroyed()) {
      await mainWindow.loadFile(path.join(__dirname, 'offline.html'));
      mainWindow.show();
    }
  });
}

const menuTemplate = [
  {
    label: 'STREAMIX',
    submenu: [
      { label: 'Recarregar', accelerator: 'CmdOrCtrl+R', click: () => mainWindow?.reload() },
      { type: 'separator' },
      { role: 'quit', label: 'Sair do STREAMIX' }
    ]
  },
  {
    label: 'Janela',
    submenu: [
      { role: 'minimize', label: 'Minimizar' },
      { role: 'zoom', label: 'Zoom' },
      { role: 'togglefullscreen', label: 'Tela cheia' }
    ]
  },
  {
    label: 'Ajuda',
    submenu: [
      {
        label: 'Abrir STREAMIX no navegador',
        click: () => openExternalSafely(SITE_URL)
      },
      {
        label: 'Sobre o Electron',
        click: () => openExternalSafely('https://www.electronjs.org/')
      }
    ]
  }
];

app.whenReady().then(() => {
  app.setAppUserModelId('com.streamix.desktop');
  Menu.setApplicationMenu(Menu.buildFromTemplate(menuTemplate));
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
