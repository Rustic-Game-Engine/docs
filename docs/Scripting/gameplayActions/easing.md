# Choose easing curves

[Back to Use gameplay actions](/docs/guides/gameplay-actions).

`Ease.Linear` is the default. The other families are Sine, Quad, Cubic, Quart,
Quint, Expo, Circ, Back, Elastic, and Bounce, each with `In`, `Out`, and `InOut`
prefixes (`Ease.InOutSine`, `Ease.OutBounce`, etc.). Every time-based action uses
the same core curves. Back/Elastic can overshoot numeric, vector, and quaternion progress. Path
parameters, opacity, and color are bounded by their backend contracts.

## Compare at half time

For a two-second move from X = 0 to X = 10, set [elapsed time](/docs/api/ease#curve-preview) to 50%. Linear reaches X = 5 after one second. InQuad has covered 25% of the distance and reaches X = 2.5. OutQuad has covered 75% and reaches X = 7.5. All three arrive together.

Change the [duration or speed](/docs/guides/gameplay-actions/timing) to move the finish time. Change easing to move more of the distance near the beginning or end.
