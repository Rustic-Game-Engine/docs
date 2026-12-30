# Editor plugins and the add-on API

Editor plugins add commands to the native editor's **Plugins** menu. They start
disabled every session and do not run in exported games.

## Install from a public Git repository

1. Install Git on your PATH, restart the editor and open a writable project.
2. Open **Plugins**. Paste the public HTTPS clone URL, for example
   `https://github.com/OWNER/REPO.git` with the actual owner and repository.
   Choose **Install from Git**. Git must be able to clone the URL anonymously
   without a redirect. SSH, local paths and credential-bearing URLs are unsupported.
3. Check **Plugins** or the console for the result. Rustic fetches the default
   branch tip in the background and installs its root `plugin.json` and one source
   file in `plugins/git-ID/` under the configured plugin directory. Review those
   files and the URL and commit in `ORIGIN.txt`. The editor skips other repository
   files, submodules and installation scripts.
4. Only enable trusted code. Open the plugin submenu, check the language and scene
   access, then click **Enable**. Reopen that submenu to run a command.

**Trust boundary.** Python, C, C++, C#, Java and PHP plugins compile or run as
local programs with your account's privileges, including file and network access.
Scene permissions restrict the editor API only. Installation does not compile or
execute the plugin. Enabling it can run a compiler or invoke an activation hook.

The installed snapshot works offline. To update, disable the plugin, move its
folder outside the plugins directory, choose **Disable all and rescan**, then
install from the URL again. Existing installations are never overwritten. For a
clone error check Git availability, the exact HTTPS clone URL, anonymous access
and your network. Clones time out after 90 seconds.

## Try Selection Tools

1. Open a writable project with no plugins. Choose **Plugins → Create Selection Tools example**.
2. Inspect the files in the directory shown in **Plugins**. Open the Selection Tools submenu, review its access and click **Enable**.
3. Select a cube in the scene hierarchy. Choose **Plugins → Selection Tools (example.selection-tools) → Lift selection**.
4. Check that local Y increased by one. Use **Edit → Undo** and **Redo** to reverse and repeat the change. Save the scene to keep it.

## Write a Lua plugin

Register editor commands and check the Lua API or external language requirements. See [Write an editor plugin](/docs/guides/editor/plugins/authoring).

## Lua API 1.0.0

See [Write an editor plugin](/docs/guides/editor/plugins/authoring).

## Plugins in other editor languages

See [Write an editor plugin](/docs/guides/editor/plugins/authoring).

## Limits and troubleshooting

- If a tool is missing, check the Plugins menu for manifest errors, duplicate IDs and file locations. Use regular files up to 16 KiB for the manifest and 256 KiB for source.
- The editor accepts up to 64 commands per plugin with nonblank labels up to 80 bytes. Keep console messages within 4096 bytes.
- Lua 5.4 provides math, table, string, UTF-8 and a limited base library. File and OS access, module loading, protected calls and debug tools are unavailable.
- Each Lua 5.4 plugin has a 16 MiB Lua memory limit. The editor checks a 100 ms budget every 5000 Lua instructions. Long native library calls can still block the editor. Keep callbacks small.
