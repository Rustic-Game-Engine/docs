# Build and distribute a project

Open a writable project in the editor, choose **File → Build Project…**, and select a target. Every build gets a new `project-*` folder in the project's configured builds directory. The dialog displays requirements, build failures, and the successful output path. Settings are saved in `config/build.json` when you build. Failed output folders are removed; previous successful builds remain available.

Game packages contain a validated snapshot of the **active scene, including unsaved edits**, other scenes in `scene/` or `scenes/`, assets in `assets/`, HTML/CSS UI in `ui/`, game settings, and registered script sources. Save other scenes before building. This packages the engine runtime and scripts; it does not translate scripts into machine code. The current snapshot collector uses these standard content folders. Projects with custom content paths should move referenced content into the standard folders before exporting.

The editor and game runtime automatically reuse geometry for repeated primitives and imported meshes. They skip camera draws for meshes whose bounds are fully outside the view. Shadow passes can still use objects outside the camera view. Games carry the runtime from the engine version used to build them, so rebuild and redistribute your project after updating the engine to get rendering improvements in an existing game.

Desktop games now pass rendered pixels directly to the window in the same
color format. Embedded Play keeps only the latest completed frame. Static web
and Android players read completed frames directly from WebAssembly memory.
Rebuild and deploy the whole package together so the loader and runtime match.
For a performance comparison, use the same scene, camera and window size,
then compare frame times after the scene finishes loading.

## Resolution and aspect ratio

Rebuild your game with the updated editor and runtime. Desktop, web and
Android builds use the available physical pixels automatically.
then compare frame times after the scene finishes loading. Hosted web builds
still compress and send images over the network.

## Resolution and aspect ratio

Rebuild your game with the updated editor and runtime. Desktop, static web,
hosted web and Android builds use the available physical pixels automatically.
No script or resolution setting is required. The engine fits each frame within 7,680 pixels per edge and 33,177,600 pixels total (8K UHD). Larger views scale proportionally.
For example, a 7,680 × 4,320 display can render at full resolution when the
game fills the screen. Rotate or resize the game and click an object near
the edge to check that its shape and picking stay aligned. If a desktop game
still shows bars, check startup scripts for an explicit `aspectRatio` and
clear it with `game.window.configure({aspectRatio=false})` in Lua.

8K requires sufficient GPU texture capacity and memory. A single uncompressed
8K color frame uses about 127 MiB. Reduce the window size if rendering stalls.
8K color frame uses about 127 MiB. Hosted games also need enough network
bandwidth for each PNG. Reduce the window size if rendering stalls.

## Windows game, installer and uninstaller

Build on Windows with `rustic-runtime.exe` beside the editor. Installed engine distributions include it; source users should build the workspace. A compatible Windows GPU/driver is required to run the game.

1. Select **Windows game (.exe)** and enter the application name.
2. Leave **Create a custom installer** enabled to build setup, or disable it for a portable game folder.
3. For setup, leave the **Inno Setup compiler** field as `ISCC.exe` (or blank). When you click **Build Project**, the background worker finds Inno Setup on PATH, in standard installation folders, or through its Windows uninstall registration. If missing, it downloads the signed Inno Setup 6.7.3 installer from the official GitHub release and installs it for the current user without administrator access. The compiler folder is added to your user PATH, and this build continues without restarting the editor. First installation requires internet access. To use a custom installation, expand **Design installer** and enter its existing absolute `ISCC.exe` path.
4. Set a numeric version such as `1.0.0`, publisher and welcome message. Choose modern/classic wizard styling and whether to offer a desktop shortcut. The dialog shows a text preview.
5. Optionally use **Browse…** beside the license, setup icon, and wizard image fields to select a plain text (`.txt`) license, `.ico` setup icon, and `.bmp` wizard image. The file explorer starts in your project folder and stores the selected path relative to it. Copy files from outside the project into it before selecting them; otherwise the dialog reports an error and keeps the previous value. You can also type or clear these optional paths directly. For example, `branding/license.txt`, `branding/setup.ico`, and `branding/wizard.bmp`. Inno Setup validates image formats/dimensions; its standard large wizard image is 164 × 314 pixels. The compiled wizard displays these images; the editor preview displays text.
6. Click **Build Project**. For the standard wizard, distribute `setup.exe`; for a custom UI, distribute `install/setup.exe` as described in the [custom installer UI guide](/docs/guides/custom-installer). Alternatively, distribute the complete `game/` folder containing `<Application name>.exe` and `data/`. Launch the game by opening the executable; the editor is not required.

Windows installer compilation uses Inno Setup. If your game uses C# behaviors, install .NET SDK 10 or newer on the computer that runs the game.

Setup installs per user into `%LOCALAPPDATA%\Programs\<Application name>`, adds a Start menu shortcut and an uninstaller, and optionally offers a desktop shortcut. The generated `installer.iss` is kept beside setup for inspection. The setup icon customizes the installer, not the game executable's embedded icon. These are unsigned builds; signing and store publication are separate steps.

The game opens a native window and an isolated simulation. Each game window receives keyboard, mouse and touch input. Closing the main window stops the simulation. Use the [native game window APIs](/docs/api/game-windows) to configure display modes, resize limits and secondary scene windows. Logs are written under `%LOCALAPPDATA%\RusticGames\<Application name>\logs` on Windows. Lua 5.4, JavaScript and HTML/CSS script support are bundled. Available sibling DLLs and `rustic-luau-host.exe` are copied. Other external script languages still require their supported toolchains on the player's machine; test the result on a clean machine.

The camera follows the game window's aspect ratio. Resize the game to a tall or
wide window to check framing and pointer alignment.

### Custom UI in `scripts/install` (Windows)

See [Custom installer UI](/docs/guides/custom-installer) for C# Windows Forms and
HTML/CSS/JavaScript setup, complete examples, build requirements and distribution
instructions.

### Custom uninstaller UI (Windows)

A Windows setup package can open your own **C# Windows Forms** or
**HTML/CSS/JavaScript** uninstaller from **Settings → Apps → Installed apps**.
You can pair it with the standard setup wizard or a custom setup UI. Without
a custom uninstaller manifest, Windows opens the standard Inno Setup uninstaller.

1. Create `scripts/uninstall/uninstaller.json` in the game project.
2. Add the UI entry and any assets under `scripts/uninstall/`. Paths in the
   manifest are relative to that directory. These files require no scene attachment.
3. On a Windows x64 build machine with Inno Setup and **.NET SDK 8 or newer**,
   use **File → Build Project… → Windows game (.exe)** with **Create a custom
   installer** enabled.
4. Distribute `setup.exe` for the standard installer or `install/setup.exe`
   for the custom installer. Setup embeds and registers the custom uninstaller.
5. Install the game, close it, then select **Uninstall** in Windows Installed
   Apps. Verify that closing your UI before confirming leaves the game
   installed and that confirming removes the game and its installer-managed
   shortcuts.

The optional `window` object uses the same settings as the custom setup UI.
Players do not need a .NET installation. The web UI requires Microsoft Edge
WebView2 Runtime. Inno Setup removes the files recorded during installation
from the actual installation folder, including when a player chose a different
folder during setup. Save files and other content created separately are outside
the removal contract. Silent uninstall commands still use Inno Setup directly.
Portable folders and packages copied by the Python companion installer do not
register a Windows uninstaller.

#### HTML/CSS/JavaScript example

Set `scripts/uninstall/uninstaller.json` to
`{"kind":"web","entry":"index.html"}`, then create
`scripts/uninstall/index.html`:

```html
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<title>Uninstall game</title>
<h1 id="title">Uninstall game</h1>
<p id="directory"></p>
<button id="remove" disabled>Uninstall</button>
<button id="close">Close</button>
<p id="status" role="status"></p>
<script>
const bridge = window.chrome.webview;
const remove = document.getElementById('remove');
const status = document.getElementById('status');
bridge.addEventListener('message', ({data}) => {
  if (data.type === 'ready') {
    document.getElementById('title').textContent = 'Uninstall ' + data.name;
    document.getElementById('directory').textContent = data.directory;
    remove.disabled = false;
  }
  if (data.type === 'uninstalling') {
    remove.disabled = true;
    status.textContent = 'Uninstalling…';
  }
  if (data.type === 'complete') status.textContent = 'Uninstallation finished.';
  if (data.type === 'error') {
    remove.disabled = false;
    status.textContent = data.message || 'Uninstall failed (exit ' + data.exitCode + ').';
  }
});
remove.onclick = () => bridge.postMessage({type: 'uninstall'});
document.getElementById('close').onclick = () => bridge.postMessage({type: 'close'});
bridge.postMessage({type: 'ready'});
</script>
</html>
```

The local WebView2 bridge accepts `ready`, `uninstall`, and `close`, plus
the same window controls as setup. It supplies the installed directory as
display data. The `uninstall` message takes no arguments. The host blocks
closing while removal is running. The bridge reports operation states without
percentage progress or cancellation after removal starts.

#### C# example

Set `scripts/uninstall/uninstaller.json` to
`{"kind":"csharp","entry":"UninstallerUi.cs"}`, then create
`scripts/uninstall/UninstallerUi.cs`:

```csharp
using System.Windows.Forms;

public sealed class UninstallerUi : Form
{
    public UninstallerUi(UninstallerContext context)
    {
        Text = "Uninstall " + context.GameName;
        var directory = new Label { Dock = DockStyle.Top, Text = context.InstallDirectory };
        var remove = new Button { Dock = DockStyle.Bottom, Text = "Uninstall" };
        Controls.Add(directory);
        Controls.Add(remove);
        remove.Click += async (_, _) =>
        {
            remove.Enabled = false;
            try
            {
                var code = await context.UninstallAsync();
                remove.Text = code == 0 ? "Uninstallation finished" : "Retry (exit " + code + ")";
                remove.Enabled = code != 0;
            }
            catch (System.Exception error)
            {
                MessageBox.Show(error.Message);
                remove.Enabled = true;
            }
        };
    }
}
```

The entry is one C# source file defining `UninstallerUi(UninstallerContext)`.
Read bundled files through `context.AssetsDirectory`. Use
`context.Uninstalling` and `context.Uninstalled` to reflect the removal state.
`UninstallAsync()` returns the native Inno Setup exit code. Zero indicates the
uninstall command succeeded.

If the build rejects the manifest, check its `kind` and the entry file's
extension and path. If publishing fails, check the .NET SDK and NuGet access.
If the web UI cannot open, install WebView2 Runtime or open the native
`unins*.exe` under the installed game's `uninstall` folder.

## Playable website

Choose **File → Build Project… → Web (HTML5)** and click **Build Project**.
The browser runs the game locally using WebAssembly. Existing projects with either
website mode now use this target. No separate web project or game server is needed.

Open the output path shown by the editor. The `website/` folder and `website.zip`
contain the same game, with `index.html` at the root. Keep the player, WebAssembly
runtime, manifests and `data/` together. Anyone with access can download the
assets and scripts, so remove secrets before publishing.

- **Vercel** — From the folder containing `index.html`, run `npx vercel` with Node.js installed. Select **Other** for the framework and leave the build command empty. Test the preview URL before running `npx vercel --prod`.
- **CrazyGames and other HTML5 portals** — If the uploader accepts ZIP files, submit `website.zip` directly. If it asks for individual files, upload the contents of `website/` with subfolders intact. Use `index.html` as the entry point. Check each portal's file limits and SDK requirements separately. The export does not add a portal SDK.

For other static hosts, serve the folder over HTTP or HTTPS with the MIME type
`application/wasm` for `.wasm` files. Subdirectories work too. If the host returns
a 404, check that `index.html` is directly inside the published directory.

### Add a JavaScript or TypeScript app

In **File → Build Project… → Web (HTML5)**, leave **Web app** on **Static HTML5** for the smallest output. To customize the page or host the game with Node.js, choose a framework, pick **JavaScript** or **TypeScript** under **App language**, and click **Build Project**. The editor remembers these settings.

The optional `web-app/` folder is a self-contained npm project with a copy of the game. Install Node.js 24, open a terminal in the build output folder and run the following commands.

```sh
cd web-app
npm install
npm run dev
```

Open the URL printed in the terminal. The game should fill the page. Click inside the game for focus and sound. Install other libraries with npm in this folder and import them in the app entry point.

| Web app | Entry point | Publish |
| --- | --- | --- |
| Next.js | `pages/index.jsx` or `pages/index.tsx` | Use `web-app/` as the Vercel project root with the Next.js preset, or run `npm run build` and `npm start` on a Node.js host. |
| Node.js (Express) | `server.js` or `server.ts` | Run `npm start` on a Node.js 24 host. Set `PORT` to change the default of 3000. |
| Vite, Vite + React, Vite + Vue | `main.js` or `main.ts` (React also has a Game component) | Run `npm run build` and publish `dist/`. Test with `npm run preview`. |

Next.js and Vite embed the player in an iframe. Express serves the game directly. The app language applies to the surrounding page or server. Gameplay scripts still use the browser runtime described below. Vite and Express TypeScript projects include `npm run typecheck`. Next.js checks types during its build.

Keep your customized app in a separate project. To refresh its game, replace the contents of `public/game/` (Express uses `public/`) with the new `website/` contents. If the game frame is blank, check that the copied folder contains `index.html` directly. The original `website.zip` contains only the static game and excludes app customizations.

### Preview locally

From the build output folder, run the following with Python 3 installed.
| Hosted runtime (default for new build settings) | Lua 5.4, Luau, JavaScript, Python, C, C++, C#, Java, PHP, HTML/CSS | Native runtime on a matching OS/architecture with GPU and required language toolchains |
| Static WebAssembly | Lua 5.4, JavaScript, HTML/CSS | Any static HTTP/HTTPS host |

Existing saved build settings retain static mode until you select hosted mode.

### Hosted runtime: all scripting languages

Choose **Hosted runtime (all scripting languages)** and click **Build Project**.
The generated `website/` folder contains the native runtime, available sibling
runtime libraries and Luau host, a verified game snapshot in `data/`, player files,
launchers, game title and `readme.md`. It requires no browser-runtime resources.
Registered scripts are retained in their original language and use the same
native gameplay adapters as desktop play; no translation is performed.

1. Keep the complete folder together. Run `start-website.cmd` on Windows, or
   `sh start-website.sh` on Linux/macOS. Use a host matching the exported binary.
2. Install the external toolchains used by the game on that host: Luau, Python,
   C/C++ compiler, .NET SDK, JDK including `javac`, and/or PHP. The included Luau
   host is used when present. Lua 5.4 and JavaScript are bundled. Missing
   registered-script toolchains produce a startup error in the host terminal.
3. Open `http://127.0.0.1:8080`. Each connection starts an independent native game
   session and temporary writable game copy; disconnecting removes that copy.
4. For another port pass `--website-address 127.0.0.1:9090` to the launcher.

For remote players, run on a GPU-capable server with a compatible graphics driver.
Use an HTTPS reverse proxy at the origin root; forward WebSocket upgrades for
`/play` and preserve the public Host and Origin headers. The default listener is
loopback. To bind a server interface pass `--website-address 0.0.0.0:8080`.
Static hosting alone cannot run this mode. No player-side language installation
is needed.

Keyboard, mouse buttons and wheel, touch, scene-linked game UI,
and game audio use the native simulation. Click, tap, or press a key on the
canvas to enable sound. The host streams PNG-compressed frames at up to 30 fps
with stereo 48 kHz audio. Bandwidth varies with scene complexity. Network latency
adds input delay. Up to eight connections are accepted; inactive connections time
out after 30 seconds. Saves are connection-local and not persistent. Browser
microphone forwarding and player-side audio-device selection are unavailable;
native device APIs refer to the host. Run only trusted game packages under a
suitable host account, since native scripts have that account's privileges.

If the page fails, inspect both the browser error and host terminal. Restore
missing/corrupted game data, install reported toolchains, and check GPU drivers,
WebSocket forwarding, matching Host/Origin, proxy timeouts and bandwidth. Reload
after a disconnect to start a fresh session. Stop the launcher to stop hosting.

### Static WebAssembly

Choose **Static WebAssembly (Lua 5.4, JavaScript, HTML/CSS)** and click **Build Project**. The editor exports the current game automatically: its scene snapshot, registered scripts, assets, HTML/CSS game UI, browser player and compiled WebAssembly runtime. **Do not create a `web/` folder or prepare a separate website.** No game server is required.

The output's `website/` directory contains `index.html`, `player.js`, `rustic-browser.js`, `rustic-browser.wasm`, the game file manifest, `data/`, and a `readme.md` with local preview and publishing instructions. Publish the complete directory to any static web host, including a subdirectory. For a local preview:

```sh
python -m http.server 8080 --directory website
```

Open `http://localhost:8080`. The game starts automatically with no engine-added menu, Play button, or loading overlay; only startup failures display an error. The browser runs the shared Rustic game simulation, physics, scene loading, renderer, Lua/JavaScript behaviors and audio locally. Keyboard input goes to the focused game canvas. Mouse and touch input are mapped to the displayed game image. Click, tap, or press a key in the game to enable audio; browsers require a player interaction before sound can start. Opening `index.html` directly through `file://` does not work because browsers restrict file fetches.

The player adjusts the resolution to the visible game area and display pixel
density as you resize the window, resize an embedded frame or rotate your phone.
For example, an 800 × 450 game area on a 2× display renders at 1,600 × 900 by
default. The engine scales larger frames proportionally to fit within
7,680 pixels per edge and 33,177,600 pixels total (8K UHD).
When playback stays slow, static games temporarily lower the render resolution
while keeping the same screen coverage. Detail returns gradually as playback
recovers.
The static and hosted players render at the browser game area's aspect ratio.
Resize the browser or the embedded frame to check wide and portrait layouts.
Both players account for display density and temporarily reduce resolution when playback stays slow. Detail returns gradually as playback recovers.
Both players adjust the resolution to the visible game area and display pixel
density as you resize the window, resize an embedded frame or rotate your phone.
For example, an 800 × 450 game area on a 2× display renders at 1,600 × 900 in
static mode. The engine scales larger frames proportionally to limit the longest
edge to 4,096 pixels for static games and 640 pixels for hosted streams.
When playback stays slow, static games temporarily lower the render resolution
while keeping the same screen coverage. Detail returns gradually as playback
recovers. Hosted games send the next input update as soon as a frame is drawn.
If the game still uses the old resolution, rebuild the website with the updated
editor and replace the published files.

The web player forwards mouse buttons and wheel scrolling to `Input.mouseButton(button)` and `Input.mouseWheel()` during `Update`. For a scene-object click, use the primary button or touch and subscribe with `Input.onClick`. Press and release in the game image to register a mouse click. Wheel input is captured over the image, and changing tabs or losing focus releases held buttons. Re-export existing website builds with the updated editor to get this input support.

Use a recent browser with WebAssembly exception handling and WebGL 2. The generated player reports missing/corrupted files, unsupported graphics and runtime initialization failures. Game files are verified before scripts execute. Browser file writes use the runtime's in-memory filesystem and disappear on reload. Native microphone capture and native audio-device selection are unavailable; ordinary game audio uses Web Audio.

**Static script compatibility:** static web and Android exports currently support Lua 5.4, JavaScript and HTML/CSS behaviors. Scripts that need external desktop processes (including Luau, Python, C/C++, C#, Java and PHP) cause an explicit build error. They are not silently omitted or converted. Use supported behaviors for these targets, or build for desktop.

Installed engine distributions bundle `browser-runtime/` beside the editor. Game authors do not need Emscripten to export when those resources are installed. Source developers must build that runtime once with the setup below.

## Android APK and AAB

Select **Android APK (debug)** or **Android App Bundle (release)**. The editor **generates the Android project itself** and packages the same compiled game as local app assets. Do not create an `android/` folder or supply an Android app template. The generated app plays locally in Android System WebView, without a game server or an Internet permission. Touch, mouse and hardware-keyboard input use the shared browser player.

The Android player follows the available screen aspect ratio. Rotate the device
or resize the app window to test portrait and landscape framing.

1. Install JDK 17 or newer and Android SDK **platform 36** plus **build-tools 36.0.0**. Accept SDK licenses with `sdkmanager --licenses`. `JAVA_HOME` can point to the JDK, or `java` can be on PATH. Set `ANDROID_HOME`/`ANDROID_SDK_ROOT` if the SDK is not in the standard Android Studio SDK directory.
2. Enter your own **Android package ID**, for example `com.mystudio.mygame`, a positive **version code**, and a numeric **version name** such as `1.0.0`. Increase the version code for each store update.
3. Build. The bundled Gradle 8.13 wrapper downloads its checksum-verified distribution and Android build dependencies on first use, so that first build requires network access unless those tools are already cached. No user Gradle template, Gradle installation or Android NDK is required.
4. Completed `.apk` or `.aab` files appear under `artifacts/`. The generated temporary Android project is removed after success. APK uses `assembleDebug` and Android's debug signing key. AAB uses `bundleRelease`.

For signed release bundles, set these environment variables before launching the editor:

```text
RUSTIC_ANDROID_KEYSTORE=<absolute path to your keystore>
RUSTIC_ANDROID_STORE_PASSWORD=<store password>
RUSTIC_ANDROID_KEY_ALIAS=<key alias>
RUSTIC_ANDROID_KEY_PASSWORD=<key password>
```

The generated build reads signing credentials from the environment rather than writing them into the project. Keep the keystore outside game assets. Without release signing configuration, an AAB can be produced unsigned; store publication still requires the appropriate signing and testing steps.

Install an APK with `adb install <output>/artifacts/app-0.apk`. An AAB is a publishing artifact, not directly installable with adb. The app requires Android 8.0/API 26 or newer and an updated Android System WebView supporting WebGL 2 and WebAssembly exception handling. The same script/API compatibility limits as static website builds apply.

## Troubleshooting

- **Build is disabled:** check the Required messages. Read-only editors cannot build; close the other writable editor and reopen the project. Windows packaging requires a Windows host and its bundled runtime. Inno Setup is configured automatically only when creating setup; a missing default compiler does not disable the build.
- **Inno Setup configuration failed:** check the displayed error, internet access to GitHub releases, and permission to install in your local Programs folder and update your user PATH, then retry **Build Project**. A failed signature check stops installation. You can also install Inno Setup 6 manually and enter its existing absolute `ISCC.exe` path. Invalid custom paths are reported in **Required**; reset the field to `ISCC.exe` for automatic setup. If compilation fails, the build dialog shows the compiler path, exit status and output. Use the output to check your app version or installer images.
- **Static website fails to load:** serve the complete generated `website/` directory over HTTP/HTTPS rather than opening `index.html` directly. Check the displayed error, browser console, and WebGL 2/WebAssembly support.
- **Browser runtime missing (static website/Android):** install an engine distribution with `browser-runtime/` or build the resources from source as described above.
- **Website has no sound:** click, tap, or press a key in the game to enable browser audio.
- **Resource path rejected:** use a path inside the project without `..` or absolute components. Remove symbolic links from website/Android build inputs. Choose a source folder outside the builds directory; outputs cannot be nested in their input.
- **Gradle fails:** the dialog includes its exit status and output. Check JDK/SDK compatibility, wrapper resources, required platform packages, SDK licenses, network access for Gradle dependencies, and release signing configuration.
- **Game fails to launch:** distribute the whole `game/` folder or run setup; do not move only the executable. Restore modified/missing data files, check game logs, graphics drivers, and external language toolchains.
