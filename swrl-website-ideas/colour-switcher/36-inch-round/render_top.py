"""Third verification view for the 36" Round: high 3/4 from above, showing
the rim and interior. Opens the saved .blend (render material intact),
adds one camera, renders 1000px."""
import bpy
import mathutils
from pathlib import Path

HERE = Path(__file__).resolve().parent
bpy.ops.wm.open_mainfile(filepath=str(HERE / "planter-36in-round.blend"))

def look_at(obj, target):
    d = (target - obj.location)
    obj.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()

target = mathutils.Vector((0, 0, 12.0))
bpy.ops.object.camera_add(location=(28, -34, 58))
cam = bpy.context.active_object
cam.name = "CameraTop"
cam.data.lens = 50
cam.data.clip_end = 1000
look_at(cam, target)
bpy.context.scene.camera = cam
scene = bpy.context.scene
scene.render.resolution_x = 1000
scene.render.resolution_y = 1000
scene.render.filepath = str(HERE / "3d-renders" / "render-top.png")
bpy.ops.render.render(write_still=True)
print("rendered top 3/4 view")
