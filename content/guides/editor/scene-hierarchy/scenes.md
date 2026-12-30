# Manage project scenes

Change scenes, rename files and choose the scene that opens first.

## Change scenes

1. Keep your scene files in the project's scenes folder: `scene/` for new projects, or the configured `scenes/` folder in older projects. Both `.scene` and legacy `.rscene` files are supported, including files in subfolders. To try a second scene, save the current scene, then copy `scene/main.scene` to `scene/night.scene` using your file manager.
2. In **Scene Explorer**, click the **settings gear** at the top right, open **Change scene**, and select a scene. The list shows paths relative to the scenes folder and highlights the current scene. New files appear after the background project scan, normally within a few seconds.
3. The editor saves pending changes to the scene you are leaving, even when autosave is off. It then replaces the hierarchy and viewport with the selected scene's objects, cameras, lights, script attachments and environment. Selection and undo history start fresh. Check Console for `Loaded scene`.
4. Select **Environment** in **Scene Explorer**, edit its settings in **Properties**, and save. Switch back and forth to verify that each scene retains its own sky, ambient light, sun and haze settings. Play, Play Solo and Run use the scene currently selected in the editor.

Stop play and resolve **Review runtime changes** before switching; **Change scene** is disabled until then. Read-only projects can switch scenes for inspection, but cannot save edits. If loading the target or saving local edits fails, the current scene stays open with its edits intact; inspect Console for `Could not change scene` and fix the reported path, scene data or write-permission issue. Scene files outside the configured scenes folder are not listed. Reopening the project loads its saved start scene. Projects without an explicit choice keep using `main.scene` (or legacy `main.rscene`).

## Rename a scene or set the start scene

1. Open **Project → settings gear → Change scene**, then right-click a scene's filename (or two-finger click on a trackpad). This opens a second menu with **Rename** and **Set as start scene**. Right-clicking does not load the scene.
2. Choose **Rename**, enter a new filename, then click **Rename** or press **Enter**. You may omit the extension; the original `.scene` or `.rscene` extension is retained. **Cancel** or **Escape** leaves it unchanged. Names cannot contain directory separators or overwrite another scene or its recovery/metadata files. Errors stay visible in the dialog so you can correct the name.
3. Renaming the active scene saves pending edits first and keeps its selection and undo history. Later saves use the new filename. Recovery backups and asset metadata move with the file. Renaming a different scene leaves your current edits untouched. If the renamed scene was the start scene, its saved reference follows the rename automatically, including the default main scene.
4. Choose **Set as start scene** to save that scene as the project default. The list marks it **Start**. This choice does not switch the scene you are editing; close and reopen the project to verify that its objects and environment load first. Play, Play Solo and Run continue to use the currently edited scene.

Both actions require writable access and are unavailable during play or runtime-change review. The start choice is stored in `project.engine` as `start_scene: Some("night.scene")`, relative to the configured scenes folder. If a start scene is removed outside the editor, restore it at that path or correct the field in `project.engine`; removing the optional `start_scene` field restores the main-scene default. The editor reports a missing explicit start scene instead of silently creating an empty replacement. File renames are filesystem operations and are not reverted by scene Undo.

[Back to Scene hierarchy](/docs/guides/editor/scene-hierarchy)
