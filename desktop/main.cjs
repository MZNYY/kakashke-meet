'use strict';

const { app, BrowserWindow, globalShortcut, ipcMain, net, protocol, session, clipboard } = require('electron');
const { autoUpdater } = require('electron-updater');
const { execFile } = require('node:child_process');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

let mainWindow;
let callWindow = null;
let currentCallState = null;

autoUpdater.autoDownload = false;
autoUpdater.autoInstallOnAppQuit = true;

autoUpdater.on('update-available', (info) => {
  mainWindow?.webContents.send('ryadom:update-available', {
    version: info.version
  });
});

autoUpdater.on('update-downloaded', (info) => {
  mainWindow?.webContents.send('ryadom:update-downloaded', {
    version: info.version
  });
});

autoUpdater.on('error', (error) => {
  console.error('[Updater] Ошибка:', error);
});
const appRoot = path.resolve(__dirname, '..');
app.setPath('userData', path.join(app.getPath('appData'), 'Рядом'));

const gameDetectionScript = String.raw`
$ErrorActionPreference = 'SilentlyContinue'
Add-Type -TypeDefinition @'
using System;
using System.Runtime.InteropServices;
public struct KMRect { public int Left; public int Top; public int Right; public int Bottom; }
public static class KMWindow {
  [DllImport("user32.dll")] public static extern IntPtr GetForegroundWindow();
  [DllImport("user32.dll")] public static extern uint GetWindowThreadProcessId(IntPtr handle, out uint processId);
  [DllImport("user32.dll")] public static extern bool GetWindowRect(IntPtr handle, out KMRect rect);
  [DllImport("user32.dll")] public static extern int GetSystemMetrics(int index);
  public static uint ForegroundProcessId() {
    uint processId = 0;
    IntPtr handle = GetForegroundWindow();
    if (handle != IntPtr.Zero) GetWindowThreadProcessId(handle, out processId);
    return processId;
  }
  public static int[] ForegroundBounds() {
    KMRect rect;
    IntPtr handle = GetForegroundWindow();
    if (handle == IntPtr.Zero || !GetWindowRect(handle, out rect)) return new int[0];
    return new int[] { rect.Left, rect.Top, rect.Right, rect.Bottom };
  }
}
'@
$foregroundId = [KMWindow]::ForegroundProcessId()
$screenWidth = [KMWindow]::GetSystemMetrics(0)
$screenHeight = [KMWindow]::GetSystemMetrics(1)
$foregroundIsFullscreen = $false
try {
  $bounds = [KMWindow]::ForegroundBounds()
  if ($bounds.Length -eq 4) {
    $foregroundIsFullscreen = $bounds[0] -le 5 -and $bounds[1] -le 5 -and $bounds[2] -ge ($screenWidth - 5) -and $bounds[3] -ge ($screenHeight - 5)
  }
} catch {
}
$excluded = @('explorer','searchhost','startmenuexperiencehost','shellexperiencehost','applicationframehost','systemsettings','kakashke meet','chrome','msedge','firefox','opera','brave','vivaldi','vlc','mpv','potplayer','wmplayer','discord','code','notepad','taskmgr','powershell','pwsh','cmd','windowsterminal','steam','steamwebhelper','epicgameslauncher','ubisoftconnect','eadesktop','ealauncher','battle.net','goggalaxy','xboxapp','gamebar')
$patterns = @('(?i)\\steamapps\\common\\([^\\]+)\\','(?i)\\epic games\\([^\\]+)\\','(?i)\\xboxgames\\([^\\]+)\\','(?i)\\ubisoft game launcher\\games\\([^\\]+)\\','(?i)\\ea games\\([^\\]+)\\','(?i)\\riot games\\([^\\]+)\\','(?i)\\(World of Warcraft|Overwatch|Diablo IV|StarCraft II|Hearthstone)\\','(?i)\\gog galaxy\\games\\([^\\]+)\\','(?i)\\games\\([^\\]+)\\')
$games = @()
foreach ($process in Get-Process) {
  try {
    if ($excluded -contains $process.ProcessName.ToLowerInvariant()) { continue }
    $processPath = $process.Path
    if (-not $processPath) { continue }
    foreach ($pattern in $patterns) {
      $match = [regex]::Match($processPath, $pattern)
      if ($match.Success) {
        $score = if ($process.Id -eq $foregroundId) { 2 } else { 1 }
        $games += [PSCustomObject]@{ Name = $match.Groups[1].Value; Score = $score }
        break
      }
    }
  } catch { }
}
if ($foregroundIsFullscreen -and $foregroundId -ne 0) {
  try {
    $foreground = Get-Process -Id $foregroundId
    if ($foreground -and $excluded -notcontains $foreground.ProcessName.ToLowerInvariant()) {
      $title = $foreground.MainWindowTitle.Trim()
      if ($title) { $games += [PSCustomObject]@{ Name = $title; Score = 3 } }
    }
  } catch { }
}
$selected = $games | Sort-Object Score -Descending | Select-Object -First 1
if ($selected) { [Console]::OutputEncoding = [System.Text.Encoding]::UTF8; [Console]::Write($selected.Name) }
`;

function detectCurrentGame() {
  if (process.platform !== 'win32') return Promise.resolve('');
  return new Promise((resolve) => {
    execFile('powershell.exe', ['-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-Command', gameDetectionScript], {
      windowsHide: true,
      timeout: 7000,
      maxBuffer: 1024 * 1024
    }, (error, stdout) => {
      if (error) {
        if (error.code !== 'ETIMEDOUT') console.warn('Game detection failed:', error.message);
        resolve('');
        return;
      }
      resolve(String(stdout || '').replace(/^\uFEFF/, '').replace(/[\r\n]+/g, ' ').trim().slice(0, 60));
    });
  });
}

protocol.registerSchemesAsPrivileged([{
  scheme: 'ryadom',
  privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true }
}]);

function registerAppProtocol() {
  protocol.handle('ryadom', (request) => {
    const url = new URL(request.url);
    if (url.hostname !== 'app') return new Response('Not found', { status: 404 });
    const requestedPath = decodeURIComponent(url.pathname === '/' ? '/index.html' : url.pathname);
    const filePath = path.resolve(appRoot, `.${requestedPath}`);
    if (!filePath.startsWith(`${appRoot}${path.sep}`)) return new Response('Not found', { status: 404 });
    return net.fetch(pathToFileURL(filePath).href);
  });
}

function configureMediaPermissions() {
  session.defaultSession.setPermissionCheckHandler((webContents, permission) => {
    return webContents.getURL().startsWith('ryadom://app/') && permission === 'media';
  });

  session.defaultSession.setPermissionRequestHandler((webContents, permission, callback, details) => {
    const appPage = webContents.getURL().startsWith('ryadom://app/');
    const requestedAudio = Array.isArray(details?.mediaTypes)
      && details.mediaTypes.includes('audio')
      && !details.mediaTypes.includes('video');
    callback(appPage && permission === 'media' && requestedAudio);
  });
}

function registerMicrophoneShortcut() {
  const registered = globalShortcut.register('Control+Alt+F8', () => {
    if (!mainWindow || mainWindow.isDestroyed()) return;
    mainWindow.webContents.send('ryadom:toggle-microphone');
  });
  if (!registered) console.warn('Could not register Ctrl+Alt+F8 microphone shortcut.');
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1120,
    height: 760,
    minWidth: 850,
    minHeight: 590,
    show: false,
 fullscreenwindow: true,
    backgroundColor: '#101513',
    autoHideMenuBar: true,
    title: 'Kakashke Meet',
    icon: path.join(appRoot, 'icon.ico'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true
    }
  });

  mainWindow.once('ready-to-show', () => {
  mainWindow.maximize();
  mainWindow.show();
});
  mainWindow.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  mainWindow.webContents.on('will-navigate', (event, url) => {
    if (!url.startsWith('ryadom://app/')) event.preventDefault();
  });
  mainWindow.on('focus', () => mainWindow.flashFrame(false));
  mainWindow.loadURL('ryadom://app/?desktop=1');
  mainWindow.webContents.on('did-fail-load', (event, errorCode, errorDescription, validatedURL) => {
  console.error('LOAD FAILED:', errorCode, errorDescription, validatedURL);
});

mainWindow.webContents.on('did-finish-load', () => {
  console.log('PAGE LOADED:', mainWindow.webContents.getURL());
});
  mainWindow.on('closed', () => { mainWindow = null; });
}
  ipcMain.handle('ryadom:download-update', async (event) => {
    if (!mainWindow || event.sender.id !== mainWindow.webContents.id) return false;
    if (!event.sender.getURL().startsWith('ryadom://app/')) return false;

    try {
      await autoUpdater.downloadUpdate();
      return true;
    } catch (error) {
      console.error('[Updater] Ошибка скачивания:', error);
      return false;
    }
  });
  function createCallWindow() {
  if (callWindow && !callWindow.isDestroyed()) {
    callWindow.show();
    callWindow.focus();
    return;
  }

  callWindow = new BrowserWindow({
    width: 380,
    height: 300,
    minWidth: 340,
    minHeight: 260,
    resizable: true,
    show: false,
    backgroundColor: '#101513',
    autoHideMenuBar: true,
    title: 'Kakashke Meet — Звонок',
    icon: path.join(appRoot, 'icon.ico'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true
    }
  });

  callWindow.once('ready-to-show', () => {
    callWindow.show();

    if (currentCallState) {
      callWindow.webContents.send('ryadom:call-state', currentCallState);
    }
  });
  callWindow.loadURL('ryadom://app/desktop/call.html');

  callWindow.on('closed', () => {
    callWindow = null;
  });
}

  ipcMain.handle('ryadom:install-update', (event) => {
    if (!mainWindow || event.sender.id !== mainWindow.webContents.id) return false;
    if (!event.sender.getURL().startsWith('ryadom://app/')) return false;

    autoUpdater.quitAndInstall();
    return true;
  });
app.whenReady().then(() => {
    ipcMain.handle('ryadom:open-call-window', (event) => {
    if (!mainWindow || event.sender.id !== mainWindow.webContents.id) return false;
    if (!event.sender.getURL().startsWith('ryadom://app/')) return false;

    createCallWindow();
    return true;
  });

    ipcMain.on('ryadom:call-state', (event, state) => {
    if (!mainWindow || event.sender.id !== mainWindow.webContents.id) return;

    currentCallState = state;

    if (!callWindow || callWindow.isDestroyed()) return;
    callWindow.webContents.send('ryadom:call-state', state);
  });

  ipcMain.on('ryadom:call-action', (event, action) => {
    if (!callWindow || event.sender.id !== callWindow.webContents.id) return;
    if (!mainWindow || mainWindow.isDestroyed()) return;
    mainWindow.webContents.send('ryadom:call-action', action);
  });
  
  ipcMain.handle('ryadom:copy-text', (event, text) => {
  if (!event.sender.getURL().startsWith('ryadom://app/')) return false;
  if (typeof text !== 'string') return false;

  clipboard.writeText(text);
  return true;
});
  if (process.platform === 'win32') app.setAppUserModelId('ru.ryadom.chat');
  ipcMain.on('ryadom:flash-taskbar', (event) => {
    if (mainWindow && !mainWindow.isDestroyed() && event.sender.id === mainWindow.webContents.id) mainWindow.flashFrame(true);
  });
  ipcMain.handle('ryadom:detect-current-game', (event) => {
    if (!event.sender.getURL().startsWith('ryadom://app/')) return '';
    return detectCurrentGame();
  });
  registerAppProtocol();
  configureMediaPermissions();
  createWindow();
  registerMicrophoneShortcut();
    if (app.isPackaged) {
    autoUpdater.checkForUpdates().catch((error) => {
      console.error('[Updater] Не удалось проверить обновления:', error);
    });
  }
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('will-quit', () => globalShortcut.unregisterAll());
app.on('window-all-closed', () => app.quit());
