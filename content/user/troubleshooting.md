# Troubleshooting

## Installation and first launch

Use [Installation](/docs/getting-started/installation) for actual release assets and platform availability. Check Project Manager **Diagnostics** for editor launch errors and **Settings** for optional language tools. Installed-editor users do not need `cargo xtask doctor`; source contributors can use [source troubleshooting](/docs/open-source/engine/troubleshooting).

## Script errors

| Symptom | Check |
| --- | --- |
| Start never runs | Correct language/extension, registered asset, enabled attachment and correct scope. Lua uses `Start`, not `OnStart`. |
| Teardown never runs | Lua/JS/Luau use `OnStop`; `Stop` is not a lifecycle callback. External SDKs register `on_stop`. |
| Latest edit appears ignored | Save source in the external editor. A failed reload preserves the old good instance; inspect Console and restart Play. |
| Toolchain unavailable | Install the interpreter/compiler for that language, restart Rustic after PATH changes, check Project Manager Settings. |
| Object path fails | Use unique sibling names and the correct hierarchy in the editor. `Game.scene.List()` returns IDs. Check that the object exists in the Play snapshot. |
| Getter ignores a write | Check [runtime mutation timing](/docs/guides/scripting#when-mutations-take-effect). JavaScript and external SDK simple getters use callback snapshots. |
| Collision callback is silent | Enable **Can touch** on both primitives and [subscribe to contacts](/docs/api/physics-actions/contacts). Check the next Update after contact. |

Inspect the first source error rather than flooding Console with per-frame logging. External sessions have callback deadlines and source/response bounds; unbounded loops can disable an instance. [Language guides](/docs/guides/scripting#language-specific-guides) show valid syntax and complete registration.

## Input, cameras and physics

### Black screen or blank viewport

Stop Play. Select the camera in the scene hierarchy, enable **Active** and check priority if several cameras are active. Frame the Player in the editor and choose **Align to editor view** on the camera. Start Play again. If the editor itself is blank, check Project Manager **Diagnostics** for graphics errors before changing the scene.

### Character not moving or keyboard input not working

1. Start [the movement example](/docs/tutorials/first-game). If the startup message is missing, check [script errors](#script-errors).
2. Resume if paused. Click inside embedded Play and hold **D**. The cube should move while the key is down.
3. If it stays still, check that the controller belongs to Player and reads `rustic.key("KeyD").held` in `FixedUpdate`. Embedded Play supplies held WASD, arrows and Shift. See [input modes](/docs/scripting/lua/input) before testing other keys.

### Objects fall through the floor

For falling-through errors, anchor the floor and enable **Can collide** on both primitive bodies. Imported meshes require primitive proxies; consult [physics limits](/docs/guides/physics#current-limits).

## Files, saving and reopening

Read-only projects may have another active editor holding the lock or a future unsupported scene schema. Close the editor that owns the project, then reopen the read-only instance to edit. Normal editor closure releases the writer lock immediately, even if a subprocess is starting. The persistent `temp/editor.writer.lock` file alone does not mean an editor is still running; do not delete it to bypass an active lock. Save via **File > Save scene**, keep source assets/sidecars together, and save script files separately. Stop Play and discard runtime changes unless you intend to apply them. Inspect the actual permission/recovery diagnostic before altering files; [Scene System](/docs/open-source/engine/scene-system) describes backups and schema migration.

## Audio and platform differences

Native playback/devices and microphone input require Windows in this implementation. Game-output recording works headlessly in every gameplay language; hot mic does not. Denied microphone access, absent devices, stale device IDs and unsupported formats can raise script errors. The selected input device does not redirect capture from the system default. See [Audio](/docs/api/audio) and [Compatibility](/docs/reference/compatibility).

## Reporting a problem

Include the engine release/revision, OS, script language/tool version, smallest reproducible project steps, first Console diagnostic and expected behavior. Avoid reporting Docs v0.1 as the engine release. Review [Versions and changes](/docs/reference/versions) and known limitations before assuming an unimplemented feature is a regression.
