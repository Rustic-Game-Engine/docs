# Select the JavaScript game camera

[Back to Scene, instances, cameras, and input](/docs/scripting/javascript/scene-instances-cameras-and-input).

Create a Camera under Room. Run this in Start to select it once when Play begins.

```javascript
const camera = Game.scene.Find("Room.Camera");
if (camera !== undefined) Game.setCurrentCamera(camera);
```

If the lookup fails, this leaves the previous view alone. See [Current camera](/docs/api/camera) for selection behavior.
