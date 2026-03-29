const { app, BrowserWindow } = require('electron');

function createWindow() {
  const win = new BrowserWindow({
    width: 1800, // ปรับขนาดหน้าจอเริ่มต้นได้ตามต้องการ
    height: 860,
  });
  // สั่งให้โหลดไฟล์ของคุณ
  win.loadFile('adv3_ver4.html'); 
}

app.whenReady().then(createWindow);