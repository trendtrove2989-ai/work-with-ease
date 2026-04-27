const { app, BrowserWindow } = require('electron');

app.whenReady().then(() => {
    const win = new BrowserWindow({
        width: 1400,
        height: 900,
        webPreferences: {
            webviewTag: true, // THIS MUST BE TRUE
            contextIsolation: false
        }
    });
    win.loadFile('index.html');
});