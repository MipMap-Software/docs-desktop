---
title: Crop Results
sidebar_position: 5
---

## Crop Results

After reconstruction, draw a polygon around the area you want to keep. For 3D outputs, you can also adjust the upper and lower limits of the crop to remove surrounding objects, floating artifacts, and excess ground.

> [!warning] Usage Notes
> - Cropping keeps everything inside the boundary and removes everything outside it.
> - Cropping modifies the output files directly and **cannot be undone**. Back up your files before cropping.
> - Cropping is available only for `dom_tiles`, `model-b3dm`, and `model-gs-sog-tile`.
> - For other formats, crop a supported output first, then use **Full Export** to export it in the desired format.

![](/img/en-img/crop.jpg)

> [!tip] Steps
> 1. Select the output type (2D, 3D, or GS) and click **Crop** on the top toolbar.
> 2. Left-click to add each vertex of the polygon. Double-click to finish drawing.
> 3. Adjust the crop as needed.
>    - **Adjust the boundary** — Hold down the left mouse button and drag a blue vertex to reshape the boundary.
>    - **Add a vertex** — Click the **+** on an edge to insert a vertex there.
>    - **Delete a vertex** — Right-click the vertex you want to remove.
>    - **Adjust the height** — For 3D outputs, drag the up arrow to adjust the upper limit and the down arrow to adjust the lower limit.
> 4. Review the crop. Click **Confirm** to apply it or **Cancel** to discard the changes.

