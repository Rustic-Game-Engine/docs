# Tween script values

[Back to Use gameplay actions](/docs/guides/gameplay-actions).

The core interpolates scalars, vectors, and rotations. Callback tweening applies
those values to your own gameplay or UI state:

Follow [Set up gameplay actions](/docs/guides/gameplay-actions/setup) before running this Lua example.

```lua
return { Start = function()
  Tween.value(0, 100, 2, function(value)
    rustic.log("info", tostring(value))
  end, Ease.OutQuad)
end }
```

Read the Console during Play. With an unscaled clock, expect values near 75 after one second and 100 at completion. Frame times determine the intermediate samples. The cube stays still because the callback only logs the value. To move it, [animate an entity property](/docs/guides/gameplay-actions/properties).
