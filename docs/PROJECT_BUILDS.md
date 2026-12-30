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

Rebuild your game with the updated editor and runtime. Desktop, static web,
and Android builds use the available physical pixels automatically.
No script or resolution setting is required. The engine fits each frame within 7,680 pixels per edge and 33,177,600 pixels total (8K UHD). Larger views scale proportionally.
For example, a 7,680 × 4,320 display can render at full resolution when the
game fills the screen. Rotate or resize the game and click an object near
the edge to check that its shape and picking stay aligned. If a desktop game
still shows bars, check startup scripts for an explicit `aspectRatio` and
clear it with `game.window.configure({aspectRatio=false})` in Lua.

8K requires sufficient GPU texture capacity and memory. A single uncompressed
8K color frame uses about 127 MiB.
Reduce the window size if rendering stalls.

## Windows game, installer and uninstaller

Choose a portable game folder or build a Windows installer. See [Package a Windows game](/docs/building/windows).

## Playable website

Package the browser runtime and game files for a web server. See [Export a playable website](/docs/building/web).

## Android APK and AAB

Generate a debug APK or a signed release bundle and check the WebView runtime. See [Build for Android](/docs/building/android).

## Troubleshooting

- **Build is disabled:** check the Required messages. Read-only editors cannot build; close the other writable editor and reopen the project. Windows packaging requires a Windows host and its bundled runtime. Inno Setup is configured automatically only when creating setup; a missing default compiler does not disable the build.
- **Inno Setup configuration failed:** check the displayed error, internet access to GitHub releases, and permission to install in your local Programs folder and update your user PATH, then retry **Build Project**. A failed signature check stops installation. You can also install Inno Setup 6 manually and enter its existing absolute `ISCC.exe` path. Invalid custom paths are reported in **Required**; reset the field to `ISCC.exe` for automatic setup. If compilation fails, the build dialog shows the compiler path, exit status and output. Use the output to check your app version or installer images.
- **Static website fails to load:** serve the complete generated `website/` directory over HTTP/HTTPS rather than opening `index.html` directly. Check the displayed error, browser console, and WebGL 2/WebAssembly support.
- **Browser runtime missing (static website/Android):** install an engine distribution with `browser-runtime/` or build the resources from source as described in the [web build guide](/docs/building/web).
- **Website has no sound:** click, tap, or press a key in the game to enable browser audio.
- **Resource path rejected:** use a path inside the project without `..` or absolute components. Remove symbolic links from website/Android build inputs. Choose a source folder outside the builds directory; outputs cannot be nested in their input.
- **Gradle fails:** the dialog includes its exit status and output. Check JDK/SDK compatibility, wrapper resources, required platform packages, SDK licenses, network access for Gradle dependencies, and release signing configuration.
- **Game fails to launch:** distribute the whole `game/` folder or run setup; do not move only the executable. Restore modified/missing data files, check game logs, graphics drivers, and external language toolchains.
