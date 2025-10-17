const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const { exec } = require('child_process');
const os = require('os');

// Hot reload for development
if (process.env.NODE_ENV === 'development') {
  require('electron-reload')(__dirname, {
    electron: path.join(__dirname, 'node_modules', '.bin', 'electron'),
    hardResetMethod: 'exit'
  });
}

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 300,
    height: 600,
    resizable: false,
    frame: false, // Remove native window frame
    titleBarStyle: 'hidden', // Hide title bar
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    },
    icon: path.join(__dirname, 'assets/icon.png'), // Optional icon
    title: 'Network Info - Sikanet',
    show: false // Don't show until ready
  });

  mainWindow.loadFile('index.html');
  
  // Remove menu bar for cleaner look
  mainWindow.setMenuBarVisibility(false);
  
  // Show window when ready
  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
  });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

// Network information functions
function getNetworkInfo() {
  const interfaces = os.networkInterfaces();
  const networkInfo = {};
  
  for (const [name, addresses] of Object.entries(interfaces)) {
    for (const address of addresses) {
      if (address.family === 'IPv4' && !address.internal) {
        networkInfo[name] = {
          ip: address.address,
          mac: address.mac,
          netmask: address.netmask
        };
        break;
      }
    }
  }
  
  return networkInfo;
}

function getDNSInfo() {
  return new Promise((resolve) => {
    exec('nslookup google.com', (error, stdout, stderr) => {
      if (error) {
        resolve({ error: 'DNS lookup failed' });
        return;
      }
      resolve({ output: stdout });
    });
  });
}

function pingHost(host = '8.8.8.8') {
  return new Promise((resolve) => {
    const command = process.platform === 'win32' ? `ping -n 4 ${host}` : `ping -c 4 ${host}`;
    exec(command, (error, stdout, stderr) => {
      if (error) {
        resolve({ error: 'Ping failed' });
        return;
      }
      resolve({ output: stdout });
    });
  });
}

// IPC handlers
ipcMain.handle('get-network-info', () => {
  return getNetworkInfo();
});

ipcMain.handle('get-dns-info', () => {
  return getDNSInfo();
});

ipcMain.handle('ping-host', (event, host) => {
  return pingHost(host);
});

ipcMain.handle('get-system-info', () => {
  return {
    hostname: os.hostname(),
    platform: os.platform(),
    arch: os.arch(),
    uptime: os.uptime(),
    totalMemory: os.totalmem(),
    freeMemory: os.freemem()
  };
});

// Window management handlers
ipcMain.handle('window-minimize', () => {
  if (mainWindow) {
    mainWindow.minimize();
  }
});

ipcMain.handle('window-maximize', () => {
  if (mainWindow) {
    if (mainWindow.isMaximized()) {
      mainWindow.unmaximize();
    } else {
      mainWindow.maximize();
    }
  }
});

ipcMain.handle('window-close', () => {
  if (mainWindow) {
    mainWindow.close();
  }
});

ipcMain.handle('window-is-maximized', () => {
  return mainWindow ? mainWindow.isMaximized() : false;
});
