# Scene sky and atmosphere

3D scenes use a built-in daylight sky by default. Each scene can save a custom sky, a day/night cycle, ambient light, sun light, haze and volumetric clouds. The settings affect the 3D editor viewport and the game renderer in Play, Play Solo and Run. Select the sun-icon **Environment** row in **Scene Explorer** to edit ambient light, sun and time settings in **Properties**. **Sky** and **Fog** are separate entries under **Environment**. Add **Clouds** or **Wind** from the **+ Add** menu. Inserted scene instances use the containing scene's environment.
Use **Environment → Properties** to set **HDRI lighting** (0–20) and **Volumetric scattering** (0–1). Both require the custom environment. See [Terrain, water and lighting](/docs/guides/editor/terrain) for setup and examples.


Use **Project → settings gear → Change scene** to load another scene together with its objects and saved environment. See [Change scenes](/docs/guides/editor/scene-hierarchy#change-scenes) for file setup, saving behavior and troubleshooting.

## Topics

- [Set up a sky and add clouds](/docs/guides/scene-environment/set-up-a-sky)
- [Lighting and haze](/docs/guides/scene-environment/lighting-and-haze)
- [Diagnose problems](/docs/guides/scene-environment/diagnose-problems)
- [Change the environment from scripts](/docs/guides/scene-environment/scripting)
- [Environment calls in other languages](/docs/guides/scene-environment/language-calls)
- [Diagnose environment script changes](/docs/guides/scene-environment/script-diagnosis)
