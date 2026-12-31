# Update Rustic on Windows

Check update eligibility, restart safely and recover a queued update.

## Automatic Windows updates

Windows builds that include the automatic updater check GitHub Releases when
Project Manager or the editor starts, then every seven minutes while Rustic is open,
including while a downloaded update is waiting for the apps to close. A newer release
replaces the waiting update after verification. Older installations need one
manual upgrade to an installer containing this feature.
There is no account or Rust toolchain setup step.

On launch, a small **Checking for updates…** window appears before Project
Manager or the editor opens. It closes after at most four seconds, even offline.
Slow checks and downloads continue in the background. If another Rustic window
already has the updater running, both windows share that worker.

Newer Windows x64 releases, including the project's pre-alpha releases, download
in the background. The updater verifies the installer's size and SHA-256 against
GitHub before running Setup. If Rustic is open, the focused window asks once
whether to install that release. Background or minimized windows leave the popup
for the next focused Rustic window and still show the **Update** button. Choose
**Not now** or close the prompt to dismiss it; this is remembered across app
restarts. A small **Update** button stays in the top-right
title bar, immediately left of the minimize/maximize/close controls, in both
Project Manager and the editor. A newer release can show a new prompt.

Choose **Install update** in the prompt or click **Update** later. Editors with
unsaved scenes ask to save before closing; failed saves leave the editor open.
Active Play sessions stop for runtime-change review. After installation succeeds,
Project Manager and each editor closed for the update reopen using the new version,
with each editor restoring its original project. Paths with spaces and Unicode
are supported. Reopened applications run as the original user.

You can cancel closing and keep working. Close standalone games/workers separately;
installation waits for all Rustic processes from that installation. Once desktop
windows, games and workers close, the updater stops that installation's agent
backends, including those kept alive by external MCP clients. It checks once a
second during Setup and stops backends that clients restart, including while
optional language tools install. Backends from other installations stay running.
Reconnect the Rustic MCP server in your agent client after installation. An automatic
update request does not close windows you open afterward. If another process still
blocks a requested update after two minutes, the updater cancels the close request
and restores closed windows with the currently installed version and original
projects. **Update** stays available, and installation can run after a later normal
exit. A process whose installation path cannot be read also blocks Setup safely.
An automatic
update after a normal app exit does not reopen it, and failed installations do not
replay sessions. The updater never force-closes editors or reboots Windows.
Setup retains the installation
directory, installation scope, selected languages and shortcut/PATH settings;
an all-users installation can still show Windows' elevation prompt.

This applies to installed Windows builds whose exact build commit has a published
release. Source builds, unpublished workflow artifacts, Linux and macOS do not
install updates automatically. Releases missing a single x64 installer or GitHub's
SHA-256 metadata are skipped. A build whose release has not been published yet
waits to avoid downgrading; the installer filename's package version is not used
to compare releases.

For download, checksum, API rate-limit or Setup failures, inspect
`%LOCALAPPDATA%\Rustic Game Engine\updates\<installation-key>\update.log` and
`update-setup.log` in the same folder. Failed checks retry every seven minutes while
Rustic is open or on a later launch. While waiting, `update.log` lists remaining Rustic
process names and IDs once a minute. Retries reuse downloaded installers after
rechecking their size and checksum. If an update is waiting, close all Rustic processes;
you can also install the release manually from its GitHub page.
If no popup appears, focus Project Manager or the editor and wait a second. If the
notification was already claimed (including by a background window in an older
build), use **Update**; restarting does not reset that release's reminder.

If an older build immediately closes newly opened editors while an update waits,
close Project Manager, preview the queued requests in PowerShell:

```powershell
Get-ChildItem "$env:LOCALAPPDATA\Rustic Game Engine\updates" -Filter install-request.txt -Recurse -File
```

Check the displayed paths. Delete only the stale `install-request.txt` for the affected update, then reopen Rustic. This only clears the queued close request. It does not remove projects, update
settings or downloaded installers. Install a corrected release to prevent repeats.

[Back to Requirements and installation](/docs/getting-started/installation)
