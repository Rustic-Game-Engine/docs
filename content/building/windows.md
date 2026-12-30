# Package a Windows game

Choose a portable game folder or build a Windows installer.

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

[Back to Build and distribute a project](/docs/guides/editor/build-project)
