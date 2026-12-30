# Control the scene clock

[Back to Use gameplay actions](/docs/guides/gameplay-actions).

The play scene advances actions once per frame using actual elapsed seconds,
independent of script count and omitted `Update` callbacks. Play pause freezes the
runtime; Stop discards its state. `Clock.timeScale(0.5)` slows actions, clip source clocks, physics and audio playback.
`Clock.pause()` / `resume()` pause the scene clock while leaving script callbacks
available to resume it. Per-operation pause freezes just that action. Audio voice
pause freezes its source cursor independently.

## Choose a pause control

| Goal | What can still run | How to continue |
| --- | --- | --- |
| Inspect a frozen game in the editor | Editor controls | Resume Play from the editor |
| Freeze scene time while handling a menu | Script callbacks | Call `Clock.resume()` from the menu handler |
| Hold one animation | Unrelated actions | Resume its [operation handle](/docs/guides/gameplay-actions/operation-handles) |
| Silence one playing voice temporarily | Scene actions and other voices | Resume that voice |

A scene-time delay cannot expire while the scene clock is paused. Use a separate input or menu event to resume it.
