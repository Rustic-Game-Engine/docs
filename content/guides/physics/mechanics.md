# Mechanical objects

Use attachments and constraints to connect moving objects.

Select a primitive in **Scene Explorer** and choose **+ Add → Mechanical**. Each item becomes a child of the selection. To connect two parts, add the joint under the moving part and choose the other part in **Properties → Target**. The picker uses paths and stores IDs, so renaming a part keeps the connection. Reparent a misplaced joint by dragging it in Scene Explorer.

### Hang a cube from a spring

1. Create two separate cubes. Name them `Support` and `Weight`. Give Support position `[0, 8, 0]` and check **Anchored**. Leave Weight unanchored at `[0, 4, 0]`.
2. Select Support, choose **+ Add → Mechanical → Anchors → Attachment** and set its local position to `[0, -0.5, 0]`. Name it `Hook`.
3. Select Weight. Add **Mechanical → Constraints → SpringConstraint** and select Hook as **Target**. Set **Rest length** to 2, **Stiffness** to 40 and **Damping** to 5.
4. Press **Play** with a camera facing the cubes. Weight oscillates and settles near Y = 5.25. Stop Play before editing. For a fixed distance, replace the spring with a **RodConstraint** of length 2. Weight then stays at Y = 5.5.

For a rotating part, add **Joints → Motor** under Weight and set speed to 2 radians per second. Leave Target empty for free spin. To pin a shaft, target an attachment on an anchored support. If parts overlap, add **NoCollisionConstraint** under Weight with the same target so the contact solver does not push the parts apart.

### What each group does

- **Anchors** — Attachment and Bone provide local frames. Place them on primitives or nest them under another anchor. The target frame's Y axis sets the hinge or slide axis.
- **Constraints** — RopeConstraint caps distance. RodConstraint fixes it. SpringConstraint pulls or pushes along the line between endpoints. BallSocketConstraint joins points while allowing rotation. HingeConstraint allows twist, and TorsionSpringConstraint restores twist toward alignment. PrismaticConstraint permits sliding, CylindricalConstraint permits sliding and twist, and SlidingBallConstraint permits sliding and free rotation. PlaneConstraint permits motion perpendicular to the target Y axis. RigidConstraint matches both frames.
- **Joints** — Weld, ManualWeld and WeldConstraint preserve the initial relative pose. Snap matches frames. Motor and Motor6D drive Y rotation on the parent primitive. NoCollisionConstraint skips contacts for just the connected pair.
- **Movers and Body movers** — LinearVelocity, AngularVelocity, VectorForce and Torque use world XYZ. BodyVelocity, BodyAngularVelocity and BodyForce use the same units. BodyThrust uses local XYZ. AlignPosition and BodyPosition use a world position or an offset from Target. AlignOrientation and BodyGyro use XYZ Euler radians relative to the target or world. LineForce acts on both endpoints. RocketPropulsion accelerates the parent toward Target.
- **Interaction** — Place ClickDetector, DragDetector or TouchTransmitter directly under a primitive with **Can touch** enabled. They forward Click, DragStart/DragMove/DragEnd/DragCancel or CollisionEnter/CollisionStay/CollisionExit events to that child. ProximityPrompt emits Proximity each fixed tick within Range of Target. Seat holds a nearby target at its endpoint. Use a separate attachment for the sitting position.
- **Animation** — Under an anchored primitive, nest AnimationController → Animator → Animation. Set Animation amplitude Y to 1 to move one unit above and below the starting position. Speed sets the sine wave rate in radians per second. Both ancestors multiply speed and gate playback. IKControl aims a moving primitive's local Y axis at Target.

To log a click, attach a Lua **Object Component** to the ClickDetector child through **+ Add Component** and press Play. Click and release over the same primitive.

```lua
return {
  Start = function()
    Events.connect(rustic.entity_id(), "Click", function()
      print("Clicked the part")
    end)
  end,
}
```

Mechanical objects have no visible geometry. Use separate primitives for visible parts. If a link does nothing, check **Enabled**, the parent chain and Target. Missing endpoints and links back to the same primitive are ignored. Mesh-only objects can opt into Terrain box proxy in scenes with terrain. Collisions do not generate torque. The solver approximates joints with equal masses and positional corrections. Motor6D shares Motor behavior, Bone supplies a transform without skinning, and IKControl aims a single part. Interaction events require scripts for drag motion, on-screen prompts and character behavior.

[Back to Physics: forces, friction, contacts and slopes](/docs/guides/physics)
