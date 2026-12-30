# JavaScript instance creation

[Back to Scene, instances, cameras, and input](/docs/scripting/javascript/scene-instances-cameras-and-input).

Run this in Start. The first call queues a built-in cube. For the second, add a Camera under Room and supply the chair model at the project path shown.

```javascript
instance.add("Cube");
const camera = Game.scene.Find("Room.Camera");
if (camera !== undefined) instance.clone("assets/models/chair.obj", camera);
```

An instance source can be a stable
ID, scene path, model path, or built-in object name. Instance calls queue creation and
do not return the new ID. A parent, when supplied, must be a stable ID.
