# Create particles

Preview a particle emitter and adjust its appearance.

## Particle Emitter tutorial

Create a **Particle Emitter**, keep auto-play enabled and expand the emitter settings. The Inspector groups its settings under Emission, Initialization, Movement, Appearance, Collision, Sub-emitters, and Capacity and simulation. For MeshSurface emission, first assign a mesh under Appearance; the editor extracts source triangles before validating the shape. Start with a rate of 30, maximum 1000, lifetime [1, 2] and speed [1, 3]. Cone emission, upward direction [0, 1, 0] and gravity [0, -1, 0] create a small fountain. Change the appearance gradient to orange and use Additive blending for sparks. For smoke, use Alpha blending, larger sizes and a longer lifetime.

A burst contains `time`, `count`, `probability`, `cycles` and `interval`; a zero continuous rate plus a time-zero burst creates an impulse. Disable looping to play it once. Particle collision uses explicit collision volumes, with layer masks, bounce/friction and Bounce, Stick or Kill response. A force field and a wind zone can affect multiple compatible emitters without allocating rigid bodies per particle.

To test a bounce, enable collision on a downward emitter and place a **Collision Volume** with shape **Plane** below it. Use matching layers, Swept quality, Bounce response and bounce 1 on both components. The particle should rebound from the upper face and keep moving for the rest of the step. Swept particles resolve the earliest hit along their path, even when a farther volume appears first in the scene. Each simulation substep stops at the third contact to bound work. Discrete checks only test the endpoint and can miss thin surfaces.

For a looping emitter, `prewarm` simulates `prewarm_time` (bounded to ten seconds) before its first visible update. It uses 1/60-second steps and suppresses warmup event delivery.

Select the Rain, Snow or Leaves preset for weather. Weather reuses the particle emitter; its intensity multiplies emission. Move a local weather volume to the desired region rather than creating an unbounded scene population.

[Back to Scene Effects and VFX](/docs/guides/scene-effects)
