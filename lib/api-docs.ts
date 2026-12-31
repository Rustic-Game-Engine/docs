type Parameter = { name: string; type: string; required: boolean; description: string };
type ApiDoc = { title: string; summary: string; when: string; calls: string[]; parameters: Parameter[]; returns: string; examples: Record<string, string>; notes?: string[] };

const languages = ["Lua 5.4", "JavaScript", "Python", "C++", "C#", "Luau", "C", "Java", "PHP", "HTML / inline JS"];
const protocolNote = "Every gameplay language calls the engine-owned API. Rustic supplies SDKs and dispatches callbacks; scripts do not parse requests or serialize responses. See the language guide for complete setup and callback registration.";
const p = (name: string, type: string, required: boolean, description: string): Parameter => ({ name, type, required, description });

const docs: Record<string, ApiDoc> = {
  gameplay: {
    title: "Shared gameplay actions (API 1.1)", summary: "Shared easing, tweens, movement, clip and procedural animation, timelines, timers, paths, cameras, physics, effects, audio and signals in all ten script types.",
    when: "Start an action during Start or an event callback. The scene advances it once per frame, even if the behavior has no Update function. Follow [Use gameplay actions](/docs/guides/gameplay-actions) for attachment, complete signatures and backend limits.",
    calls: ["game.scene.Scene.Object:tween / moveTo / playAnimation (native member syntax outside Lua/Luau)", "game.rustic:after / lerp / pause", "game.rustic.files.ExplorerPath:play / loadAnimation / add / setSkyTexture", "Tween.to / move / rotate / scale / value", "Movement.move / moveTo / rotateTo / lookAt / follow / orbit", "Animation.play / blend / transition / register / addMarker / value / ik", "Sequence / Timeline: move / to / wait / call / animation / parallel / play", "Timer.after / every", "Smooth / Interpolation: lerp / slerp / inverseLerp / remap / smoothDamp", "Path.create / follow", "Camera.moveTo / zoom / lookAt / follow / orbit / shake / transition", "Physics.raycast / sphereCast / overlap / force / impulse / explosion / knockback / launch", "Effects.fade / flash / shake / pulse", "Audio.get_output_devices / get_input_devices / set_output_device / set_input_device / load / play / playAt / fadeIn / fadeOut / crossfade / volume / pitch", "rustic.game:startRecording / stopRecording / startHotMic / stopHotMic", "Events.on / once / emit / connect / disconnect", "Clock.timeScale / pause / resume", "handle.state / pause / resume / cancel / reverse / onFinished"],
    parameters: [p("entity", "stable entity ID / resolved path", true, "Transform target; use an anchored Part to avoid competing gravity."), p("duration", "finite non-negative seconds", true, "Time to completion. Movement and tween helpers also provide duration or speed options."), p("easing", "Ease identifier", false, "Linear by default; all 31 shared curves are available.")],
    returns: "An operation handle. Completion is queued during Update. Cancellation and destroyed targets do not invoke completion.",
    examples: {
      "Lua 5.4": "return { Start=function()\n  Tween.move(rustic.entity_id(),Vector3(10,0,0),2,Ease.OutCubic)\n    .onFinished(function() print('done') end)\nend }",
      JavaScript: "globalThis.behavior={Start(){\n  Tween.move(rustic.entity_id(),[10,0,0],2,Ease.OutCubic)\n    .onFinished(()=>print('done'));\n}};",
      Python: "from rustic import rustic,run,Tween,Ease\ndef on_start():\n    Tween.move(None,[10,0,0],2,Ease.OutCubic)\nrun(globals())",
      "C++": "// In on_start:\nTween::move(rustic.entity_id(),{10,0,0},2,Ease::OutCubic);",
      "C#": "// In on_start, with using static Rustic:\nTween.move(rustic.entity_id(),new double[]{10,0,0},2,Ease.OutCubic);",
      Luau: "return {Start=function()\n  Tween.move(rustic.entity_id(),Vector3(10,0,0),2,Ease.OutCubic)\nend}",
      C: "// In on_start, NULL means no completion callback:\nTween.move(rustic.entity_id(),(RusticVector3){10,0,0},2,Ease.OutCubic,NULL);",
      Java: "// Inside a Rustic subclass on_start callback:\nTween.move(rustic.entity_id(),new double[]{10,0,0},2,Ease.OutCubic);",
      PHP: "// Inside an on_start function with global $rustic:\nTween::move($rustic->entity_id(),[10,0,0],2,Ease::OutCubic);",
      "HTML / inline JS": "globalThis.behavior={Start(){\n  Tween.move(rustic.entity_id(),[10,0,0],2,Ease.OutCubic);\n}};",
    },
    notes: ["Use the [canonical API paths](/docs/guides/api-paths) in all ten script types: scene receivers supply the target object, global calls use game.rustic, and file receivers supply the Explorer source. Existing table APIs remain compatible.", "Targets use local Position, Scale/Size, quaternion Rotation, Color, Opacity, perspective Fov in radians, or voice Volume/Pitch. Value callbacks animate script or UI state.", "Imported glTF/GLB/FBX clips retain source timing, inverse binds and skin weights. Physics uses oriented primitive boxes, Coulomb friction and unit mass; overlap searches use conservative world AABBs. Windows has device audio output; other platforms mix headlessly. See the guide for full signatures and backend limits.", "Operations and subscriptions clean up with their owner, scene, or reload. Failed reload retains previous operations. Callback exceptions disable the owner."]
  },
  entity: {
    title: "Entity & time API", summary: "Identify the behavior owner and read engine-supplied frame intervals.",
    when: "Read the entity ID when another system needs a stable reference to this owner. Use `delta_time` with `Update` for frame-rate-independent presentation and `fixed_delta_time` with `FixedUpdate` for simulation.",
    calls: ["rustic.entity_id()", "rustic.delta_time()", "rustic.fixed_delta_time()"], parameters: [],
    returns: "The ID is a stable string. Time values are finite seconds.",
    examples: {
      "Lua 5.4": "local id = rustic.entity_id()\nlocal dt = rustic.delta_time()\nlocal fixedDt = rustic.fixed_delta_time()",
      JavaScript: "const id = rustic.entity_id();\nconst dt = rustic.delta_time();\nconst fixedDt = rustic.fixed_delta_time();",
      Python: "entity_id = rustic.entity_id()\ndt = rustic.delta_time()\nfixed_dt = rustic.fixed_delta_time()",
      "C++": "std::string id = rustic.entity_id();\ndouble dt = rustic.delta_time();\ndouble fixedDt = rustic.fixed_delta_time();",
      "C#": "string id = rustic.entity_id();\ndouble dt = rustic.delta_time();\ndouble fixedDt = rustic.fixed_delta_time();",
      Luau: "local id = rustic.entity_id()\nlocal dt = rustic.delta_time()",
      C: "const char *id = rustic.entity_id();\ndouble dt = rustic.delta_time();",
      Java: "String id = rustic.entity_id();\ndouble dt = rustic.delta_time();",
      PHP: "$id = $rustic->entity_id();\n$dt = $rustic->delta_time();",
      "HTML / inline JS": "const id = rustic.entity_id();\nconst dt = rustic.delta_time();",
    }, notes: [protocolNote],
  },
  transforms: {
    title: "Transform API", summary: "Read or change a local translation for the behavior owner.",
    when: "Read before applying relative movement. Write from `Update` for presentation movement or `FixedUpdate` for simulation movement. Do not rewrite an unchanged position every frame.",
    calls: ["rustic.get_translation()", "rustic.set_translation(x, y, z)"],
    parameters: [p("x", "finite number", true, "Local X relative to the parent."), p("y", "finite number", true, "Local Y relative to the parent."), p("z", "finite number", true, "Local Z relative to the parent.")],
    returns: "Get returns three numbers. Set returns no entity value. Lua applies the host write immediately; JavaScript/Web defer it until callback completion or a subsequent canonical scene-target resolution; external SDKs commit at the response or a synchronous query flush. See [execution behavior](/docs/guides/scripting#when-mutations-take-effect).",
    examples: {
      "Lua 5.4": "local x, y, z = rustic.get_translation()\nrustic.set_translation(x + 1, y, z)",
      JavaScript: "const [x, y, z] = rustic.get_translation();\nrustic.set_translation(x + 1, y, z);",
      Python: "x, y, z = rustic.get_translation()\nrustic.set_translation(x + 1, y, z)",
      "C++": "auto pos = rustic.get_translation();\nrustic.set_translation(pos.x + 1.0, pos.y, pos.z);",
      "C#": "double[] pos = rustic.get_translation();\nrustic.set_translation(pos[0] + 1, pos[1], pos[2]);",
      Luau: "local x,y,z = rustic.get_translation()\nrustic.set_translation(x+1,y,z)",
      C: "RusticVector3 p = rustic.get_translation();\nrustic.set_translation(p.x+1,p.y,p.z);",
      Java: "double[] p = rustic.get_translation();\nrustic.set_translation(p[0]+1,p[1],p[2]);",
      PHP: "[$x,$y,$z] = $rustic->get_translation();\n$rustic->set_translation($x+1,$y,$z);",
      "HTML / inline JS": "const [x, y, z] = rustic.get_translation();\nrustic.set_translation(x + 1, y, z);",
    }, notes: ["NaN and infinity are rejected.", protocolNote],
  },
  properties: {
    title: "Public property API", summary: "Read and update typed properties declared for this behavior.",
    when: "Use properties for designer-configurable values such as speed, health, and damage. Read at setup or when needed; write only when gameplay changes the value.",
    calls: ["rustic.get_property(name)", "rustic.set_property(name, value)"],
    parameters: [p("name", "string", true, "Exact declared property name."), p("value", "EngineValue", true, "Value matching the property's existing type.")],
    returns: "Get returns the stored value. Set cannot create a missing property. Its write timing follows the [runtime execution rules](/docs/guides/scripting#when-mutations-take-effect).",
    examples: {
      "Lua 5.4": "local health = rustic.get_property('health')\nrustic.set_property('health', health - 10)",
      JavaScript: "const health = rustic.get_property('health');\nrustic.set_property('health', health - 10);",
      Python: "health = rustic.get_property('health')\nrustic.set_property('health', health - 10)",
      "C++": "double health = rustic.get_property(\"health\").number();\nrustic.set_property(\"health\", RusticValue{health - 10});",
      "C#": "long health = (long)rustic.get_property(\"health\")!;\nrustic.set_property(\"health\",health-10);",
      Luau: "local health = rustic.get_property('health')\nrustic.set_property('health',health-10)",
      C: "RusticValue health = rustic.get_property(\"health\");\nhealth.integer -= 10;\nrustic.set_property(\"health\",health);",
      Java: "long health = ((Number)rustic.get_property(\"health\")).longValue();\nrustic.set_property(\"health\",health-10);",
      PHP: "$health = $rustic->get_property(\"health\");\n$rustic->set_property(\"health\",$health-10);",
      "HTML / inline JS": "const health = rustic.get_property('health');\nrustic.set_property('health', health - 10);",
    }, notes: ["Unknown names and type changes are rejected. Boundary values are booleans, integers, finite numbers, strings, vectors, and optional entity IDs.", protocolNote],
  },
  attributes: {
    title: "Built-in attribute API", summary: "Read or edit engine-owned attributes on the behavior entity or a named scene object.",
    when: "Use attributes for built-in entity state. Prefer `set_translation` for Position and `set_enabled` for Enabled when those dedicated calls better express intent.",
    calls: ["game.scene.Scene.Root.Child:EditAttribute(name, value) — native member syntax outside Lua/Luau", "rustic.get_attribute(name)", "rustic.edit_attribute(name, value)", "rustic.game.Scene.Root.Child.EditAttribute(name, value)", "rustic.edit_object_attribute(source, name, value)", "rustic.game.Scene.Root.Child:GetAttribute(name)", "rustic.get_object_attribute(source, name)"],
    parameters: [p("source", "string", true, "Stable entity ID or full rustic.game.Scene.Root.Child path for object helpers."), p("name", "string", true, "Name, Position, Size, Color (RGB), CanTouch, CanCollide, DoubleSided (boolean), Anchored, Friction (number, 0..10), Weight (tonnes, 0.001..10000000), Buoyancy (0..100), COM and COG (local XYZ vectors), MeshProxy (boolean), Reflection (number, 0..1), EditableMesh or EditableMeshTextures (JSON strings), or Parent."), p("value", "attribute-specific", true, "Value matching the attribute type.")],
    returns: "Get returns the current value. Edit validates a typed mutation; [write timing depends on the runtime](/docs/guides/scripting#when-mutations-take-effect).",
    examples: {
      "Lua 5.4": "local name = rustic.get_attribute('Name')\nrustic.edit_attribute('Color', {1, .5, 0})",
      JavaScript: "const name = rustic.get_attribute('Name');\nrustic.edit_attribute('Color', [1, .5, 0]);",
      Python: "name = rustic.get_attribute('Name')\nrustic.edit_attribute('Color', [1, .5, 0])",
      "C++": "auto name = rustic.get_attribute(\"Name\");\nrustic.edit_attribute(\"Color\", RusticValue::Array{1.0, .5, 0.0});",
      "C#": "string? name = (string?)rustic.get_attribute(\"Name\");\nrustic.edit_attribute(\"Color\",new double[]{1,.5,0});",
      Luau: "local name = rustic.get_attribute('Name')\nrustic.edit_attribute('Color',{1,.5,0})",
      C: "RusticValue name = rustic.get_attribute(\"Name\");\nrustic.edit_attribute(\"Color\",(RusticValue){.type=RUSTIC_VECTOR,.vector={1,.5,0},.length=3});",
      Java: "String name = (String)rustic.get_attribute(\"Name\");\nrustic.edit_attribute(\"Color\",new double[]{1,.5,0});",
      PHP: "$name = $rustic->get_attribute(\"Name\");\n$rustic->edit_attribute(\"Color\",[1,.5,0]);",
      "HTML / inline JS": "const name = rustic.get_attribute('Name');\nrustic.edit_attribute('Color', [1, .5, 0]);",
    }, notes: ["JavaScript components can use rustic.getEditableMesh(), rustic.setEditableMesh(mesh), rustic.getEditableMeshTextures() and rustic.setEditableMeshTextures(surface). See [editable meshes and textures](/docs/guides/editor/surface-textures) for geometry limits and a working example.", "DoubleSided defaults to false; true renders both inside and outside faces of primitives and imported meshes in editor and game views, without changing collision geometry. In Play, unanchored built-in primitives fall under gravity; CanCollide enables solid box response only when both objects enable it. Anchored prevents physics movement and clears velocity on the next fixed tick. CanTouch enables object clicks, touchscreen taps and collision subscriptions when both bodies allow touch; it does not affect solid response. Friction defaults to 0.5 and accepts finite coefficients from 0 through 10. See [Touchscreen input and object clicks](/docs/api/touch-input). Imported meshes do not simulate yet. See the Basic physics guide for setup and limits. Unknown attributes and type changes are rejected. Parent accepts a stable entity ID or null. Target another object with rustic.game.Scene.Root.Child:EditAttribute in Lua, native member calls in JavaScript/Python/C#/PHP, C++ subscripts, or an edit_attribute protocol command containing source. See [Edit scene objects](/docs/guides/scene-objects) for setup, native calls in every language, and runtime limits.", protocolNote],
  },
  input: {
    title: "Input API", summary: "Read keyboard, controller, mouse, touch and object click input.",
    when: "Read `rustic.key(name).held` in `FixedUpdate` for movement. Use `rustic.key('GamepadSouth').held` for the bottom face button. Lua 5.4 and JavaScript also expose `Gamepad.get_button('South')`. Query keyboard edges, mouse clicks and wheel deltas in `Update`. Use Input touch and object click subscriptions in Start.",
    calls: ["Gamepad.get_button(button)", "rustic.input(action)", "rustic.key(key)", "rustic.key_events()", "rustic.any_key_pressed()", "Input.mouseButton(button)", "Input.mouseWheel()", "Input.touches()", "Input.touchEvents()", "Input.clicks(object?)", "Input.onClick(object, callback)", "Input.onTouchStart(callback)", "Input.onTouchMove(callback)", "Input.onTouchEnd(callback)", "Input.onTouchCancel(callback)"],
    parameters: [p("action", "string", true, "Configured action name; currently returns an inactive state."), p("key", "string", true, "A physical key name such as KeyW, Space, or ArrowUp."), p("button", "string", true, "For Gamepad.get_button use a position like South or DPadUp. Mouse buttons are left, right, middle, back or forward.")],
    returns: "Gamepad.get_button returns true while any connected controller holds that button. Key reads return `{ pressed, released, held, axis }`. Packaged desktop games also report press and release edges and ordered key events. Input.mouseButton() returns {pressed, released, held, clicked}. Input.mouseWheel() returns signed {x, y} scroll deltas in line units. Positive x means right and positive y means up. Input.touches() and Input.touchEvents() return contact/event arrays; Input.clicks() returns {entity, pointer, point} records. Input subscriptions return disconnectable Events connections and callbacks receive (id, [x,y,0], device, pressure).",
    examples: {
      "Lua 5.4": "if rustic.key('KeyW').held then\n  print('forward key is held')\nend\nlocal touches = Input.touches()",
      JavaScript: "if (rustic.key('KeyW').held) console.debug('forward key is held');\nconst touches = Input.touches();",
      Python: "from rustic import Input\nheld = rustic.key(\"KeyW\")[\"held\"]\ntouches = Input.touches()",
      "C++": "RusticActionState forward=rustic.key(\"KeyW\");\nif (forward.held) rustic.log(\"debug\", \"moving\");\nauto touches = Input::touches();",
      "C#": "bool held = rustic.key(\"KeyW\").held;\nvar touches = Rustic.Input.touches();",
      Luau: "if rustic.key('KeyW').held then rustic.log('info','moving') end\nlocal touches = Input.touches()",
      C: "bool held = rustic.key(\"KeyW\").held;\nRusticPointerEvents touches = Input.touches();",
      Java: "boolean held = rustic.key(\"KeyW\").held;\nObject touches = Input.touches();",
      PHP: "$held = $rustic->key(\"KeyW\")[\"held\"];\n$touches = Input::touches();",
      "HTML / inline JS": "if (rustic.key('KeyW').held) console.debug('forward key is held');\nconst touches = Input.touches();",
    }, notes: ["For multi-touch contacts and CanTouch-gated object click subscriptions, see [Touchscreen input and object clicks](/docs/api/touch-input), including setup, callbacks and native binding signatures. Read pointer snapshots in Update. The embedded Play viewport forwards held KeyW, KeyA, KeyS, KeyD, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, ShiftLeft, and ShiftRight. Controller keys work in embedded Play, packaged games and web players. Mouse button and wheel queries work in embedded Play and packaged desktop games. Start a click over the game image and release inside it. Focus the packaged game window for keyboard input. New Window and Standalone collect native events from the focused game window. Follow the [Lua controller guide](/docs/scripting/lua/input) for attachment steps, a complete example, and troubleshooting.", protocolNote],
  },
  logging: {
    title: "Logging API", summary: "Send a bounded diagnostic message to the live game console.",
    when: "Log lifecycle transitions and recoverable errors. Avoid per-frame logging outside short debugging sessions because bounded queues can drop excessive output.",
    calls: ["rustic.log(level, message)", "print(...) — native bindings use rustic.print(message)", "warn(...) — native bindings use rustic.warn(message)"],
    parameters: [p("level", "string", true, "debug, info, warn, or error."), p("message", "string", true, "Human-readable diagnostic text.")],
    returns: "No value. The message is queued for the bounded console sink.",
    examples: simpleMutationExamples("rustic.log('info', 'player spawned')", "rustic.log(\"info\", \"player spawned\");"),
    notes: ["In Lua and JavaScript, print(...) writes an info entry and warn(...) writes a warning entry to the Rustic Console. Lua separates multiple arguments with tabs; JavaScript separates them with spaces. Use rustic.log for an explicit level. External programs must not print diagnostics to stdout; stdout is reserved for protocol responses.", protocolNote],
  },
  enabled: {
    title: "Enabled state API", summary: "Change enabled state for the behavior owner.",
    when: "Disable an entity when its behavior should stop after the current callback. Re-enable it from a controlling behavior or editor action. Use a local boolean instead when the entity should remain active.",
    calls: ["rustic.set_enabled(enabled)"], parameters: [p("enabled", "boolean", true, "True to enable; false to disable.")],
    returns: "No value. Lua updates host state directly; JavaScript/Web and external SDKs use their command boundary. The scheduler observes the resulting enabled state for lifecycle transitions. See [execution behavior](/docs/guides/scripting#when-mutations-take-effect).",
    examples: simpleMutationExamples("rustic.set_enabled(false)", "rustic.set_enabled(false);"), notes: [protocolNote],
  },
  "scene-lifecycle": {
    "title": "Scene lifecycle API",
    "summary": "Load, unload and switch scenes explicitly from every supported scripting language. Only loaded scene worlds stay resident.",
    "when": "Save Menu and Level as distinct scene documents, with Level at scene/level.scene. Put one example inside a generated Start/on_start callback, preferably a Global Startup Script, set Menu as the start scene, then press Play. Keep the language template imports and callback registration. See [Load, unload and switch scenes](/docs/guides/scene-lifecycle) for exact setup, memory lifetime and errors.",
    "calls": [
        "game.scene.load(path)",
        "game.scene.unload(scene)",
        "game.scene.switchTo(scene)",
        "game.scene.isLoaded(scene)",
        "game.scene.getLoaded()",
        "game.scene.getActive()"
    ],
    "parameters": [
        {
            "name": "path",
            "type": "relative project path",
            "required": true,
            "description": "A saved scene file in the Play snapshot, such as scene/level.scene. Parent traversal and paths outside the snapshot are rejected."
        },
        {
            "name": "scene",
            "type": "document name string",
            "required": true,
            "description": "Document name; switchTo also accepts a relative file path and tries to load a missing destination. Names are case-sensitive. Automatic name discovery searches scene/ and scenes/ and requires an unambiguous valid document."
        }
    ],
    "returns": "load returns the document name; isLoaded returns a boolean; getLoaded returns loaded names in sorted order; getActive returns the selected name or nil/null/None. switchTo and unload return no value. C uses RusticList for getLoaded; C++ returns a RusticValue array and a nullable RusticValue for getActive. Calls update membership/selection immediately; scene activation, teardown and final release happen after the current callback batch.",
    "examples": {
        "Lua 5.4": "local level = game.scene.load('scene/level.scene')\nassert(game.scene.isLoaded(level))\ngame.scene.switchTo(level)\ngame.scene.unload('Menu')\nprint(game.scene.getActive(), #game.scene.getLoaded())",
        "JavaScript": "const level = game.scene.load('scene/level.scene');\ngame.scene.switchTo(level);\ngame.scene.unload('Menu');\nprint(game.scene.getActive(), game.scene.getLoaded());",
        "Python": "from rustic import game\nlevel = game.scene.load('scene/level.scene')\ngame.scene.switchTo(level)\ngame.scene.unload('Menu')\nassert game.scene.isLoaded(level)",
        "C++": "auto level = game.scene.load(\"scene/level.scene\");\ngame.scene.switchTo(level);\ngame.scene.unload(\"Menu\");\nif (!game.scene.isLoaded(level)) throw std::runtime_error(\"Level missing\");",
        "C#": "var level = game.scene.load(\"scene/level.scene\");\ngame.scene.switchTo(level);\ngame.scene.unload(\"Menu\");\nif (!game.scene.isLoaded(level)) throw new System.Exception(\"Level missing\");",
        "Luau": "local level = game.scene.load('scene/level.scene')\ngame.scene.switchTo(level)\ngame.scene.unload('Menu')\nassert(game.scene.isLoaded(level))",
        "C": "const char *level = Game.scene.load(\"scene/level.scene\");\nGame.scene.switchTo(level);\nGame.scene.unload(\"Menu\");\nif (!Game.scene.isLoaded(level)) r_fail(\"Level missing\");",
        "Java": "String level = game.scene.load(\"scene/level.scene\");\ngame.scene.switchTo(level);\ngame.scene.unload(\"Menu\");\nif (!game.scene.isLoaded(level)) throw new RuntimeException(\"Level missing\");",
        "PHP": "global $game;\n$level = $game->scene->load(\"scene/level.scene\");\n$game->scene->switchTo($level);\n$game->scene->unload(\"Menu\");\nif (!$game->scene->isLoaded($level)) throw new Exception(\"Level missing\");",
        "HTML / inline JS": "const level = game.scene.load('scene/level.scene');\ngame.scene.switchTo(level);\ngame.scene.unload('Menu');\nif (!game.scene.isLoaded(level)) throw Error('Level missing');"
    },
    "notes": [
        "Loading creates a world without selecting it. Scene/object startup scripts run on first activation. Explicitly loaded scenes retain state and pause while undisplayed. A scene opened in a [secondary native window](/docs/api/game-windows) ticks and renders while the main scene stays selected. Switching back to those scenes does not rerun Start. switchTo automatically loads missing destinations by name or path, and switching away releases scenes loaded this way. Switching to the same scene preserves it.",
        "Unloading discards unsaved runtime state, destroys scene/object script instances and releases world, physics, audio and capture state. No unloaded scene cache is retained. Global scripts survive and can load/select a scene when none is active. Shared renderer/asset caches have their own lifetime.",
        "A missing or ambiguous saved destination, duplicate loads, unknown unloads, invalid or incompatible files and checksum failures raise errors. Failed load/switch operations preserve the selection. Loading never silently recovers a backup. Lifecycle mutations are unavailable during final Play teardown.",
        "The example requires Menu to be the initially open document name. Save Level before starting Play. Scene files are staged from the configured scenes folder and from scene/ and scenes/. C uses Game.scene; PHP uses $game->scene. CSS is styling only; HTML uses inline JavaScript."
    ]
},
  "startup-loading": {
    title: "Startup loading API",
    summary: "Preload scenes, script source and assets, then signal the engine to open the start scene.",
    when: "Assign a loading scene in the project settings and attach a Scene Startup Script. The examples request a half-second countdown. See the [scene lifecycle guide](/docs/guides/scene-lifecycle#startup-loading-screen) for setup and troubleshooting.",
    calls: ["Game.loading.timeLeft()", "Game.loading.loadScene(path)", "Game.loading.loadScript(path)", "Game.loading.loadAsset(path)", "Game.loading.finish(delay)"],
    parameters: [
      p("path", "project-relative string", true, "A saved scene, a registered script, or an importable file under assets/."),
      p("delay", "finite nonnegative seconds", false, "Defaults to zero. Pass 0.0 explicitly in C.")
    ],
    returns: "timeLeft returns the scheduled delay remaining, or nil/null/None before it is scheduled. C returns a nullable RusticValue. loadScene returns the scene name. loadScript and loadAsset return true on success. finish returns true when it first schedules the handoff.",
    examples: {
      "Lua 5.4": "return { Start = function() Game.loading.finish(0.5) end }",
      JavaScript: "globalThis.behavior = { Start() { Game.loading.finish(0.5); } };",
      Python: "from rustic import Game, run\ndef on_start():\n    Game.loading.finish(0.5)\nrun(globals())",
      "C++": "void start() { Game.loading.finish(0.5); }",
      "C#": "// In on_start, with using static Rustic:\nGame.loading.finish(0.5);",
      Luau: "return { Start = function() Game.loading.finish(0.5) end }",
      C: "void start(void) { Game.loading.finish(0.5); }",
      Java: "// In on_start in a Rustic subclass:\nGame.loading.finish(0.5);",
      PHP: "function on_start() { global $Game; $Game->loading->finish(0.5); }",
      "HTML / inline JS": "globalThis.behavior = { Start() { Game.loading.finish(0.5); } };",
    },
    notes: ["Preloads run synchronously. The countdown measures the requested delay in game frame time. The start scene is loaded by the engine at handoff.", "The loading scene is unloaded before global and start-scene callbacks run. A loaded secondary scene remains inactive until switched to.", protocolNote],
  },
  environment: {
    title: "Scene environment API", summary: "Read and update the loaded scene’s sky, volumetric clouds, ambient light, sun light and haze settings in every scripting language.",
    when: "Call during Start or a later gameplay callback. Attach a scene startup or object component script, and enable clouds with clouds_enabled. To use a panorama, copy it into the project before Play and enable the custom environment. See [Sky & atmosphere](/docs/guides/scene-environment) for setup and accepted values.",
    calls: ["Game.scene.getEnvironment()", "Game.scene.setEnvironment(settings)", "Game.scene.setSkyTexture(path)", "C: Game.scene.getEnvironment(field) / setEnvironment(field, value)"],
    parameters: [p("settings", "partial settings object", true, "For object-based setters, terrain_edit accepts x, z and optional radius, height, raise, material, replace, depth, source, density and drag. Include y to target voxel samples, with optional cube and action (add, subtract, paint, replace, grow, erode, smooth or hollow). With y and no solid action, depth sets volume fill (0–1), source sets signed cubic metres per second per cell and budget limits emitted or drained volume per cell. Omit budget for continuous flow. The result includes terrain_sample. Other fields include enabled, sky_image, sky_color, rotation_degrees, exposure, ambient_color, ambient_intensity, sun_color, sun_intensity, sun_direction, haze_color, haze_density, haze_start, hdri_intensity (0–20), scattering (0–1), sky_hidden, sky_procedural, clouds_enabled, cloud_coverage, cloud_density, cloud_altitude, cloud_thickness, cloud_scale. The time object accepts enabled, start_hour, cycle_seconds, sky_turns_per_day, night_image, sunrise_image and sunset_image. Omitted fields retain current values."), p("path", "project-relative string", true, "2:1 HDR, PNG, JPEG or TGA panorama present in the play snapshot. Empty clears the image."), p("field", "setting name (C)", true, "C reads/writes one typed field per call.")],
    returns: "Live settings as a fresh object. Partial updates validate and commit atomically and return the resulting settings; C reads return RusticValue and C setters return void.",
    examples: {
      "Lua 5.4": "Game.scene.setEnvironment({enabled=true,sun_intensity=1})\nGame.scene.setSkyTexture('assets/skies/day.hdr')\nprint(Game.scene.getEnvironment().sky_image)",
      JavaScript: "Game.scene.setEnvironment({enabled:true,sun_intensity:1});\nGame.scene.setSkyTexture('assets/skies/day.hdr');\nprint(Game.scene.getEnvironment().sky_image);",
      Python: "from rustic import Game, rustic\nGame.scene.setEnvironment({'enabled':True,'sun_intensity':1})\nGame.scene.setSkyTexture('assets/skies/day.hdr')\nrustic.log('info', Game.scene.getEnvironment()['sky_image'])",
      "C++": 'Game.scene.setEnvironment({{"enabled",true},{"sun_intensity",1.0}});\nGame.scene.setSkyTexture("assets/skies/day.hdr");\nauto sky=Game.scene.getEnvironment().at("sky_image").string();',
      "C#": 'Game.scene.setEnvironment(new {enabled=true,sun_intensity=1});\nGame.scene.setSkyTexture("assets/skies/day.hdr");\nvar sky=Game.scene.getEnvironment().GetProperty("sky_image").GetString();',
      Luau: "Game.scene.setEnvironment({enabled=true,sun_intensity=1})\nGame.scene.setSkyTexture('assets/skies/day.hdr')\nprint(Game.scene.getEnvironment().sky_image)",
      C: 'Game.scene.setEnvironment("enabled",(RusticValue){.type=RUSTIC_BOOL,.boolean=true});\nGame.scene.setEnvironment("sun_intensity",(RusticValue){.type=RUSTIC_NUMBER,.number=1});\nGame.scene.setSkyTexture("assets/skies/day.hdr");\nRusticValue sky=Game.scene.getEnvironment("sky_image");',
      Java: 'Game.scene.setEnvironment(java.util.Map.of("enabled",true,"sun_intensity",1));\nGame.scene.setSkyTexture("assets/skies/day.hdr");\nvar env=(java.util.Map<?,?>)Game.scene.getEnvironment();',
      PHP: 'global $Game;\n$Game->scene->setEnvironment(["enabled"=>true,"sun_intensity"=>1]);\n$Game->scene->setSkyTexture("assets/skies/day.hdr");\n$sky=$Game->scene->getEnvironment()["sky_image"];',
      "HTML / inline JS": "Game.scene.setEnvironment({enabled:true,sun_intensity:1});\nGame.scene.setSkyTexture('assets/skies/day.hdr');\nprint(Game.scene.getEnvironment().sky_image);",
    },
    notes: ["Unknown settings and invalid values raise errors without mutating the environment. Exposure accepts -20 to 20. Cloud coverage accepts 0 to 1 and density accepts 0 to 4. Use the Inspector or see the settings table for world-unit ranges.", "3D scenes start with daylight and clouds off. Cloud controls work without enabling the custom environment. Set sky_hidden=true to hide both the sky and clouds.", "setSkyTexture changes only the image; set enabled=true separately. The renderer checks the image on the next frame. The panorama does not generate image-based lighting or reflections.", "Changes affect the running scene and do not save to the editor or appear in Apply Runtime Changes. Restart Play to restore authored settings.", protocolNote],
  },
  scene: {
    title: "Scene lookup API", summary: "Resolve stable scene paths to entity IDs and list entity IDs in the play snapshot.",
    when: "Resolve references during `Start` and cache the stable ID when possible. List IDs for discovery and tooling, not every frame.",
    calls: ["Game.scene.Find(path)", "Game.scene.List()", "rustic.find_entity(name_or_id)"], parameters: [p("path", "string", true, "Stable scene path, name, or entity ID accepted by the adapter.")],
    returns: "Find returns an entity ID or no value. List returns entity IDs.",
    examples: {
      "Lua 5.4": "local id=Game.scene.Find('Room.Player')\nlocal found,err=rustic.find_entity('Room.Player')\nlocal paths=Game.scene.List()", JavaScript: "const id=Game.scene.Find('Room.Player');\nconst paths=Game.scene.List();", Python: "entity_id=Game.scene.Find('Room.Player')\npaths=Game.scene.List()", "C++": "auto id=Game.scene.Find(\"Room.Player\");\nauto paths=Game.scene.List();", "C#": "string? id=Game.scene.Find(\"Room.Player\");\nvar paths=Game.scene.List();", Luau: "local id = Game.scene.Find('Room.Player')\nlocal ids = Game.scene.List()", C: "const char *id = Game.scene.Find(\"Room.Player\");\nRusticList ids = Game.scene.List(\"Game.scene\");", Java: "String id = Game.scene.Find(\"Room.Player\");\nvar ids = Game.scene.List();", PHP: "$id = $Game->scene->Find(\"Room.Player\");\n$ids = $Game->scene->List();", "HTML / inline JS": "const id=Game.scene.Find('Room.Player');\nconst paths=Game.scene.List();",
    }, notes: [protocolNote],
  },
  instances: {
    title: "Instance creation API", summary: "Add a source instance or clone an existing entity, with runtime-specific timing.",
    when: "Call for bounded gameplay events such as spawning a projectile, enemy, pickup, or effect. Avoid unbounded per-frame creation.",
    calls: ["instance.add(source, parent?)", "instance.clone(source, parent?)"], parameters: [p("source", "string", true, "Source asset or stable scene path."), p("parent", "string or null", false, "Destination parent stable entity ID; omit for the default root.")],
    returns: "Embedded Lua returns the new entity ID and creates immediately. JavaScript/Web and external SDK instance commands return no created ID and apply in command order at callback completion (or external query flush).",
    examples: {
      "Lua 5.4": "instance.add('Part', nil)\ninstance.clone('Game.scene.Enemy',Game.scene.Find('Game.scene.Room'))", JavaScript: "instance.add('Part');\ninstance.clone('Game.scene.Enemy',Game.scene.Find('Game.scene.Room'));", Python: "instance.add('Part',None)\ninstance.clone('Game.scene.Enemy',Game.scene.Find('Game.scene.Room'))", "C++": "instance.add(\"Part\",std::nullopt);", "C#": "instance.add(\"Part\",null);", Luau: "instance.add('Part',nil)\ninstance.clone('Room.Enemy',Game.scene.Find('Room'))", C: "instance.add(\"Part\",NULL);\ninstance.clone(\"Room.Enemy\",Game.scene.Find(\"Room\"));", Java: "instance.add(\"Part\",null);\ninstance.clone(\"Room.Enemy\",Game.scene.Find(\"Room\"));", PHP: "$instance->add(\"Part\",null);\n$instance->clone(\"Room.Enemy\",$Game->scene->Find(\"Room\"));", "HTML / inline JS": "instance.add('Part');",
    }, notes: [protocolNote],
  },
  camera: {
    title: "Current camera API", summary: "Select the camera used for the next game render.",
    when: "Call when gameplay changes viewpoints—vehicles, players, cutscenes, or returning to the main camera. Do not call every frame when unchanged.",
    calls: ["Game.setCurrentCamera(source)"], parameters: [p("source", "string or camera reference", true, "Stable camera entity ID or scene path.")],
    returns: "No camera object. Lua selects immediately in the Play world; JavaScript/Web defer the selection until callback completion or a synchronous query flush, including canonical scene-target resolution. External SDK commands commit at callback completion or query flush. Rendering observes the resulting active camera.",
    examples: simpleMutationExamples("Game.setCurrentCamera('Game.scene.Room.Camera')", "Game.setCurrentCamera(\"Game.scene.Room.Camera\");"),
    notes: ["The target must resolve to a camera in the play snapshot.", protocolNote],
  },
};


// Every language block demonstrates every portable call listed by its topic.
for (const language of languages) {
  const end = ["Lua 5.4", "Luau", "Python"].includes(language) ? "" : ";";
  const api = language === "PHP" ? "$rustic->" : "rustic.";
  if (!docs.entity.examples[language].includes("fixed_delta_time")) {
    const declaration = ({Luau: "local fixedDt", C: "double fixedDt", Java: "double fixedDt", PHP: "$fixedDt", "HTML / inline JS": "const fixedDt"} as Record<string, string>)[language];
    docs.entity.examples[language] += `\n${declaration} = ${api}fixed_delta_time()${end}`;
  }
  const prefix = ({"Lua 5.4": "local", Luau: "local", JavaScript: "const", Python: "", "C++": "auto", "C#": "var", C: "RusticActionState", Java: "var", PHP: "", "HTML / inline JS": "const"} as Record<string, string>)[language];
  const variable = (name: string) => language === "PHP" ? "$" + name : name;
  docs.input.examples[language] += `\n${prefix ? prefix + " " : ""}${variable("action")} = ${api}input("Jump")${end}`;
  const pad = ["Lua 5.4", "JavaScript"].includes(language)
    ? 'Gamepad.get_button("South")'
    : api + 'key("GamepadSouth")' + (["Python", "PHP"].includes(language) ? '["held"]' : ".held");
  const padPrefix = language === "C" ? "bool" : language === "Java" ? "boolean" : prefix;
  docs.input.examples[language] += `\n${padPrefix ? padPrefix + " " : ""}${variable("southHeld")} = ${pad}${end}`;
  const eventsPrefix = language === "C" ? "RusticKeyEvents" : prefix;
  docs.input.examples[language] += `\n${eventsPrefix ? eventsPrefix + " " : ""}${variable("events")} = ${api}key_events()${end}`;
  const boolPrefix = language === "C" ? "bool" : prefix;
  docs.input.examples[language] += `\n${boolPrefix ? boolPrefix + " " : ""}${variable("anyPressed")} = ${api}any_key_pressed()${end}`;
  if (!docs.instances.examples[language].includes("clone")) {
    docs.instances.examples[language] += `\ninstance.clone("Game.scene.Enemy", Game.scene.Find("Game.scene.Room"));`;
  }
}
const objectEdits: Record<string, string> = {
  "Lua 5.4": 'rustic.game.Demo.Room.Player:EditAttribute("Color", {1,.5,0})',
  Luau: 'rustic.game.Demo.Room.Player:EditAttribute("Color", {1,.5,0})',
  JavaScript: 'rustic.game.Demo.Room.Player.EditAttribute("Color", [1,.5,0]);',
  "HTML / inline JS": 'rustic.game.Demo.Room.Player.EditAttribute("Color", [1,.5,0]);',
  Python: 'rustic.game.Demo.Room.Player.EditAttribute("Color", [1,.5,0])',
  "C++": 'rustic.game["Demo"]["Room"]["Player"].EditAttribute("Color", RusticValue::Array{1.0,.5,0.0});',
  "C#": 'rustic.game.Demo.Room.Player.EditAttribute("Color", new double[]{1,.5,0});',
  Java: 'rustic.game.scene("Demo").object("Room.Player").EditAttribute("Color", new double[]{1,.5,0});',
  C: 'rustic.game.EditAttribute("Demo", "Room.Player", "Color", (RusticValue){.type=RUSTIC_VECTOR,.vector={1,.5,0},.length=3});',
  PHP: '$rustic->game->Demo->Room->Player->EditAttribute("Color", [1,.5,0]);',
};
for (const language of languages) docs.attributes.examples[language] += "\n" + objectEdits[language];
docs.attributes.examples["Lua 5.4"] += '\nlocal targetColor = rustic.game.Demo.Room.Player:GetAttribute("Color")\nrustic.edit_object_attribute("rustic.game.Demo.Room.Player", "Color", {1,.5,0})';
for (const language of ["JavaScript", "HTML / inline JS"]) docs.attributes.examples[language] += '\nrustic.edit_object_attribute("rustic.game.Demo.Room.Player", "Color", [1,.5,0]);';
docs.attributes.notes?.push("The direct edit_object_attribute helper is available in embedded Lua and JavaScript (including HTML); other SDKs use the native scene-object call shown above. Only embedded Lua exposes a path-based GetAttribute. For the scene-object example, create a scene named Demo with Room → Player. Change those names to match your scene; see Edit scene objects for full setup.");
for (const language of ["Lua 5.4", "JavaScript", "HTML / inline JS"]) docs.logging.examples[language] += `\nprint("spawned")${language === "Lua 5.4" ? "" : ";"}\nwarn("low health")${language === "Lua 5.4" ? "" : ";"}`;

function simpleMutationExamples(dynamic: string, compiled: string): Record<string, string> {
  const php = dynamic.replace(/^(rustic|Game|instance)\./, "$$$1->") + ";";
  return { "Lua 5.4": dynamic, JavaScript: dynamic + ";", Python: dynamic.replace("false", "False"),
    "C++": compiled, "C#": compiled, Luau: dynamic, C: compiled, Java: compiled, PHP: php,
    "HTML / inline JS": dynamic + ";" };
}

export function buildApiMarkdown(id: string) {
  if (id === "overview") return overview();
  if (id === "callbacks") return callbacks();
  const entityTopic = id === "entity-identity" || id === "frame-time";
  const doc = entityTopic ? {
    ...docs.entity,
    title: id === "entity-identity" ? "Entity identity API" : "Frame time API",
    summary: id === "entity-identity" ? "Identify the behavior owner with its stable entity ID." : "Read engine-supplied frame intervals in seconds.",
    when: id === "entity-identity" ? "Read the entity ID when another system needs a stable reference to this owner." : "Use delta_time with Update for frame-rate-independent presentation and fixed_delta_time with FixedUpdate for simulation.",
    calls: id === "entity-identity" ? ["rustic.entity_id()"] : ["rustic.delta_time()", "rustic.fixed_delta_time()"],
    returns: id === "entity-identity" ? "The ID is a stable string." : "Time values are finite seconds.",
    examples: Object.fromEntries(Object.entries(docs.entity.examples).map(([language, example]) => [language, id === "entity-identity" ? example.split("\n")[0] : example.split("\n").slice(1).join("\n")])),
  } : docs[id];
  if (!doc) throw new Error(`Unknown API document: ${id}`);
  const variables = doc.parameters.length ? `| Variable | Type | Required | Description |\n| --- | --- | --- | --- |\n${doc.parameters.map((x) => `| \`${x.name}\` | ${x.type} | ${x.required ? "Yes" : "No"} | ${x.description} |`).join("\n")}` : "This API has no arguments.";
  const examples = languages.map((lang) => `### ${lang}\n\n\`\`\`${codeLanguage(lang)}\n${doc.examples[lang]}\n\`\`\``).join("\n\n");
  const notes = doc.notes?.length ? `\n\n## Constraints and behavior\n\n${doc.notes.map((x) => `- ${x}`).join("\n")}` : "";
  return `# ${doc.title}\n\n${doc.summary}\n\n## When to call it\n\n${doc.when}\n\n## Calls\n\n${doc.calls.map((x) => `- \`${x}\``).join("\n")}\n\n## Variables\n\n${variables}\n\n## Return and timing\n\n${doc.returns}\n\n## Language examples\n\nUse these snippets inside Start/on_start after generating the Programming Workspace and attaching the script. Python imports rustic, Game and instance from rustic; C++ includes rustic.hpp; C includes rustic.h; C# uses using static Rustic; Java runs inside a Rustic subclass; PHP declares global $rustic, $Game, $instance in its callback. HTML uses an inline script in a ui/ asset. See [Lifecycle callbacks](/docs/callbacks) for complete registration examples. Public-property examples require a declared integer health property. Scene examples require the named objects to exist before Play.\n\n${examples}${notes}`;
}

function codeLanguage(lang: string) { return ({ "Lua 5.4": "lua", JavaScript: "javascript", Python: "python", "C++": "cpp", "C#": "csharp", Luau: "lua", C: "c", Java: "java", PHP: "php", "HTML / inline JS": "javascript" } as Record<string, string>)[lang]; }
function overview() { return `# Rustic scripting API\n\nFor typed particle, trail, weather, camera and surface effects, see the [Scene Effects API](/docs/api/scene-effects) and [authoring guide](/docs/guides/scene-effects).\n\nThe reference is organized by what game code needs to do. Core operation pages include purpose, timing, variables, return behavior, and equivalent calls for all ten supported script types. The Gameplay APIs navigation section provides dedicated references for actions, easing, animation, composition, physics, audio, events and the scene clock. API 1.1 gameplay actions have an explicit language support matrix in [Use gameplay actions](/docs/guides/gameplay-actions).\n\n## Execution model\n\nGlobal scripts run before Scene scripts, then Object Component scripts. Mutation timing depends on the adapter: Lua host writes are immediate; JavaScript/Web core writes are deferred until callback completion or a synchronous query flush; canonical scene-target resolution and external SDK queries also flush earlier commands. Read [Scopes, lifecycle and execution](/docs/guides/scripting#when-mutations-take-effect) for the exact distinctions. Every gameplay language calls built-in functions. Lua, JavaScript, and Web use embedded bindings; external languages use engine-supplied SDKs with private transport.\n\n## Language support\n\n| Languages | Integration |\n| --- | --- |\n| Lua 5.4, JavaScript, HTML / inline JS | bundled embedded API |\n| Python, C#, C++, Luau, C, Java, PHP | engine-owned SDK and persistent external session |\n\n## Safety limits\n\nSource and responses are limited to 1 MiB. External callbacks have a three-second deadline. Boundary values are booleans, integers, finite numbers, strings, vectors, and optional stable entity IDs.`; }
function callbacks() {
  const names = ["OnCreate", "Start", "OnEnable", "FixedUpdate", "Update", "OnDisable", "OnDestroy", "OnStop"];
  const nativeNames = ["on_create", "on_start", "on_enable", "fixed_update", "update", "on_disable", "on_destroy", "on_stop"];
  const lua = `return {\n${names.map((name) => `  ${name} = function(${name.includes("Update") ? "dt" : ""}) end,`).join("\n")}\n}`;
  const js = `globalThis.behavior = {\n${names.map((name) => `  ${name}(${name.includes("Update") ? "dt" : ""}) {},`).join("\n")}\n};`;
  const python = `from rustic import rustic, run\n\n${nativeNames.map((name) => `def ${name}(${name.includes("update") ? "dt" : ""}):\n    rustic.log("info", "${name}")`).join("\n\n")}\n\nrun(globals())`;
  const cpp = `#include "rustic.hpp"\nint main() {\n  RusticBehavior behavior;\n${nativeNames.map((name) => `  behavior.${name} = [](${name.includes("update") ? "double dt" : ""}) { ${name.includes("update") ? "(void)dt; " : ""}rustic.log("info", "${name}"); };`).join("\n")}\n  return rustic_run(behavior);\n}`;
  const c = `#include "rustic.h"\n${nativeNames.map((name) => `static void ${name}(${name.includes("update") ? "double dt" : "void"}) { ${name.includes("update") ? "(void)dt; " : ""}rustic.log("info", "${name}"); }`).join("\n")}\nint main(void) {\n  return rustic_run((RusticBehavior){\n${nativeNames.map((name) => `    .${name} = ${name},`).join("\n")}\n  });\n}`;
  const csharp = `using static Rustic;\nRun((callback, dt) => {\n  switch (callback) {\n${nativeNames.map((name) => `    case "${name}": rustic.log("info", "${name}"); break;`).join("\n")}\n  }\n});`;
  const java = `class RusticBehavior extends Rustic {\n  public static void main(String[] args) throws Exception {\n    run((callback, dt) -> {\n      switch (callback) {\n${nativeNames.map((name) => `        case "${name}" -> rustic.log("info", "${name}");`).join("\n")}\n      }\n    });\n  }\n}`;
  const php = `<?php\nrequire __DIR__ . "/rustic.php";\n${nativeNames.map((name) => `function ${name}(${name.includes("update") ? "float $dt" : ""}): void {\n    global $rustic;\n    $rustic->log("info", "${name}");\n}`).join("\n")}\nrustic_run([\n${nativeNames.map((name) => `    "${name}" => "${name}",`).join("\n")}\n]);`;
  const examples: Record<string, string> = {"Lua 5.4": lua, JavaScript: js, Python: python, "C++": cpp, "C#": csharp, Luau: lua, C: c, Java: java, PHP: php, "HTML / inline JS": js};
  return `# Lifecycle callbacks\n\nCallbacks are entry points invoked by Rustic. Define only those a behavior needs.\n\n## When each callback runs\n\n| Callback | When to use it | Variables |\n| --- | --- | --- |\n| OnCreate | One-time construction before startup. | None |\n| Start | Resolve references and initialize gameplay state. | None |\n| OnEnable | Resume when the owner becomes enabled. | None |\n| FixedUpdate | Physics and simulation. | dt: fixed-step seconds |\n| Update | Input and presentation. | dt: frame seconds |\n| OnDisable | Pause when the owner becomes disabled. | None |\n| OnDestroy | Release instance resources. | None |\n| OnStop | Final play-session cleanup. | None |\n\n## Examples in every language\n\nThese registration examples include every callback. Replace each body with the logic you need. Follow your language guide to generate the workspace, install its toolchain, attach the script and press Play. External dispatchers receive dt; it is meaningful for update and fixed_update. Physics runs after FixedUpdate, but collision callbacks use explicit [Physics subscriptions](/docs/api/physics-actions/contacts), dispatched during Update after fixed-step resolution. Touchscreen callbacks and object clicks use [Input subscriptions](/docs/api/touch-input). HTML examples go inside an inline script in a ui/ HTML asset.\n\n${languages.map((language) => `### ${language}\n\n\`\`\`${codeLanguage(language)}\n${examples[language]}\n\`\`\``).join("\n\n")}`;
}

for (const language of ["Python", "C", "C++", "C#", "Java"]) docs.logging.examples[language] +=
  language === "Python" ? '\nrustic.print("spawned")\nrustic.warn("low health")' : '\nrustic.print("spawned");\nrustic.warn("low health");';
docs.logging.examples.PHP += '\n$rustic->print("spawned");\n$rustic->warn("low health");';
docs.logging.examples.Luau += '\nprint("spawned")\nwarn("low health")';

const liveReads: Record<string, string> = {
 "Lua 5.4": "local position = rustic.get_object_attribute(rustic.entity_id(), 'Position')",
 Luau: "local position = rustic.get_object_attribute(rustic.entity_id(), 'Position')",
 JavaScript: "const position = rustic.get_object_attribute(rustic.entity_id(), 'Position');",
 "HTML / inline JS": "const position = rustic.get_object_attribute(rustic.entity_id(), 'Position');",
 Python: "position = rustic.get_object_attribute(rustic.entity_id(), 'Position')",
 C: 'RusticValue position = rustic.get_object_attribute(rustic.entity_id(), "Position");',
 "C++": 'auto position = rustic.get_object_attribute(rustic.entity_id(), "Position");',
 "C#": 'var position = rustic.get_object_attribute(rustic.entity_id(), "Position");',
 Java: 'var position = rustic.get_object_attribute(rustic.entity_id(), "Position");',
 PHP: '$position = $rustic->get_object_attribute($rustic->entity_id(), "Position");',
};
for (const language of languages) {
 docs.attributes.examples[language] += "\n" + liveReads[language];
 const edit = docs.attributes.examples[language].split("\n").find((line) => line.includes("edit_attribute("))!;
 docs.attributes.examples[language] += "\n" + edit.replace("edit_attribute(", "edit_object_attribute(" + (language === "PHP" ? "$rustic->entity_id(), " : "rustic.entity_id(), "));
 const lookup = language === "PHP" ? '$found = $rustic->find_entity($rustic->entity_id());'
   : language === "Python" ? "found = rustic.find_entity(rustic.entity_id())"
   : language === "Lua 5.4" || language === "Luau" ? "local foundById = rustic.find_entity(rustic.entity_id())"
   : language === "C" ? "const char *found = rustic.find_entity(rustic.entity_id());"
   : language === "C++" ? "auto found = rustic.find_entity(rustic.entity_id());"
   : language === "JavaScript" || language === "HTML / inline JS" ? "const found = rustic.find_entity(rustic.entity_id());"
   : "var found = rustic.find_entity(rustic.entity_id());";
 docs.scene.examples[language] += "\n" + lookup;
}
