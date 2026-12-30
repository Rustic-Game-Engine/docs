# Create a trail

Follow a moving object with a trail.

## Trail Renderer tutorial

Add a **Trail Renderer** to a moving entity or create a child of a moving object. Set lifetime to 1 second, width to 0.2, minimum vertex distance to 0.05 and maximum points to 256. Move the object in Play or while previewing. The tip follows the object even between samples. For example, move 0.01 units per frame and the tip moves each frame while the renderer retains a new point about every five frames. The renderer removes expired points and builds an indexed ribbon. Changing the appearance size curve changes width along the ribbon; the opacity curve fades the tail.

A teleport farther than `teleport_distance` clears the previous strip so it does not connect unrelated positions. Stop emitting to let existing points expire. Use separate trail entities for left and right wheels. The generated showcase includes a Lua orbit behavior to exercise a moving trail.

[Back to Scene Effects and VFX](/docs/guides/scene-effects)
