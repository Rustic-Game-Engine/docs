# Documentation review for PR 127

This is an implementation review against the supplied audit. Route and text comparisons use the earlier PR head `3dc76573`. The audit evaluated the public site, so those baselines can differ.

## Assessment

The revised column is my provisional editorial judgment from the exported guides, search results, source checks and browser tests. A second independent reviewer has yet to repeat the walkthrough. Automated checks cannot establish whether someone can finish the tutorial or ship a working game.

| Criterion | Original | Provisional | Evidence and remaining deductions |
| --- | ---: | ---: | --- |
| Reliability | 11/25 | 16/25 | Platform prerequisites, scene IDs and input modes agree with selected source paths. SDK changes and unexecuted examples still limit confidence. |
| Learning path | 14/20 | 16/20 | Installation leads to project creation, a logging check and a controller using the same Player. The diagram shows where to attach the script. No first-time user has independently completed this sequence here. |
| Findability | 13/20 | 16/20 | All 17 targeted queries reach the intended first result. Six symptoms still lead to one troubleshooting page. Several overlapping guides remain. |
| Visual communication | 11/15 | 12/15 | The scene tree, lake cross-section and interactive curve comparison explain specific decisions. Many spatial procedures still lack a verified editor capture. |
| Reference utility | 15/20 | 17/20 | Call signatures precede setup and helpers. Binding examples have focused outcomes. Some setup still repeats and adapter behavior needs runtime evidence. |
| **Overall** | **64/100** | **77/100** | The evidence falls short of 90. |
| Beginner perspective (separate) | 6/10 | 7/10 | The prerequisites and recovery path are clearer. The transition from the diagram to actual editor controls still requires interpretation. |

## Page inventory

[Catalog](catalog.csv) lists the full revised hierarchy in navigation order with project, group, parent, route, source and code counts. [Checklist](page-checklist.csv) maps all 453 audited URLs to their current destinations. Every original URL and destination exists in the export. Topic labels come from keyword matches and can overstate the scope of an issue. The action column records the original recommendation. A route check alone leaves editorial acceptance open.

- The audit recommended keeping 342 URLs, merging 83, splitting 14, relocating 11 and trimming 3.
- The canonical count rose from 451 to 460. Of the current paths, 281 have revised Markdown, 154 have unchanged Markdown and 25 are new paths. Shared navigation and CSS changes apply across these groups.
- The 25 paths comprise 21 additional guides and four moved routes. The checklist lists the new child guides for the 14 split subjects and current groups for the 11 relocation requests. Examples include separate Windows, Web and Android builds, setup recovery and audio capture.
- Twelve former entries share destinations, including eleven short contributor documents and a duplicate gameplay tutorial entry. Four moves and these twelve consolidations bring the alias count to 34. No audited URL was intentionally dropped. The 31 curve details remain linkable from the comparison.
- The canonical Markdown contains 2,502 fenced blocks across languages. A per-path comparison counts 299 added or changed blocks, including moved text and repeated examples. This count measures change volume. It cannot establish how many bugs were fixed.

## Technical review

[Compatibility](../content/user/compatibility.md) identifies which claims were checked against engine revision `3dc66c67` and which still use the October baseline. A release asset for v5.9-Pre-Alpha does not establish feature parity across installations.

- Windows packaging requires a matching runtime. Browser exports require the browser runtime and supported script languages. Android embeds the web runtime in WebView and distinguishes debug APKs from signed release bundles.
- The rendering and scripting guides distinguish the scene-linked overlay from browser DOM behavior, explain shadow restrictions and separate input forwarding in native Play from held input in embedded Play.
- Scene lookup examples use returned IDs. The reference separates collision subscriptions from lifecycle callbacks and clarifies binding-specific setup. Examples isolate reads, tag operations, overlap queries and scene changes. C helper setup follows the operation.
- The [curve explorer](../components/ease-comparison.tsx) compares 31 curves at a shared normalized time. The [scene](../public/images/guides/scene.svg) and [lake](../public/images/guides/lake.svg) diagrams illustrate hierarchy and spatial relationships.
- [Search results](search-results.md) record the first match for each task using the full Engine index. Regression tests cover these queries, sidebar ancestry and easing behavior. Browser tests exercise keyboard navigation, preferences, copying, mobile navigation, curve controls and table links.

## Verification and follow-up

The production build, TypeScript no-emit check, zero-warning ESLint and moderate-level npm audit passed on Node 24. The link checks covered 500 HTML files, 3,020 documentation links and anchors, and navigation paths from the homepage to all 460 canonical articles. All 18 explicit moved-section destinations resolved in the export. The export checks follow links from the home page to detect inaccessible articles, check images, resolve aliases and validate fragments. The generated examples check covers 1,730 gameplay examples, every core call and eight callbacks in ten languages.

The SDK protocol fixture ran the [C, C++ and Python lifecycle examples](https://rustic-game-engine.pages.dev/docs/callbacks) against the engine SDK. All three dispatched the eight expected messages. No examples ran in editor Play. The native syntax check compiled 234 C and 234 C++ snippets against declarations without linking them. The parser checks covered 477 JavaScript, 234 Python and 554 Lua-fenced snippets. These counts overlap other checks. The available Lua parser cannot establish Luau compatibility. The Luau compiler, PHP, javac and dotnet were unavailable.

To repeat the responsive check, build the site, run `node scripts/serve-export.mjs` and use `npm run check:layout` in a second terminal with Playwright Chromium installed. Set `CHROMIUM_PATH` to select a system Chromium. The check measures the rendered static body in a same-origin frame with the site stylesheet, including aliases, indexes and search. It ignores up to one CSS pixel of rounding. It cannot detect every overlap, inaccessible control or clipped cell. Wide data tables deliberately scroll inside the article.

Chromium measured 498 routes at 1920×1080, 1440×900, 1280×720, 1024×768, 820×1180, 390×844 and 360×800. The first scan found eight overflowing layouts. After long links and pagination could wrap, all 3,486 measurements passed. Following further edits to ten guides and the curve interaction, 77 repeat measurements on those pages passed.

| Priority | Remaining work | Acceptance check |
| --- | --- | --- |
| High | Review the engine drift report before updating the API baseline. | The documentation signature check passes. Comparing engine revisions `74042ac1` and `3dc66c67` flags 18 changed files across adapters, SDKs, signals, audio output, script runtime and scene lifecycle. Check window, input, loading and event behavior in particular. Record a new baseline only after reconciling the changes. |
| High | Validate examples and export targets in the corresponding runtimes. | Run a clean project through embedded and native Play. Check each binding against the documented results. Launch packaged Windows files, load the web export over HTTP and test Android installation and signing on supported hosts. |
| Medium | Complete editorial and accessibility review for each checklist row. | Inspect desktop and touch layouts in both themes, traverse controls by keyboard and screen reader, and compare the actual result with the stated outcome. Review the 39 remaining consolidation decisions, especially short gameplay and JavaScript guides, before retiring more routes. |
| Medium | Confirm learning outcomes independently. | Ask a new user to install, create, run, debug and reopen the cube project without prompts. Record failed steps and add editor captures at those steps. Repeat the weighted review after runtime and visual checks. |
