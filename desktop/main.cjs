const { app, BrowserWindow, net, protocol, shell } = require('electron');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const scheme = 'matematica';
const origin = scheme + '://app';
const csp = [
  "default-src 'none'", "script-src 'self'", "style-src 'self' 'unsafe-inline'",
  "font-src 'self' data:", "connect-src 'self'", "worker-src 'self'", "img-src 'self' data: blob:",
  "object-src 'none'", "base-uri 'none'", "frame-ancestors 'none'",
].join('; ');

protocol.registerSchemesAsPrivileged([{
  scheme, privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true },
}]);

function openWindow() {
  const window = new BrowserWindow({
    width: 1440, height: 950, minWidth: 790, minHeight: 620,
    show: false, title: 'Matematica Applicata', backgroundColor: '#f4f7fc',
    autoHideMenuBar: true, icon: path.join(__dirname, 'icon.ico'),
    webPreferences: { contextIsolation: true, sandbox: true, nodeIntegration: false, spellcheck: false },
  });
  window.webContents.session.setPermissionRequestHandler((_contents, _permission, respond) => respond(false));
  window.webContents.on('will-navigate', (event) => event.preventDefault());
  window.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:\/\//i.test(url)) void shell.openExternal(url);
    return { action: 'deny' };
  });
  window.once('ready-to-show', () => window.show());
  void window.loadURL(origin + '/');
}

app.whenReady().then(() => {
  const distribution = path.resolve(__dirname, '../dist');
  protocol.handle(scheme, async (request) => {
    const url = new URL(request.url);
    if (url.hostname !== 'app' || request.method !== 'GET') return new Response(null, { status: 404 });
    try {
      const requestedPath = decodeURIComponent(url.pathname);
      const file = path.resolve(distribution, '.' + (requestedPath === '/' ? '/index.html' : requestedPath));
      const relative = path.relative(distribution, file);
      if (!relative || relative === '..' || relative.startsWith('..' + path.sep) || path.isAbsolute(relative)) {
        return new Response(null, { status: 404 });
      }
      const fetched = await net.fetch(pathToFileURL(file).href);
      const headers = new Headers(fetched.headers);
      headers.set('Content-Security-Policy', csp);
      return new Response(fetched.body, { status: fetched.status, headers });
    } catch {
      return new Response(null, { status: 404 });
    }
  });
  openWindow();
  app.on('activate', () => { if (!BrowserWindow.getAllWindows().length) openWindow(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
