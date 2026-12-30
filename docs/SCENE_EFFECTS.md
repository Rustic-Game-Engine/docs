# Scene Effects and VFX

Scene effects are scene objects. They use the existing hierarchy, transforms, scene persistence and undo history. Use child effect objects or a reusable group to combine effects. Configuration is saved; live particles and playback clocks are transient.

This guide describes the native editor and Play path, with capability-gated GPU particles and CPU fallback. The compatibility section describes renderer and browser limits.

## Add and preview an effect

1. Open a project and scene in the editor.
2. In the **Scene Explorer**, open **+ Add → Effects** and choose an effect type. The new effect becomes a selected scene object. Select a folder before adding an effect to place it inside that folder.
3. With the new effect selected, open **Properties** and expand **Common** for playback, seed, duration and visibility, then the effect-specific section for simulation and appearance.
4. Open **Properties → Effect preview** to play, pause, resume, stop, restart, reset or step by 1/60 second. Preview speed ranges from 0 to 4; time scrubbing replays up to 30 seconds, and bounds/metrics are available. Use the Inspector gizmo selector for **Entity transform**, **Emission-volume size**, **Beam start**, **Beam end** or **Force-wind direction**. These use the existing transform-gizmo handles; releasing records one undo transaction and Escape restores the original. Enable preview audio explicitly to hear composite cues; scrubbing stays silent. An emitting trail needs movement before it creates a ribbon. Preview runs a scratch SceneWorld through the same simulation path, including registered child-asset sub-emitters. Stopping preview clears transient child groups.
5. Save the scene, close it and reopen it. The configuration returns; playback starts from the configured initial state.

For built-in presets, open **Scene Explorer → + Add → Effects → Presets**. Search or filter the list and click a preset to add it as a group. Choose **Load .effect asset…** in the same Effects menu to add a saved asset. Move, rotate or scale the group root to transform the whole preset. To save a reusable asset, select an effect object or group and click **Save selection as .effect asset…** in Properties. To remove an effect from the scene, delete its object in the Scene Explorer. For effects that act on another object, configure the target in the effect's settings.

## Common properties

Distances use scene world units, times use seconds, rotations use radians, and rates use units per second unless stated otherwise. Entity transforms provide position, rotation, scale and parenting. Optional entity/asset references are stable UUIDs; do not substitute OS file paths for an asset identifier.

| Property | Type | Default | Meaning |
| --- | --- | --- | --- |
| enabled / visible | boolean | true / true | Enable simulation and render visibility |
| auto_play | boolean | true | Start a newly encountered component automatically |
| looping | boolean | true | Repeat the duration |
| duration / delay | number | 5 / 0 | Positive cycle duration and initial delay, seconds |
| time_scale | number | 1 | Nonnegative effect clock multiplier |
| simulation_space | enum | World | World or Local particle coordinates |
| attachment_target | entity or null | null | Follow a scene entity |
| visibility_layers | unsigned integer | 4294967295 | Effect layer mask |
| render_distance | number | 1000 | Maximum camera distance |
| quality | enum | Medium | Low, Medium or High |
| random_seed | unsigned integer | 1 | Deterministic simulation seed |
| priority | integer | 0 | Ascending modifier order; higher priority blends last |
| parameters | typed map | empty | Named per-instance parameter bindings |
| bounds | optional bounds | null | Explicit culling region |

Simulation remains cosmetic. Do not use particle collision events for authoritative damage or gameplay physics. Replaying the same seed requires the same transforms and time steps; a seed alone does not make arbitrary frame partitions identical.

Named `common.parameters` bindings accept `Scalar`, `Vector`, `Color` or `Boolean` variants. Supported names include enabled, visible, emission_rate, intensity, color, speed, size, gravity, force, density, progress, width and radius on compatible effects. Unknown or incompatible names do not invent behavior; use a documented binding appropriate to the effect kind. Explicit bounds use a local center and positive half extents for camera culling.

## Curves and gradients

`Curve` stores `keys` with normalized `time` and scalar `value`. `Gradient` stores `keys` with normalized `time` and RGBA `color`. Evaluation interpolates linearly between surrounding keys and holds the nearest endpoint outside their range. Keep times between zero and one and use distinct times for predictable interpolation. The Inspector edits key times and values with native numeric controls, plus native color pickers for gradients. Key lists support add, duplicate, reorder and remove. The interactive curve/gradient graph supports dragging keys, double-clicking to add an interpolated key and right-clicking a key to remove it. The scalar parameter type also supports constants, ranges and a random interpolation between two curves. Color parameters can interpolate randomly between two gradients; vector curves keep separate normalized X/Y/Z channels.

Appearance configuration is shared by particles, trails and other geometry effects:

| Property | Default | Meaning |
| --- | --- | --- |
| color | opaque white gradient | Color over normalized lifetime |
| opacity | linear 1 to 0 | Alpha multiplier over lifetime |
| size | constant 1 | Size/width multiplier over lifetime |
| material / texture | null | Optional stable asset references |
| emission | 1 | Emissive strength |
| blend | Alpha | Alpha, Additive or Multiply |
| uv_scale | [1, 1] | Texture coordinate scaling |
| uv_scroll | [0, 0] | Texture movement per second |

## Particle Emitter tutorial

Preview a particle emitter and adjust its appearance. See [Create particles](/docs/guides/scene-effects/particles).

## Trail Renderer tutorial

Follow a moving object with a trail. See [Create a trail](/docs/guides/scene-effects/trails).

## Effect asset and composite tutorial

Combine effects and save a reusable asset. See [Reuse effects](/docs/guides/scene-effects/presets).

## All effect types

| # | Kind key | Intended behavior and setup |
| --- | --- | --- |
| 1 | Trail | Moving-object ribbon with bounded lifetime and point count |
| 2 | Particle | CPU particle emitter with emission, initialization, movement, appearance and collisions |
| 3 | Beam | Segmented beam/lightning between positions or scene targets |
| 4 | Shockwave | Expanding annulus aligned by its entity transform |
| 5 | MeshParticle | Particle simulation carrying a mesh asset for geometry rendering |
| 6 | Ribbon | Control-point ribbon or tube with spline subdivision |
| 7 | ForceField | Directional, attraction, repulsion, vortex or turbulence influence volume |
| 8 | CollisionVolume | Particle sphere, box, plane or cylinder interaction volume |
| 9 | ProjectileTracer | Velocity-driven visible streak |
| 10 | Fog | Localized depth-aware fog volume |
| 11 | Decal | Surface projection region with appearance configuration |
| 12 | Weather | Rain, Snow, Hail, Dust, Sand or Leaves using the particle infrastructure |
| 13 | WaterRipple | Bounded water disturbances, displaced grid/target surface, normals and wake foam |
| 14 | Wind | Global or local sampled wind influence |
| 15 | HeatHaze | Actual resolved-framebuffer UV distortion |
| 16 | LightShaft | Light scattering input linked to a light source |
| 17 | FoliageScatter | Deterministic decorative geometry distribution |
| 18 | Dissolve | Temporary target surface threshold and emissive edge modifier |
| 19 | AnimatedSurface | Temporary UV movement, color and emission modifier |
| 20 | LensFlare | Camera-projected flare ghosts and streak |
| 21 | LightPulse | Temporary light color/intensity animation; assign a light target |
| 22 | PostProcess | Priority-weighted global or local camera grading settings |
| 23 | Outline | Target object highlight; assign target entities |
| 24 | CameraShake | Additive render-camera translation and rotation impulse |
| 25 | ScreenFlash | Fading camera color overlay with vignette |
| 26 | ReflectionProbe | Authored local reflection influence and cubemap reference; see compatibility limits |

The [configuration reference](/docs/guides/scene-effects/configuration) lists the exact typed fields. A registered component does not establish support for every advanced rendering option: consult the limitations below before choosing an effect for production.

## Playback and scripting

Attach a Lua Object Component Script to an entity through **Programming → New Script**, then attach it in the Inspector. The `Effects` global extends the existing fade/flash/shake/pulse tween helpers. It does not replace them.

```lua
return {
  Start = function()
    Effects.create(nil, "Particle")
    Effects.configure(nil, {
      common = {looping = false, duration = 2.0},
      kind = {Particle = {rate = 0, bursts = {
        {time = 0, count = 50, probability = 1, cycles = 1, interval = 1}
      }}}
    })
    Effects.restart(nil)
  end
}
```

Run this on an entity that does not already have an effect. For a previously authored effect, omit `create`. `nil` means the script owner. Passing a real entity reference targets another object. Public signatures:

| Call | Result |
| --- | --- |
| Effects.types() | Array of supported, case-sensitive kind keys |
| Effects.create(entity, kind) | Creates the one effect component and returns its configuration |
| Effects.get(entity) | Configuration or null/nil |
| Effects.configure(entity, settings) | Validated nested configuration patch; returns new configuration |
| Effects.play/pause/resume/stop/restart/reset(entity) | Playback operation |
| Effects.dispose(entity) | Removes runtime state and the component |
| Effects.state(entity) | Playback state string or null/nil |
| Effects.instantiate(asset, parent, position) | Instantiated composite root entity UUID |
| Effects.spawn(asset, position, lifetime, parent) | Temporary group; positive explicit lifetime schedules group destruction |

JavaScript uses the same names and objects, with `null` instead of `nil`. Python also exposes the same `Effects` wrappers. Other generic-query adapters can use the existing `rustic.query` boundary, for example `{op:'effect_types'}`. Effect requests include `effect_create`, `effect_get`, `effect_configure`, `effect_control` and `effect_state`. Entity arguments in raw protocol requests must be stable UUIDs. Configuration uses the typed variant shape `kind: {Particle: {...}}`; unknown fields, unknown kinds and invalid values return errors before committing a scene mutation.

Runtime edits affect the live Play world. Stop Play to return to the authored scene. Use the Inspector and Save for persistent authoring. `dispose` removes the effect component, not its entity. Completion and particle birth/collision/death records are available in Rust `EffectFrame.events` and the existing Events service. Subscribe with `Events.connect(entity, "EffectCompleted", callback)` or `EffectBirth`, `EffectCollision` and `EffectDeath`; event arguments contain the world position vector. A composite root emits EffectCompleted once when its own timeline completes; its default duration includes child tails. Restarting or resetting begins a new completion cycle. `Effects.sampleWind(position, time, layers)` samples compatible wind at a position, using the supplied time in seconds for gust phase.

## Renderer compatibility and color management

Check pipelines, projection and cleanup when effects look different in Play. See [Effect rendering limits](/docs/guides/scene-effects/rendering).

## Projection, light and camera envelopes

See [Effect rendering limits](/docs/guides/scene-effects/rendering).

## Performance and cleanup

See [Effect rendering limits](/docs/guides/scene-effects/rendering).

## Showcase and troubleshooting

From the engine's `Engine/` directory:

```sh
cargo run -p engine-project --example scene_effects_showcase -- /tmp/rustic-effects-showcase
```

The generator creates a normal project with a checksummed scene, all 26 component types, moving trail behavior and all 35 preset assets. Open that project in Project Manager. Scene entities have numbered names corresponding to the table above. Select a section and change its configuration, save and reopen to check persistence. Replay a one-shot effect with Restart.

If no particles appear, check enabled, visible, auto-play, rate/bursts, lifetime, camera distance and the layer mask. If a trail is empty, check that emission is on and move the entity across two updates within its lifetime. Keep each move below the teleport distance. If a target effect has no result, choose a valid target of the appropriate component type. If a preset cannot load, inspect its version and validation error; do not remove a scene checksum to force-load corrupted content. If a graphical backend is unavailable, CPU/configuration tests cannot replace visual verification.
