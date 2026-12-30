# Set up a sky

[Back to Sky & atmosphere](/docs/guides/scene-environment).

Open a writable scene in the [scene hierarchy](/docs/guides/editor/scene-hierarchy). If the scene opens read-only, check [project recovery](/docs/troubleshooting#files-saving-and-reopening).

1. Copy a **2:1 equirectangular panorama** into your project, for example `assets/sky/sunset.hdr`. Supported formats are Radiance HDR (`.hdr`), PNG, JPEG and TGA. A 4096 × 2048 image is a typical choice; each dimension must be at most 8192 pixels. Six separate cubemap faces, EXR and model files are not supported.
2. Select **Environment** in **Scene Explorer** and turn on **Enable custom environment** in **Properties**.
3. Select **Sky** under **Environment**, then click **Choose image…** under **Sky image (day)**. Select a file inside the project folder. The scene stores its project-relative path. Keep the file at that path when moving the project.
4. Adjust **Sky rotation** to turn the panorama and **Sky exposure (stops)** to brighten or darken it. HDR images use simple Reinhard tone mapping after exposure, then sRGB display encoding. PNG, JPEG and TGA colors are decoded before filtering and exposure, then encoded for display; at zero exposure their image colors are preserved. With no image selected, **Sky color** supplies a solid background. Select **Use daylight sky without an image** to use daylight with custom lighting and haze.
5. Save the scene. Undo and redo work for environment changes. The image is included in the immutable snapshot when starting Play, including unsaved environment changes.

The panorama surrounds the camera at infinity: rotating the camera changes the view of the sky; moving it does not move the sky closer. **Clear image** switches to the selected solid or daylight background. **Reset environment** restores the built-in 3D sky and removes the Clouds entry. Turning off the custom environment restores the built-in sky and default object lighting. Use **Show sky** to hide the sky and clouds.

## Add volumetric clouds

Add volumetric clouds and animate the transition from day to night. See [Clouds and daylight](/docs/guides/scene-environment/set-up-a-sky/weather).

## Set up a day/night cycle

See [Clouds and daylight](/docs/guides/scene-environment/set-up-a-sky/weather).
