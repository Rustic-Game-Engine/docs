# Apply visual effects

[Back to Use gameplay actions](/docs/guides/gameplay-actions).

`Effects.fade` animates Opacity, `flash` animates Color and returns it, and
`shake` applies a deterministic decaying position offset and restores the start.
Camera shake uses the same action. `Effects.pulse(object, scale, duration, easing?)`
scales out and returns.

## Check the last frame

Start with a visible object at rest. Test one effect at a time so another action cannot write to the same property.

| Effect | During playback | After normal completion |
| --- | --- | --- |
| Fade to zero | Opacity decreases | Invisible |
| Flash | Color changes | Original color |
| Shake | Position oscillates | Original position |
| Pulse | Scale changes | Original scale |

For a permanent size change, [animate the scale property](/docs/guides/gameplay-actions/properties).
