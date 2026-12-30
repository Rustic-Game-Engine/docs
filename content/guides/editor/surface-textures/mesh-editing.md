# Edit meshes and textures

Use script or agent tools to change geometry and texture data.

## Editable mesh and texture APIs

In a scene with an active camera and a light, add a cube in view and enable **Anchored**. Copy an image to `assets/stone.png`. In **Programming**, create a JavaScript **Object Component Script**. Paste this code, save, select the cube and attach the script with **+ Add Component**. Press **Play**. The cube becomes a textured quad with two repeats on each axis.

```javascript
globalThis.behavior = {
  Start() {
    rustic.EditAttribute("DoubleSided", true);
    rustic.setEditableMesh({
      positions: [[-1,-1,0], [1,-1,0], [1,1,0], [-1,1,0]],
      tex_coords: [[0,1], [1,1], [1,0], [0,0]],
      indices: [0,1,2, 0,2,3]
    });
    const surface = rustic.getEditableMeshTextures();
    surface.maps.BaseColor = "assets/stone.png";
    surface.uv_scale = [2, 2];
    rustic.setEditableMeshTextures(surface);
    rustic.EditAttribute("Reflection", 0.35);
  }
};
```

To reshape an existing object, read a copy with `const mesh = rustic.getEditableMesh()`, change a coordinate such as `mesh.positions[0][1] += 0.2`, then call `rustic.setEditableMesh(mesh)`. Clear `mesh.normals` to `[]` to regenerate smooth normals. Use separate vertices at sharp edges or UV seams.

- Supply 3 to 65,536 finite local positions and 1 to 131,072 triangles. Each triangle uses three zero-based indices. Supply one normal and one UV per vertex or omit either array. Missing UVs default to zero. Invalid layouts leave the old mesh intact.
- Imported parts are combined in source coordinates. Writing replaces this instance with static geometry and box collision bounds. Skinning, node poses and separate part materials do not carry over. The source asset stays unchanged.
- Texture reads return the target's direct settings. A write replaces those settings. Use project-relative paths and delete a key such as `delete surface.maps.Normal` to clear a slot. Child maps take precedence. For a child override, target that child with its scene path.
- The shared attribute API uses JSON strings for `EditableMesh` and `EditableMeshTextures` and a number for `Reflection`. For example, in a Lua component's `Start` function, use `rustic.EditAttribute("EditableMeshTextures", '{"maps":{"BaseColor":"assets/stone.png"}}')`. Changes apply during Play. Check the Console for malformed geometry, invalid map names or missing files. Large meshes can exceed a script runtime's memory or execution budget.

## Agent tools

Agents can use `texture_inspect`, `texture_update` and `texture_create_child` for maps, or `environment_update` for an HDR sky. Invoke `rustic-textures` or call `texture_guide` for current instructions. See [Author HDR/PBR textures](AGENT_TEXTURES.md) for setup and complete examples.

[Back to Surface textures and PBR maps](/docs/guides/editor/surface-textures)
