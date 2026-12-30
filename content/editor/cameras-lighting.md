# Cameras, lighting and environment

Prerequisites: a writable project with visible geometry. Stop Play while preparing the scene.



[![Scene Explorer Add menu with Camera and Light choices above the primitive object choices.](/images/engine/scene-explorer-add-menu.png "Add a Camera or Light from Scene Explorer.")](/images/engine/scene-explorer-add-menu.png)

## Prepare the game camera

1. Position the editor view using the [viewport controls](/docs/guides/editor/viewport).
2. In **Project → Scene → + Add**, choose **Camera**. New cameras use the editor-view placement.
3. Select the camera, choose **Align to editor view** if needed, then inspect its Transform. Game cameras look along local **+Z**.
4. In Camera, enable **Active**, set **Priority**, **Zoom**, projection and clipping planes. The highest active priority determines the game camera.
5. Save and press Play to inspect the runtime view.

Expected result: Play uses the active scene camera rather than the authoring camera. Optical zoom above 1 magnifies; values below 1 zoom out. Use [the current-camera API](/docs/api/camera) for scripted selection rather than assuming editor selection changes the runtime camera.



[![Camera properties with transform, active state, priority, zoom, projection and clipping controls.](/images/engine/camera-settings-detail.png "Perspective camera settings in Properties. The full capture also shows its cyan editor-only frustum.")](/images/engine/camera-inspector-perspective.png)

## Add a light

1. Choose **+ Add → Light**, then select it.
2. In Inspector's Light section, choose **Directional**, **Point** or **Spot**.
3. Set **Light color** and **Intensity**; adjust **Range** for point/spot lights and **Cone half-angle (degrees)** for spot lights.
4. Position/rotate the entity. Directional and spot lights shine along local **+Z**. Save and inspect Play.

Expected result: geometry responds to the light configuration. Intensity 0 turns a light off. For shadows, enable **Cast Shadows** on the [light](/docs/guides/cameras-and-lights/light) and check the [material](/docs/guides/editor/surface-textures#reflection-and-shadows).



[![Directional light properties with type, white color and intensity controls.](/images/engine/light-settings-detail.png "Directional light settings in Properties. Point and Spot reveal additional controls; those variants are not pictured.")](/images/engine/light-inspector-directional.png)

## Set sky and atmosphere

1. Select **Environment** in **Scene Explorer** and turn on **Enable custom environment** in **Properties**.
2. For an image sky, first copy a 2:1 panorama into the project. Select **Sky** under **Environment** and use **Choose image…** for HDR, PNG, JPEG or TGA.
3. Adjust rotation and exposure in **Sky**, ambient light and sun in **Environment**, and color, density and start distance in **Fog**.
4. Use **Clear image** for a solid sky or **Reset environment** in **Environment** to restore defaults, then save.

Expected result: preview and Play use the scene environment. Environment sun settings and scene light entities are separate controls; a panorama does not imply full image-based lighting or a browser UI renderer.

Related: [sky and atmosphere guides](/docs/guides/scene-environment), [environment API](/docs/api/environment), [cameras and lights reference](/docs/guides/cameras-and-lights).
