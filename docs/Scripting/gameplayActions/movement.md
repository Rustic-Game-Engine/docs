# Follow and orbit objects

[Back to Use gameplay actions](/docs/guides/gameplay-actions).

`Movement.lookAt`/`Camera.lookAt` sample the target orientation when starting.
`follow(object, target, duration, easing?, offset?)` re-reads the target position
each frame during its finite catch-up duration.
`orbit(object, center, radius, turns, duration, easing?)` circles in the local XZ
plane.

## Test a moving target

Put two objects several units apart. Start a follow action on the first and move the second sideways before the duration expires. The follower should change direction during the move. Move the target again after completion to check that the follower has stopped tracking it.

Use orbit for a turn around a center at a fixed radius. In a top view, X and Z span the circle. Look at the result from above if a side view makes the path look like a straight line. See [movement calls](/docs/api/movement) for each signature.
