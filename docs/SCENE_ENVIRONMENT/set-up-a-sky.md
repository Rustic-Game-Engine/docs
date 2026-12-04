# Set up a sky

[Back to Sky & atmosphere](/docs/guides/scene-environment).

To choose the scene to edit, use the project settings gear → **Change scene**. Right-click a scene and choose **Set as start scene** to open it automatically the next time you open the project. Without a saved choice, the editor opens `main.scene`, then legacy `main.rscene`, then the top scene in the sorted list, including subfolders. Projects with no scene files open an editable empty Main scene; saving creates `main.scene`. If a saved start scene is missing, restore that file or remove the optional `start_scene` field in `project.engine` to restore automatic selection.

If the project opens read-only because another editor has it open, close that editor and reopen the project. A crashed editor releases its writer lock automatically; leftover lock metadata does not prevent editing. Switching scenes retains the project writer lock. If a scene becomes read-only, check Console entries under `scene.load`: they now show the file path and the validation reason. A valid external text edit may leave a stale checksum; the editor warns about that mismatch but keeps the edited primary scene writable. Save to refresh its checksum; the prior file is retained as `.bak`. A valid scene with a stale checksum is now marked as needing a save even when you have made no local edits. Autosave repairs it when enabled; starting Play, New Window, or Standalone also saves the pending repair before launching, including when autosave is off. A successful save clears the resolved load diagnostic and keeps the externally edited file as `.bak`. If saving fails, the editor reports the write failure and keeps the repair pending; fix the destination or permissions and try again. Read-only projects do not rewrite the source scene; their play snapshots still receive a fresh checksum. Invalid components/environment settings and unsupported future formats are not repaired this way. Invalid components/environment settings and newer unsupported formats still require recovery or read-only access.

1. Copy a **2:1 equirectangular panorama** into your project, for example `assets/sky/sunset.hdr`. Supported formats are Radiance HDR (`.hdr`), PNG, JPEG and TGA. A 4096 × 2048 image is a typical choice; each dimension must be at most 8192 pixels. Six separate cubemap faces, EXR and model files are not supported.
2. Open the Inspector and expand **Scene sky & atmosphere**, above the selected entity's properties. You can also use it with nothing selected.
3. Turn on **Enable custom environment** and click **Choose image…**. Select a file inside the project folder. The scene stores its project-relative path. Keep the file at that path when moving the project.
4. Adjust **Sky rotation** to turn the panorama and **Sky exposure (stops)** to brighten or darken it. HDR images use simple Reinhard tone mapping after exposure, then sRGB display encoding. PNG, JPEG and TGA colors are decoded before filtering and exposure, then encoded for display; at zero exposure their image colors are preserved. With no image selected, **Sky color** supplies a solid background. Select **Use daylight sky without an image** to use daylight with custom lighting and haze.
5. Save the scene. Undo and redo work for environment changes. The image is included in the immutable snapshot when starting Play, including unsaved environment changes.

The panorama surrounds the camera at infinity: rotating the camera changes the view of the sky; moving it does not move the sky closer. **Clear image** switches to the selected solid or daylight background. **Reset environment** restores the built-in 3D sky with clouds off. Turning off the custom environment restores the built-in sky and default object lighting. Use **Show sky** to hide the sky and clouds.

## Add volumetric clouds

1. In the 3D editor, open **Inspector → Scene sky & atmosphere → Volumetric clouds**.
2. Keep **Show sky** on, then turn on **Enable clouds**. Look slightly above the horizon. A cloud layer appears over the daylight sky, the solid color, or your panorama. Clouds work with the built-in sky without enabling the custom environment.
3. Start with **Coverage** for the amount of sky filled and **Density** for opacity. **Base altitude** sets the bottom of the layer on the world Y axis, **Thickness** sets its depth, and **Cloud size** sets the size of its features. The last three controls use world units.
4. Save the scene. Undo and redo apply to cloud edits. Start Play with an active camera to see the same settings in game.

For a scripted weather change, attach a Lua script as a **Scene Startup Script** or as an object component, then start Play.

```lua
return {
  Start = function()
    Game.scene.setEnvironment({
      clouds_enabled = true,
      cloud_coverage = 0.65,
      cloud_density = 1.2
    })
  end
}
```

Use `Game.scene.getEnvironment()` to read the live settings. To make the sky clear during a later callback, call `Game.scene.setEnvironment({clouds_enabled = false})`. Runtime changes last for the play session. Save changes from the Inspector if you want them to persist.

The renderer samples a static, world-space cloud volume in the sky pass. Moving the camera changes the view through the volume. Scene geometry renders in front of the layer, and the clouds cast no shadows on objects. If you cannot see them, check **Show sky**, **Enable clouds**, and that both coverage and density are above zero. Aim toward the altitude of the layer or try **Reset environment** and enable clouds again.
