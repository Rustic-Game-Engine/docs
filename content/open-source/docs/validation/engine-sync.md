# Review engine API changes

Compare the documentation baseline with a specific engine revision before updating it.

## Review source drift

The authoritative runtime and SDK declarations live in `engine/Engine/crates/engine-scripting/`; scene/gameplay behavior lives in engine-core/engine-play. Published Markdown lives in this repository's `docs/` and `content/`; generated reference definitions/examples live in `lib/api-docs.ts`, `lib/api-reference.ts` and `lib/api-example-data.json`. Navigation is `lib/docs-catalog.ts`. Engine-local docs are a useful reference but are not the site's content source.

The scheduled/manual **Engine API drift review** workflow checks the latest engine default branch against `lib/engine-api-baseline.json`, then attempts available SDK compilation. It is separate from ordinary documentation CI. The baseline records a reviewed engine commit, documented signatures/languages and hashes of adapter, SDK, callback, gameplay and platform-support inputs. Candidate declarations provide additions/removals for review; hashes also flag dynamically constructed APIs and platform guards. Internal-only changes can trigger review too. Overloads, dynamic aliases and required parameters are not inferred from regexes; compiler checks provide reliable parameter checks where available.

After inspecting a drift report:

1. Review new/removed/renamed methods, signatures, callbacks, languages and platform support against the source and relevant runtime tests.
2. Correct affected examples, support notes and guides. Do not replace authored documentation with generated prose.
3. Run available checks and record any untested adapters or devices.
4. Explicitly refresh the reviewed baseline:

```sh
npm run check:engine-drift -- --engine /path/to/engine/Engine --record-reviewed
```

Commit the reviewed baseline with the documentation changes. Do not refresh it simply to suppress a failure. The initial baseline references engine commit `017db99b7025eeda96acf21967664153a2df0795`.

## Companion entity-service baseline

After merging docs main through `0657761`, the reviewed baseline also includes
the documented entity services from engine PR #30, revision
`efc834d8` (the full revision is recorded in `lib/engine-api-baseline.json`).
Those docs had already landed on docs main while the companion engine PR remained
open. The scheduled comparison against engine main will correctly request source
review until that implementation lands; this does not block ordinary docs builds.
C/C++ API snippets and C/C++/Python lifecycle protocol fixtures were validated
against that companion implementation. This is SDK validation, not native Play.

[Back to Documentation validation and engine synchronisation](/docs/open-source/docs/validation)
