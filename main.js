const { app, BrowserWindow } = require('electron');
const path = require('path'); // Added to handle file paths correctly

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    backgroundColor: '#0f172a',
    // 1. ADDED THE ICON PROPERTY HERE
    icon: path.join(__dirname, 'assets/icon.ico'), 
    webPreferences: {
      // 2. FIXED THE TYPO (Removed the '奧' character)
      nodeIntegration: true, 
      contextIsolation: false
    }
  });

  win.loadFile('index.html');
  
  // Optional: removes the default File/Edit menu for a cleaner look
  win.setMenuBarVisibility(false); 
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});