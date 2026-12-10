# Selection outlines and Highlights

[Back to Cameras & lights](/docs/guides/cameras-and-lights).

In the editor Scene viewport, select a mesh to display its orange outline, then
orbit the camera around it. The outline should remain a narrow border when the
camera lines up with any object axis. No material or script setup is required.
The mesh keeps its shaded surface colors while selected; orange appears around
its visible silhouette, including holes, rather than filling its faces. Geometry
in front of the selection still hides the outline.

The current renderer expands a back-face mesh shell using camera depth and viewport
resolution, targeting roughly three pixels of padding along each object axis.
Nonuniform object scale is accounted for in world space. This is an approximate
outline: corners, perspective across large meshes, and irregular mesh shapes can
vary in thickness. Visible selected surfaces are masked before the shell is drawn
so concave or overlapping parts cannot paint orange across the selected faces.
If a selection fills the viewport with orange at a particular
orbit angle, that is a rendering fault; it is not an outline or material setting.

## Authored Highlights

1. Click a mesh or primitive in the Scene viewport. You can select objects while **Move**, **Rotate**, or **Scale** is active. Dragging a handle edits the current object.
2. In **Scene Explorer**, choose **+ Add → Highlight**. The editor adds and selects a child named **Highlight**.
3. In **Properties**, turn **Outline** and **Fill** on or off independently. Set each effect's color and transparency. Transparency goes from `0` (opaque) to `1` (invisible). **Thickness** is the outline's approximate width in viewport pixels, from `0` to `32`.
4. Save the scene. The effect appears in the Scene viewport and in Play. Undo and Redo work for creating the child and changing its properties.

By default, foreground geometry hides both the fill and the outline. Enable **Always on Top** in the Highlight's **Properties** to draw both over foreground objects, even when they fully hide the parent. For example, place a wall between the camera and a highlighted cube, then toggle **Always on Top** to compare the two modes. The editor's orange selection outline can appear alongside it. If the effect is missing, check that the Highlight is directly under a mesh or primitive and that the effect is enabled with transparency below `1`. For an outline, also check that thickness is above `0`. Use one Highlight child per object. When several are present, the renderer uses the first one in stable entity order.
