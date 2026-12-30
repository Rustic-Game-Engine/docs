# Compose sequences

[Back to Use gameplay actions](/docs/guides/gameplay-actions).

`Sequence.new().call(fn)` queues a callback between steps; `.parallel({builder1,
builder2})` starts their sequences together and waits for the longest. `Timeline`
provides the same builder in every language. Do not replay a builder containing callbacks;
construct a new builder so it has new callback tokens. `.animation(object, clipName,
options?)` inserts clip playback as a sequence step.

## Predict when a callback runs

Suppose two branches begin together. One moves a door for two seconds and the other fades a light for half a second.

| Elapsed time | Door | Light | Next step |
| --- | --- | --- | --- |
| 0 s | Starts moving | Starts fading | Waiting |
| 0.5 s | Moving | Finished | Waiting |
| 2 s | Finished | Finished | Ready |

A callback after the parallel step waits for the door. Putting the fade after the move instead would take 2.5 seconds of scene time. See [sequence calls](/docs/api/sequence) for the builder methods.
