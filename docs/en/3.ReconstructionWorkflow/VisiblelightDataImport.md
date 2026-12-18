---
title: Visible Light Data Import
sidebar_position: 3
---

## Visible Light Data Import

---

### Import Images / Videos

![](/img/en-img/imgimport.jpg)

**Import Images:**

Select images to import into the current task.

**Import Folder:**

Select a specified folder to import all images inside it into the current task.

**Import Video:**

Select a video file to import into the current task.

> [!warning] Panoramic Videos
> Import the original video file recorded by the panoramic camera. Panoramic images and edited MP4 files are not supported.

![](/img/en-img/video.jpg)

- **Add Video** — Add more videos to the frame extraction list.
- **Start & End** — Set the start and end times for frame extraction.
- **Time Interval** — Choose an interval based on how fast the camera moves. The default is **1 second**. Reduce the interval if consecutive frames do not overlap enough.
- **Automatic pose extraction** — For DJI drone videos, enable this option to match each extracted frame with POS data from the `.srt` subtitle file that has the same base name as the video.
- **Uniform Interval** — Apply the current interval to all videos in the list.
- **Select FPS** — Choose how many frames to extract per second. At **1 fps**, the software extracts one frame every second. At **2 fps**, it extracts two frames per second, or one every **0.5 seconds**.

---

### Delete Photos

> [!tip] When to Delete Photos
> Delete redundant photos that are not required for reconstruction.


**List-based Deletion:**

![](/img/en-img/deleteimg.jpg)

1. Delete photos from the corresponding camera group.

2. Delete all photos in the task.

**Box-selection Deletion:**

![](/img/en-img/deleteimg2.jpg)

- Click icon ![](/img/en-img/image65.jpg) to draw a selection polygon on the map preview for photo deletion. Deleted photos will not participate in reconstruction.
- Left-click on the map or click ![](/img/en-img/image66.jpg) to create new vertices. Double-click the left mouse button to finish drawing. Right-click a vertex to remove it; hold down the left mouse button to drag vertices.

- Click ![](/img/en-img/image67.jpg) to delete photos inside the drawn area. Click ![](/img/en-img/image68.jpg) to delete photos outside the drawn area. Click ![](/img/en-img/image69.jpg) to cancel the current operation.
