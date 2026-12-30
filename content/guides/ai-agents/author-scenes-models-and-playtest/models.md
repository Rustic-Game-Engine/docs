# Model and texture assets with an agent

Preview geometry and materials before placing them in the scene.

## Model, preview, then place

Agents should prefer Blender when installed, exporting a supported model such as
OBJ or GLB. Python/Blender generators, image generators, virtual environments,
intermediate images and temporary tools belong **outside the game directory**.
Copy only finished assets into the project. Existing user-owned tools are not
automatically removed.

Without Blender, the plugin can execute an agent-only Lua mesh recipe during
authoring. This is separate from gameplay scripting and is not available as a
runtime modeling API. A recipe returns xyz vertices and one-based triangle
indices. This minimal example demonstrates the format:

```lua
return {
  vertices = {{-1,0,0}, {1,0,0}, {0,1,0}},
  triangles = {{1,2,3}}
}
```

Before placing a model, call `model_preview` with either a project-relative asset
`path` or recipe `source`. The following previews an exported asset:

```json
{
  "path": "assets/models/tree.obj",
  "yaw_degrees": 45,
  "pitch_degrees": 20,
  "distance": 5
}
```

The PNG is rendered from the supplied angle, looking at the geometry's bounds
center. `distance` controls zoom by changing camera distance from that center;
optional `center:[x,y,z]` changes the target. Defaults frame the model. Request
several angles and close-ups, revise the model, then preview again. Preview does
not place objects or create an asset sidecar.

Call `model_create` with `{"path":"assets/models/tree.obj","name":"Tree"}`
to import and place an existing model. To generate and place an OBJ, add `source`
containing the recipe and choose a new `.obj` path. The result includes the model
asset ID and entity ID. It becomes an ordinary mesh object with scene undo; save
with `scene_save`. Undo removes the placement and leaves the reusable asset.

Recipes expose math, string and table operations, without OS, filesystem, debug
or package APIs. Limits are 256 KiB source, 32 MiB Lua memory, two million
instructions, 50,000 vertices and 100,000 triangles. Indices and finite coordinates
are validated; coordinates must be within +/-100,000. The recipe format currently
covers mesh positions/triangles; use Blender/imported models for UVs, authored
normals, multiple materials, skins and animation.

## HDR/PBR texture authoring

Use the `rustic-textures` skill and `texture_guide` for material maps, Material children and HDR skies. The live editor tools include `texture_inspect`, `texture_update`, `texture_create_child` and `environment_update`. See [Author HDR/PBR textures](/docs/guides/ai-agents/surface-textures) for setup, exact arguments, partial updates, saving and verification.

[Back to Author scenes, models and playtests with AI](/docs/guides/ai-agents/author-scenes-models-and-playtest)
