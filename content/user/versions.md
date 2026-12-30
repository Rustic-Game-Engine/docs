# Versions, compatibility and changes

| Identifier | Meaning | Where to check |
| --- | --- | --- |
| Docs v0.1 | This documentation website’s version. | Header and docs `package.json`; not an engine release. |
| Engine release/revision | The executable you installed or source commit you built. | [Engine releases](https://github.com/Rustic-Game-Engine/engine/releases) and your source checkout. |
| Script API 1.0 / 1.1 | Versioned scripting capability contract. API 1.1 adds shared gameplay actions. | Script manifest/source API declarations and per-function/language guides. |
| Project / scene schema version | Storage format used for persistence/migration. | [Scene System](/docs/open-source/engine/scene-system). |

[v5.9-Pre-Alpha](https://github.com/Rustic-Game-Engine/engine/releases/tag/v5.9-Pre-Alpha) was published on 29 December 2026. Its Windows x64 asset is `RusticGameEngine-Setup-0.1.0-x64-20261229-045533.exe`. The installer package version, release tag and scripting API identify different things. Check [source and release boundaries](/docs/reference/compatibility) before relying on a feature in an older build.

## Engine and API changes

Installed Windows builds that include the automatic updater check for newer
GitHub releases, including pre-alpha releases. They prompt once per release and
keep a small **Update** title-bar button available after dismissal. After an
in-app update, the new version reopens the windows and projects closed for it.
Read [Automatic Windows updates](/docs/reference/windows-updates)
for the one-time manual upgrade from older builds, Windows elevation prompts,
release matching and failure logs.

Read the actual [release notes](https://github.com/Rustic-Game-Engine/engine/releases) before upgrading. Keep backups of authored projects and review schema migration/compatibility notes. [Feature status](/docs/reference/compatibility) lists current restrictions, including input, audio, UI and export.

## Documentation maintenance

Only one published docs version is maintained here. A historical archive/version selector is unnecessary until multiple versions exist. When engine behavior changes, update the published docs and matching engine-local guide, record the reviewed commit, and preserve old route aliases. See [Documentation maintenance](/docs/open-source/docs/maintenance).
