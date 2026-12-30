# Diagnose installation failures

Use the setup log and Project Manager diagnostics to isolate launch and toolchain failures.

## Installation and startup problems

- **Rustic fails only when launched from Setup's Finish screen:** close Setup and open **Rustic Game Engine** from Start. If that works, use a build containing the console-free setup helper and GUI project manager. This avoids console-host initialization during installer launches; a working Start shortcut does not establish that PowerShell or WinGet needs repair.
- **Optional tool install failed:** Setup uses one PowerShell process for all selected languages and skips already-installed tools. The setup helper and manager launch background commands without allocating a console. A host initialization failure stops the batch and reports one optional-toolchain error; the engine remains installed. Retry later from **Language Toolchain Manager**. If that also fails outside Setup, diagnose the failing PowerShell or Microsoft App Installer installation. Setup does not require Windows Terminal. When you select C#, Setup verifies that the .NET host can see SDK 10 or newer. Rustic automatically checks the standard Windows .NET installation folders.
- **Error `142` or `0xc0000142` during Setup:** retain the complete message; these are distinct codes. The failure dialog shows the launch error or exit code and the Setup log path. Setup automatically creates `Setup Log ...txt` in `%TEMP%`; run the installer with `/LOG="C:\path\setup.log"` to choose a location. The original user's `%LOCALAPPDATA%\Rustic Game Engine\logs\setup-launch.log` captures helper errors and child output/exit codes. If PowerShell started, its transcript is in the same folder as `toolchain-install.log`. The Setup log records failures to start the helper when these logs are absent. Start with bundled Lua while diagnosing optional tools. See [external toolchain setup](/docs/guides/gameplay-programming/external-process-languages/toolchains) for details.
- **Tool installed but not discovered:** restart Rustic after changing PATH. Use Project Manager **Settings** and the editor Console to inspect language availability.
- **Access denied:** choose a writable project directory. Avoid a protected installation location; check the actual OS permission error.
- **Editor does not launch or the viewport stays blank:** inspect Project Manager **Diagnostics**, then editor Console output. Check graphics-driver/backend errors and [Troubleshooting](/docs/troubleshooting).
- **Luau host missing:** reinstall a complete build or ask the distributor for the matching host. A standalone editor executable is not the full installed application.

[Back to Requirements and installation](/docs/getting-started/installation)
