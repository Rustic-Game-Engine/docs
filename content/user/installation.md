# Requirements and installation

## System requirements and platform status

| Platform | What the available evidence supports |
| --- | --- |
| Windows x64 | Published pre-alpha installer; MSVC source workflow and Windows CI. Native audio output, microphone capture and device selection are Windows-specific. |
| Linux | Source builds and Linux CI. Requires a desktop/window environment and working graphics drivers for the GUI. The current player audio implementation is headless on non-Windows hosts. No Linux installer is established by the checked-in packaging workflow. |
| macOS | Architectural target; release qualification and a ready-to-use package are not established by the inspected source. |
| Browser/mobile | [Game export targets](/docs/reference/compatibility#game-builds-by-platform) use a browser runtime. Install the editor on a desktop. |

A working native graphics driver, writable project directory and space for project assets/caches are required. No verified minimum RAM, CPU, GPU or disk specification is published; do not treat invented hardware numbers as requirements. Rendering backend selection is covered in [Rendering System](/docs/open-source/engine/rendering-system).

## Available builds

1. Open the engine’s [GitHub releases](https://github.com/Rustic-Game-Engine/engine/releases) page. Choose the release explicitly: GitHub’s “latest” shortcut can exclude pre-releases.
2. Read the release notes and download the Windows x64 `RusticGameEngine-Setup-*.exe`.
3. Run Setup. Leave optional tools unchecked for the Lua lessons.

The [release tag and installer version](/docs/reference/versions) can differ. Download the installer from GitHub.

Setup bundles Project Manager, editor, runtime and asset worker; Lua 5.4, JavaScript/QuickJS, HTML/inline JS and the Luau host are engine-provided. Optional Python, C/C++, C#, Java and PHP tools can be selected in Setup or installed later through the **Language Toolchain Manager**. These tools use Windows Package Manager. You do not need Rust, Cargo or Inno Setup to use the installed editor.

If a release asset is unavailable, a successful [Windows installer workflow](https://github.com/Rustic-Game-Engine/engine/actions/workflows/windows-installer.yml) can provide an artifact to users with GitHub access. Extract the artifact ZIP before running Setup. Artifacts expire; a workflow existing does not guarantee a successful downloadable run.

## First launch

1. Launch the installed **Project Manager**.
2. Choose a writable location for projects, such as a directory in your user files. The program installation directory is not a suitable project workspace.
3. Continue to [Create and reopen a project](/docs/getting-started/create-project).

## Installation and startup problems

Use the setup log and Project Manager diagnostics to isolate launch and toolchain failures. See [Diagnose installation failures](/docs/troubleshooting/setup).

## Automatic Windows updates

Check update eligibility, restart safely and recover a queued update. See [Update Rustic on Windows](/docs/reference/windows-updates).

## Build from source instead

Use [Building Rustic Engine from Source](/docs/open-source/engine/getting-started) if no suitable binary is available or you want to develop the engine. It documents the pinned Rust toolchain, native linker/dependencies, and `cargo xtask` commands. These are contributor requirements, not installed-editor setup steps.
