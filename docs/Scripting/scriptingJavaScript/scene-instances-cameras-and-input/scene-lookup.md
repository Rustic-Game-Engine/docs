# JavaScript scene lookup

[Back to Scene, instances, cameras, and input](/docs/scripting/javascript/scene-instances-cameras-and-input).

Create a Camera under a folder named Room and run this callback body from Start. Inspect the ID and list in a debugger or log them in the Console.

```javascript
const camera = Game.scene.Find("Game.scene.Room.Camera");
const rootTable = Game.scene.Table;
const ids = Game.scene.List();
```

`Find` and direct scene properties return a stable entity ID or `undefined`.
`List()` returns entity IDs. Pass a path to `Find` when you need one particular object.
