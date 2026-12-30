# Export a playable website

Package the browser runtime and game files for a web server.

## Playable website

Choose **File → Build Project… → Web (HTML5)** and click **Build Project**.
The browser runs the game locally using WebAssembly. Existing projects with either
website mode now use this target. Use Lua 5.4, JavaScript or HTML/CSS. A script requiring an external process stops the build. No separate web project or game server is needed.

Open the output path shown by the editor. The `website/` folder and `website.zip`
contain the same game, with `index.html` at the root. Keep the player, WebAssembly
runtime, manifests and `data/` together. Anyone with access can download the
assets and scripts, so remove secrets before publishing.

- **Vercel** — From the folder containing `index.html`, run `npx vercel` with Node.js installed. Select **Other** for the framework and leave the build command empty. Test the preview URL before running `npx vercel --prod`.
- **CrazyGames and other HTML5 portals** — If the uploader accepts ZIP files, submit `website.zip` directly. If it asks for individual files, upload the contents of `website/` with subfolders intact. Use `index.html` as the entry point. Check each portal's file limits and SDK requirements separately. The export does not add a portal SDK.

For other static hosts, serve the folder over HTTP or HTTPS with the MIME type
`application/wasm` for `.wasm` files. Subdirectories work too. If the host returns
a 404, check that `index.html` is directly inside the published directory.

### Add a JavaScript or TypeScript app

In **File → Build Project… → Web (HTML5)**, leave **Web app** on **Static HTML5** for the smallest output. To customize the page or host the game with Node.js, choose a framework, pick **JavaScript** or **TypeScript** under **App language**, and click **Build Project**. The editor remembers these settings.

The optional `web-app/` folder is a self-contained npm project with a copy of the game. Install Node.js 24, open a terminal in the build output folder and run the following commands.

```sh
cd web-app
npm install
npm run dev
```

Open the URL printed in the terminal. The game should fill the page. Click inside the game for focus and sound. Install other libraries with npm in this folder and import them in the app entry point.

| Web app | Entry point | Publish |
| --- | --- | --- |
| Next.js | `pages/index.jsx` or `pages/index.tsx` | Use `web-app/` as the Vercel project root with the Next.js preset, or run `npm run build` and `npm start` on a Node.js host. |
| Node.js (Express) | `server.js` or `server.ts` | Run `npm start` on a Node.js 24 host. Set `PORT` to change the default of 3000. |
| Vite, Vite + React, Vite + Vue | `main.js` or `main.ts` (React also has a Game component) | Run `npm run build` and publish `dist/`. Test with `npm run preview`. |

Next.js and Vite embed the player in an iframe. Express serves the game directly. The app language applies to the surrounding page or server. Gameplay scripts still use the browser runtime described below. Vite and Express TypeScript projects include `npm run typecheck`. Next.js checks types during its build.

Keep your customized app in a separate project. To refresh its game, replace the contents of `public/game/` (Express uses `public/`) with the new `website/` contents. If the game frame is blank, check that the copied folder contains `index.html` directly. The original `website.zip` contains only the static game and excludes app customizations.

### Preview locally

From the build output folder, run the following with Python 3 installed.

```sh
python -m http.server 8080 --directory website
```

Open `http://localhost:8080`. The game starts automatically with no engine-added menu, Play button, or loading overlay; only startup failures display an error. The browser runs the shared Rustic game simulation, physics, scene loading, renderer, Lua/JavaScript behaviors and audio locally. Keyboard input goes to the focused game canvas. Mouse and touch input are mapped to the displayed game image. Click, tap, or press a key in the game to enable audio; browsers require a player interaction before sound can start. Opening `index.html` directly through `file://` does not work because browsers restrict file fetches.

The player adjusts the resolution to the visible game area and display pixel
density as you resize the window, resize an embedded frame or rotate your phone.
For example, an 800 × 450 game area on a 2× display renders at 1,600 × 900 by
default. The engine scales larger frames proportionally to fit within
7,680 pixels per edge and 33,177,600 pixels total (8K UHD).
When playback stays slow, static games temporarily lower the render resolution
while keeping the same screen coverage. Detail returns gradually as playback
recovers.
If the game still uses the old resolution, rebuild the website with the updated
editor and replace the published files.

The web player forwards mouse buttons and wheel scrolling to `Input.mouseButton(button)` and `Input.mouseWheel()` during `Update`. For a scene-object click, use the primary button or touch and subscribe with `Input.onClick`. Press and release in the game image to register a mouse click. Wheel input is captured over the image, and changing tabs or losing focus releases held buttons. Re-export existing website builds with the updated editor to get this input support.

Use a recent browser with WebAssembly exception handling and WebGL 2. The generated player reports missing/corrupted files, unsupported graphics and runtime initialization failures. Game files are verified before scripts execute. Browser file writes use the runtime's in-memory filesystem and disappear on reload. Native microphone capture and native audio-device selection are unavailable; ordinary game audio uses Web Audio.

**Static script compatibility:** static web and Android exports currently support Lua 5.4, JavaScript and HTML/CSS behaviors. Scripts that need external desktop processes (including Luau, Python, C/C++, C#, Java and PHP) cause an explicit build error. They are not silently omitted or converted. Use supported behaviors for these targets, or build for desktop.

Installed engine distributions bundle `browser-runtime/` beside the editor. Game authors do not need Emscripten to export when those resources are installed. Source developers must build that runtime once with the setup below.

## Build browser resources from engine source

This is an engine-development step, not a requirement to author a separate website or Android app. Install Python 3, Rust, **Emscripten SDK 6.0.13**, and libclang (for QuickJS bindings). Activate the SDK's `emsdk_env` script, then run from `Engine/`:

```sh
python tools/build-browser-runtime.py
```

The helper installs the Rust Emscripten target and compiles the shared runtime into `target/distribution/browser-runtime/`. For a development editor built with the `dev-fast` profile, use `python tools/build-browser-runtime.py --profile dev-fast`. Keep that directory beside the editor executable. The Windows installer build performs the browser-runtime build and includes its outputs.

The browser runtime uses the engine's single-threaded game session and GLES renderer, rather than recreating gameplay in an unrelated JavaScript engine. Portable snapshots use normalized path separators and fixed-width checksum lengths so Windows/64-bit builds can be verified in WebAssembly/32-bit execution. The desktop runtime still reads legacy version-1 snapshots on their originating architecture.

To run the browser export smoke test after building the development runtime:

```sh
npm ci --prefix tools/browser-tests
npx --prefix tools/browser-tests playwright install chromium
npm test --prefix tools/browser-tests
```

The test exports a real scene and checks rendering at different aspect ratios, Lua/JavaScript startup, keyboard movement, mouse buttons and wheel, touch and object clicks, and rejection of corrupted game data.

[Back to Build and distribute a project](/docs/guides/editor/build-project)
