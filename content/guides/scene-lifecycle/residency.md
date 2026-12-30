# Scene loading and memory

Compare automatic and explicit loading before deciding when to unload a scene.

## Calls and results

| Call | Result |
| --- | --- |
| `game.scene.load(path)` | Read a saved relative scene file, build its world, and return its document name. Does not activate it or run its startup callbacks. |
| `game.scene.switchTo(scene)` | Select a document name or relative scene file path. If needed, load it automatically. Automatically loaded scenes unload on switching away; scene/object startup callbacks run on first activation. |
| `game.scene.unload(scene)` | Remove that document name from the loaded set; discard its unsaved runtime state and release its world and scene-owned runtime resources. |
| `game.scene.isLoaded(scene)` | Return whether the document name is loaded. |
| `game.scene.getLoaded()` | Return loaded document names in deterministic name order. |
| `game.scene.getActive()` | Return the selected document name, or nil/null/None when no scene is selected. |

`load` returns a string in every language. Lua/Luau/JS/Python/C#/Java/PHP return
native lists from `getLoaded`; C returns `RusticList` (`count`, `items`), and
C++ returns a `RusticValue` array. C++ `getActive` returns a nullable `RusticValue`;
check `is_null()` before `string()`. C query strings and lists last until the end
of the callback; copy strings if keeping them across callbacks.

## Lifetime and transitions

Loading allocates only that scene's live world. Switching preserves explicitly
loaded worlds, edits and script state. Explicitly loaded scenes pause while undisplayed; switching back resumes them without rerunning Start. Unloading releases a scene
instead of caching it. Reloading reads the saved file and starts fresh.

Calls update the loaded set and selected name synchronously, so loading and then
switching in one callback works. Scene runtime activation, teardown callbacks and
final memory release happen at the runtime boundary after the current callback
batch. Code already running can finish; return after requesting a transition if
it should do no more work on the old scene. A scene selected from a newly started
scene's Start callback is activated at the following boundary.

Unloading the active scene clears selection without choosing a fallback.
Global scripts continue, but the view is empty until a loaded scene is selected.
Scene/object OnDestroy and OnStop run on unload. Global scripts end only when
Play ends or they are disabled. The engine owns shared renderer/asset caches;
those are separate from the scene world and its scene-owned runtime state.

Object-path lookup and rendering use the active scene. Apply Runtime Changes
still compares the originally opened scene if it remains loaded; it does not save
other scenes. Explicitly save authored changes before Play; runtime unload
never writes to scene files.

## Rust host API

Rust hosts can also use `engine_world::SceneManager` with `load`, `load_file`,
`switch`, `unload`, `is_loaded`, `loaded_ids`, and active/world borrowing methods.
That lower-level manager owns ECS worlds only; the scripting runtime above also
coordinates callbacks, physics and audio lifetime.

[Back to Load, unload and switch scenes](/docs/guides/scene-lifecycle)
