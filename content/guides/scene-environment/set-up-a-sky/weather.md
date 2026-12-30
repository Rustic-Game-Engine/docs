# Clouds and daylight

Add volumetric clouds and animate the transition from day to night.

## Add volumetric clouds

1. In **Scene Explorer**, choose **+ Add → Clouds**. The editor adds and selects **Clouds** under **Environment** with the cloud layer enabled.
2. Keep **Show sky** enabled in **Sky** properties. Look slightly above the horizon. A cloud layer appears over the daylight sky, the solid color, or your panorama. Clouds work with the built-in sky without enabling the custom environment.
3. Start with **Coverage** for the amount of sky filled and **Density** for opacity. **Base altitude** sets the bottom of the layer on the world Y axis, **Thickness** sets its depth, and **Cloud size** sets the size of its features. The last three controls use world units.
4. Save the scene. Turn off **Enable clouds** in **Clouds** properties to hide the layer while keeping the entry and its settings. Undo and redo apply to adding Clouds and editing its settings. Start Play with an active camera to see the same settings in game.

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

The renderer samples a world-space cloud volume with regional coverage, eroded edges, and sunlight filtered through the layer. Add scene wind to move the layer during Play. [Configure scene wind](/docs/guides/scene-environment/wind) Moving the camera changes the view through the volume. Scene geometry renders in front of the layer, and the clouds cast no shadows on objects. If you cannot see them, check **Show sky**, **Enable clouds**, and that both coverage and density are above zero. Aim toward the altitude of the layer or choose **Reset environment**, then add **Clouds** again.

## Set up a day/night cycle

1. Select **Environment** in **Scene Explorer**. In **Properties**, expand **Time Settings** and turn on **Enable day/night cycle**. This also enables the custom environment.
2. Select **Sky** under **Environment**. Assign your noon panorama under **Sky image (day)** and choose panoramas for **Night sky (00:00)**, **Sunrise sky (06:00)** and **Sunset sky (18:00)**. Each slot accepts a 2:1 HDR, PNG, JPEG or TGA panorama. Keep the panoramas in your project's `assets` folder so they're available when switching scenes during Play and in exported builds.
3. Return to **Environment → Time Settings** and drag **Start hour** to preview any point in the cycle in the 3D viewport. Set **Full day duration** to the number of gameplay seconds in 24 in-game hours. For a quick check, start at 18 and set a duration of 24 seconds. The sunset sky reaches the night sky after six seconds.
4. In **Sky** properties, adjust **Sky turns per day** for the panorama's motion. The default is one full turn per day. Zero holds the panorama orientation and negative values reverse the direction. Use **Sky rotation** to align all panoramas together.
5. Save and start Play. The sky fades between the four panoramas and wraps at midnight. Pausing native Play freezes the cycle. Starting a new session uses the saved start hour.

Clear any phase image to use its solid fallback color. For the day slot, **Use daylight sky without an image** selects the built-in daylight sky. Otherwise the day slot uses **Sky color**. The cycle also moves the scene sun and dims ambient light to 20% of its daytime value at night. **Sun intensity** sets the peak at noon. The horizontal X/Z components of **Direction towards sun** set the sunrise direction. A vertical direction uses +X for sunrise.

[Back to Set up a sky](/docs/guides/scene-environment/set-up-a-sky)
