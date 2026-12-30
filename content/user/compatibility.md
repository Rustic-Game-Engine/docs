# Feature status and scripting compatibility

The [engine source at 3dc66c67](https://github.com/Rustic-Game-Engine/engine/tree/3dc66c67d00f71eed325cfc47a1d6f4e221605ae/Engine) is the basis for the export, rendering, input and lookup notes below (revision dated 29 December 2026). The other entries retain the October 2026 baseline at `017db99b`. Check the [release assets](https://github.com/Rustic-Game-Engine/engine/releases/tag/v5.9-Pre-Alpha) for your build. A source check does not certify a particular installer or device. Docs v0.1, engine releases and Script API versions are independent.

## Game builds by platform

Choose **File → Build Project…**. If a target is missing, check your editor revision and bundled runtimes before changing the project.

| Target | Source status | Requirements and limits |
| --- | --- | --- |
| [Windows](/docs/building/windows) | Implemented | Windows host and matching runtime. Portable folder or setup with Inno Setup. Test the whole folder on a clean machine. |
| [Web](/docs/building/web) | Build-dependent | Static WebAssembly needs the browser runtime. Use Lua 5.4, JavaScript or HTML/CSS. Serve the files over HTTP. |
| [Android](/docs/building/android) | Build-dependent | Uses the web runtime in System WebView. Requires JDK 17+, SDK 36 and build-tools 36.0.0. APK is for debugging. A release AAB needs signing credentials. |

The editor checks prerequisites in `apps/editor/src/project_build.rs`. Packaging and device execution remain unverified here. **Standalone** runs a test session. Use the [build guide](/docs/guides/editor/build-project) to create files for players.

## Status vocabulary

| Status | Meaning |
| --- | --- |
| Implemented | Code paths exist in the inspected source; restrictions still apply. |
| Experimental | An implemented development workflow has limited qualification or a pre-alpha release label. |
| Planned | A roadmap/design describes a future direction; no working workflow is claimed. |
| Not Yet Implemented | Required code/workflow is absent in the inspected implementation. |
| Unsupported | The current adapter/platform explicitly lacks the capability. |

## Engine systems

| Feature | Status | Boundaries and reference |
| --- | --- | --- |
| Native rendering and editor viewport | Implemented | RHI/wgpu, primitives, models, cameras and lighting. For shadows, enable **Cast Shadows** on the [light](/docs/guides/cameras-and-lights/light) and check the [material](/docs/guides/editor/surface-textures#reflection-and-shadows). [rendering](/docs/open-source/engine/rendering-system). |
| Primitive physics | Implemented | Oriented primitive boxes, API 1.1 queries/forces and [mechanical objects](/docs/guides/physics/mechanics). Use primitive proxies for meshes; [physics](/docs/guides/physics). |
| Animation | Implemented | Imported clips, property tracks, blending and procedural API; no claim of a full visual animation editor; [Animation](/docs/api/animation). |
| Tweening and easing | Implemented | Shared scheduler and 31 curves; [Tween](/docs/api/tween), [Ease](/docs/api/ease). |
| Paths and movement | Implemented | API actions and path builders; [Path](/docs/api/path), [Movement](/docs/api/movement). |
| Audio playback and capture | Implemented | Windows native devices; non-Windows headless mixer. Capture/loading differences below; [Audio](/docs/api/audio). |
| Scripting | Implemented | Ten script types, isolated execution and per-binding differences. Luau creation-menu omission is documented in [Scripting](/docs/guides/scripting). |
| Keyboard input | Mode-dependent | Focus embedded Play for held WASD, arrows and Shift. Packaged desktop games also receive physical key events. [Compare input modes](/docs/scripting/lua/input). |
| Cameras | Implemented | Active scene camera and action helpers; [Cameras and lights](/docs/guides/cameras-and-lights). |
| HTML/CSS game UI | Partial | Scene-linked HTML draws basic text and controls. Attach CSS separately for supported colors. JavaScript runs in a sandbox without a browser DOM. [UI setup](/docs/scripting/web) |
| Networking / hosting SDK | Not Yet Implemented | Public hosting-sdk has no implementation. Audio hot mic has no automatic network transport. Runtime/editor IPC is not multiplayer networking. |
| Standalone Play | Implemented | A supervised runtime shell for testing; [Playtesting](/docs/building/publishing). |
| Game export | Implemented | See [targets and prerequisites](#game-builds-by-platform). |
| Editor primitives and transforms | Implemented | Hierarchy, Inspector, assets and Play controls. Mesh Boolean/negation/separation tools are Not Yet Implemented in the inspected editor. |
| Windows releases | Experimental | Published x64 pre-alpha installers. Linux has source/CI coverage; macOS release qualification is not established. |
| Public examples repository | Script samples | [Run the Lua or Python entity example](/docs/open-source/examples) in your own scene. |

## Language and API matrix

“Core” means lifecycle, translation, properties, attributes, scene lookup and basic instance commands, not every convenience method. API 1.1 includes shared actions, physics queries, events and audio playback; method spellings and return values differ. Use each language guide for imports and registration.

| Script type | Runtime/tool requirement | Core / shared API 1.1 | Capture and reusable audio |
| --- | --- | --- | --- |
| Lua 5.4 (.lua) | Bundled embedded Lua | Implemented; immediate core host writes, new instance ID returned | Recording, hot mic and reusable loading implemented |
| Luau (.luau) | Engine-provided external host | Implemented; SDK command/query boundary | Recording, hot mic and reusable loading implemented |
| JavaScript (.js) | Bundled QuickJS | Implemented; deferred core writes, synchronous queries | Recording, hot mic and reusable loading implemented |
| Python (.py) | Python toolchain | Implemented via SDK | Recording, hot mic and reusable loading implemented |
| C (.c) | C17 compiler | Implemented via SDK; explicit callback/storage conventions | Recording, hot mic and reusable loading implemented |
| C++ (.cpp) | C++ toolchain | Implemented via typed SDK | Recording, hot mic and reusable loading implemented |
| C# (.cs) | .NET SDK | Implemented via SDK | Recording, hot mic and reusable loading implemented |
| Java (.java) | java and javac | Implemented via SDK | Recording, hot mic and reusable loading implemented |
| PHP (.php in ui/) | PHP CLI | Implemented via SDK | Recording, hot mic and reusable loading implemented |
| HTML/inline JS (.html in ui/) | QuickJS extraction, no browser | Implemented JavaScript behavior surface; CSS-only is a no-op | Recording, hot mic and reusable loading implemented |

### Method-specific differences

- `Game.scene.Find(path)` resolves one object. `Game.scene.List()` returns entity IDs, including in JavaScript and HTML. See [scene lookup](/docs/api/scene) for native spellings.
- Every gameplay binding exposes live rustic.find_entity and object attribute reads. Use rustic.get_object_attribute(source, name), or the path proxy getter. Native spellings differ.
- Clock.state is available in every gameplay language; native return types follow their SDK.
- Audio device enumeration/selection exists in all ten script types but native devices require Windows. Non-Windows enumeration returns empty lists; device selection raises an error. Microphone capture requires Windows permissions and uses the system default input, independently of selected input-device metadata.
- Game-output recording in every gameplay language can run headlessly; microphone recording and hot mic require Windows. Recording captures audio, not video. Read and unload capture handles before owner cleanup; see [Audio recording](/docs/api/audio/start-recording).
- Enable CanTouch on both primitives for [collision subscriptions](/docs/api/physics-actions/contacts). Enter, stay and exit events dispatch during Update after fixed-step resolution.

## Platform compatibility

A scripting adapter being present does not establish all language tools or native devices on every OS. Bundled engines and optional interpreters/compilers must be available in the installed build and discoverable. Use embedded Play for the controller tutorial. The native runtime receives window events in New Window and Standalone. Source checks cover the event path in `native_windows.rs`, `runtime_server.rs` and `scene_lifecycle.rs`. Device behavior still needs a local test. Source builds/CI are distinct from graphical manual testing and release certification. See [Installation](/docs/getting-started/installation) for platform evidence and [Execution behavior](/docs/guides/scripting#when-mutations-take-effect) for command timing.
