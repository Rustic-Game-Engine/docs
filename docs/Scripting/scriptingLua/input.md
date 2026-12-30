# Input

[Back to Lua 5.4](/docs/scripting/lua).

### What works in the editor's Play viewport

The editor forwards **held keys** to scripts while its Play viewport is hovered or
focused. Click the game view once if another panel has focus. The forwarded names
are `KeyW`, `KeyA`, `KeyS`, `KeyD`, `ArrowUp`, `ArrowDown`, `ArrowLeft`,
`ArrowRight`, `ShiftLeft`, and `ShiftRight`. Either physical Shift key sets both
Shift names because the editor currently receives a combined Shift modifier.
For these names, `rustic.key(name).held` is true while the key is held and false
after release or when the Play viewport loses keyboard focus. `axis` is `1` when
held and `0` otherwise.

The `rustic.key(name)` result also has `pressed` and `released` fields, but the
current Play bridge does **not** forward press/release edges. Those fields remain
false. `rustic.key_events()` returns an empty list, and
`rustic.any_key_pressed()` remains false. Named `rustic.input("action")` actions
remain inactive. Other names, including `Space`, `Escape`, `Digit1`, and function
keys, are not forwarded in embedded Play. The packaged desktop game sends the focused window's physical key names,
including `KeyW`, `Space`, `Digit1`, and `ShiftRight`. Use `rustic.key(name).held`
for movement in `FixedUpdate` and read `pressed`, `released`, and
`rustic.key_events()` in `Update`. Focus loss releases held keys. In **New Window** and **Standalone**, focus the native runtime window. It receives its own key events independently of the editor viewport.

### Mouse buttons and wheel

Attach this Lua object component to any object and start embedded Play, run the
packaged desktop executable, or open an HTML5 website build. Right-click
or scroll over the game image. The script logs the click or scroll direction.

```lua
return {
  Update = function()
    if Input.mouseButton("right").clicked then
      rustic.log("info", "Right click")
    end
    local wheel = Input.mouseWheel()
    if wheel.y ~= 0 then
      rustic.log("info", wheel.y > 0 and "Wheel up" or "Wheel down")
    end
  end
}
```

`Input.mouseButton(button)` reads `held`, `pressed`, `released`, and `clicked`
for `left`, `right`, `middle`, `back`, or `forward`. A click starts and ends in
the game view and does not require a target object. Use `Input.onClick` for
object picking. `Input.mouseWheel()` returns the frame's signed `x` and `y`
scroll deltas in line units. Positive values mean right and up, respectively.
Negative values mean left and down. Pixel-based scrolling uses 40 logical pixels
per line. Both methods report the same snapshot to each script during `Update`.
In website builds, the browser may reserve some hardware buttons for navigation.
Re-export with the updated editor if an older website build fails to report
button or wheel input.

### Controller buttons

Connect a controller, create a Lua 5.4 Object Component Script and attach it to a
movable object with **Inspector → + Add Component**. Paste this script, start
**Play** and click the game viewport. Hold the bottom face button (Xbox A or
PlayStation Cross) or W to move along negative Z. Release both to stop.

```lua
local forward = "South"
return {
  FixedUpdate = function(dt)
    if Gamepad.get_button(forward) or rustic.key("KeyW").held then
      local x, y, z = rustic.get_translation()
      rustic.set_translation(x, y, z - 4 * dt)
    end
  end
}
```

Change `forward` to rebind the button. Lua 5.4 and JavaScript expose
`Gamepad.get_button("South")` as a boolean. All adapters with a key API can
read the same held state by prefixing the position with `Gamepad`, as in
`rustic.key("GamepadSouth").held`. Names are case sensitive.

| Controls | Positions |
| --- | --- |
| Face | `South`, `East`, `West`, `North` |
| D-pad | `DPadUp`, `DPadDown`, `DPadLeft`, `DPadRight` |
| Shoulders | `LeftBumper`, `RightBumper`, `LeftTrigger`, `RightTrigger` |
| Stick clicks and menu | `LeftStick`, `RightStick`, `Select`, `Start` |

Embedded Play, the standalone game executable and web players combine connected
controllers. Triggers act as digital buttons. Packaged native games also send
press and release events through the key API. Embedded Play and web players
forward held state only. Analog motion and per-player selection are unavailable.
If a button stays false, check focus and the spelling. On the web, use HTTPS or
localhost, click the canvas and press a button to expose a standard-mapped pad.
Browser permissions can block access. Unknown or disconnected buttons read false.

### Copyable top-down controller

1. In the editor, create a **Lua 5.4** `.lua` **Object Component Script**. `.luau` uses a different adapter. If the file already exists, select the player object and attach it with **+ Add Component** in the Inspector.
2. Replace the script contents with the example below. Keep `return { ... }` and use `Start`, not `OnStart`.
3. Start **Play**, hover or click the game viewport, then hold WASD or an arrow key. Hold Shift to sprint. The Console should show both startup messages.

```lua
local WALK_SPEED = 4.0
local SPRINT_SPEED = 7.0
local PLAYER_HEIGHT = 1.0

local function held(primary, alternate)
  return rustic.key(primary).held or rustic.key(alternate).held
end

return {
  Start = function()
    print("Character ready - use WASD or arrow keys to move")
    warn("Movement controller is running")
  end,

  FixedUpdate = function(dt)
    local horizontal = 0
    local vertical = 0
    if held("KeyA", "ArrowLeft") then horizontal = horizontal - 1 end
    if held("KeyD", "ArrowRight") then horizontal = horizontal + 1 end
    if held("KeyW", "ArrowUp") then vertical = vertical - 1 end
    if held("KeyS", "ArrowDown") then vertical = vertical + 1 end

    if horizontal == 0 and vertical == 0 then return end

    local length = math.sqrt(horizontal * horizontal + vertical * vertical)
    local speed = WALK_SPEED
    if held("ShiftLeft", "ShiftRight") then speed = SPRINT_SPEED end
    local x, _, z = rustic.get_translation()
    rustic.set_translation(
      x + horizontal / length * speed * dt,
      PLAYER_HEIGHT,
      z + vertical / length * speed * dt
    )
  end,
}
```

This moves the **object carrying the component**, not a player object found by
name. Diagonal motion is normalized so it has the same speed as straight motion.
`PLAYER_HEIGHT` is applied when movement starts; change it to match your scene.
Make sure the active game camera can see the object and has enough room to show
the translation.

If the startup messages are missing, check that the file is `.lua`, the script is
attached and enabled, the callback is named `Start`, and Play actually started.
If messages appear but movement does not, use the editor's embedded Play viewport,
hover or click it, and try `KeyW` first. Check the Console for a script error: a
failing callback is disabled until the script is fixed and reloaded or Play restarts.
