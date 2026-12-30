# Examples repository

Start with [your first playable scene](/docs/tutorials/first-game) to build a controller. For an example of runtime tags and groups, try the [entity foundations scripts](https://github.com/Rustic-Game-Engine/examples/tree/main/entity-foundations).

## Current contents and development language

The repository provides equivalent Lua and Python behaviors. Create a project in the editor to run one of them.

## Prerequisites

Use an engine build with [entity services](/docs/guides/entity-foundations). Lua is bundled. Python needs Python 3 and the generated Rustic module.

## Start your own example project

1. Open a writable scene and add one visible cube.
2. Create an Object Component Script in **Programming** and attach it to the cube.
3. Replace the generated source with one matching script below. Save and press **Play**.

## Main scripts and useful starting points

Choose [behavior.lua](https://github.com/Rustic-Game-Engine/examples/blob/main/entity-foundations/behavior.lua) or [behavior.py](https://github.com/Rustic-Game-Engine/examples/blob/main/entity-foundations/behavior.py). Expect `entity foundations ready` in Console. The object disappears after one scaled second. Stop and discard changes to restore it.

## License and common pitfalls

Keep just one object tagged `enemy` for the assertion. Resume the simulation if the countdown stalls. Preserve the Apache 2.0 notices and check asset licenses before sharing a project.
