# Scene, instances, cameras, and input

Create a folder named Room and put a Camera inside it. Aim the camera at a visible object. Attach this JavaScript behavior to an enabled object in the scene and enter Play.

```javascript
globalThis.behavior = {
  Start() {
    const camera = Game.scene.Find("Room.Camera");
    if (camera === undefined) {
      rustic.log("error", "Check the Room.Camera path");
      return;
    }
    rustic.log("info", "Using camera " + camera);
    Game.setCurrentCamera(camera);
  }
};
```

Look for the camera ID in the Console and check the game view. If the path check fails, confirm the names and nesting in the scene tree. If you see an ID but the view is empty, check the camera direction and clipping planes before changing the lookup.

## Use the scene from a script

- [JavaScript scene lookup](/docs/scripting/javascript/scene-instances-cameras-and-input/scene-lookup)
- [JavaScript instance creation](/docs/scripting/javascript/scene-instances-cameras-and-input/instances)
- [Select the JavaScript game camera](/docs/scripting/javascript/scene-instances-cameras-and-input/camera)
- [JavaScript keyboard input](/docs/scripting/javascript/scene-instances-cameras-and-input/input)
