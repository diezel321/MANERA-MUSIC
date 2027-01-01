const { app, BrowserWindow, globalShortcut } = require('electron');
const path = require('path');
let win;
function createWindow(){win=new BrowserWindow({width:1100,height:760,minWidth:360,minHeight:520,backgroundColor:'#09090d',title:'MANERA MUSIC',webPreferences:{preload:path.join(__dirname,'preload.cjs'),contextIsolation:true,nodeIntegration:false,sandbox:true}});win.loadFile('index.html');}
app.whenReady().then(()=>{createWindow();globalShortcut.register('F8',()=>{if(!win)return;win.isVisible()?win.hide():win.show();});globalShortcut.register('F7',()=>{if(win)win.setAlwaysOnTop(!win.isAlwaysOnTop());});});
app.on('will-quit',()=>globalShortcut.unregisterAll());app.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit();});