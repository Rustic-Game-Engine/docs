# Playtesting and publishing

## Local playtesting

Use **Play** for the embedded game viewport. **Pause/Resume** controls simulation, **Frame Advance** advances one fixed step, and **Stop** ends the runtime session. **New Window** and **Standalone** start distinct native runtime shells. Use embedded Play for the [held-key exercise](/docs/tutorials/first-game). Check input again in the packaged game.

Play copies project content into an immutable snapshot and runs a separate runtime world. Script files must be present and registered before the snapshot/reload can use them. Stopping does not automatically save simulation results; review/apply is explicit and undoable. Choose **Discard** to return to authored positions. Save scripts in your code editor and scenes with **File > Save scene**.

## Debugging

Read Console output, click source diagnostics to open the external editor, and pause/frame-advance to isolate fixed-tick behavior. A failing callback disables its instance; a validation failure during hot reload retains the last good version. Restart Play after saving a fix for a clean run. Use [Troubleshooting](/docs/troubleshooting) and [script execution](/docs/guides/scripting) before relying on an assumed update order or input event.

## Standalone games and supported export platforms

Choose [Build Project](/docs/guides/editor/build-project) for Windows, web or Android. Check [target requirements](/docs/reference/compatibility#game-builds-by-platform) before picking a scripting language. Test a fresh copy of the output outside the editor.

## Share a project for development

For collaboration, share the project source with another developer who has a compatible Rustic build. Include `project.engine`, authored scenes, scripts, source assets and their identity sidecars; exclude machine-specific caches, logs, credentials and build outputs. State the engine release/revision, script languages and optional tools. Test reopening the copied project before sharing it. Follow repository and asset licenses; do not assume a source project is a standalone playable package.

[Building and packaging the engine](/docs/open-source/engine/building-packaging) remains a contributor workflow. For sample component scripts, see [Examples](/docs/open-source/examples).
