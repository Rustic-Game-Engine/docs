# Setup and attachment

[Back to Python](/docs/scripting/python).

1. Install Python 3 on PATH. Restart the editor after changing PATH.
   Run `python --version` (or `python3 --version`) and confirm a 3.x version. Check the same interpreter in Project Manager **Settings**. If Python starts but cannot import `rustic`, regenerate the Programming Workspace and run the behavior through Play. A terminal outside the project may lack the generated module.
2. Open your game project and scene. Select a **Part** object for this movement example.
3. Use **Programming > Object Component Script** and select Python.
   Save the asset, then attach it to the selected object using
   **Programming > Attach Existing Script** or **+ Add Component** in the Inspector.
   Create global or scene scripts through their corresponding Programming commands.
   Keep the editor-assigned Asset ID; do not edit the registry or scene files by hand.
4. Paste the [complete behavior example](/docs/scripting/python/complete-behavior). Press **Play**, then hover or click the embedded
   Play viewport and hold **W**. The owner moves along positive Z at one unit per
   second. The Console shows **Behavior started** once. Stop Play to restore the
   authored scene. Attach to an object with a transform to see movement.
